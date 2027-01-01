'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'src/index.template.html'), 'utf8');
function block(a, b) { const start = source.indexOf(a), end = source.indexOf(b, start); assert(start >= 0 && end > start, a); return source.slice(start, end); }
function element() { return {disabled: false, value: '', textContent: '', attrs: {}, handlers: {}, classList: {remove() {}, toggle() {}}, setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(type, fn) { this.handlers[type] = fn; }}; }
const photo = (id, extra = {}) => ({id, file: {name: id + '.png'}, name: id + '.png', width: 600, height: 400, aspect: 1.5, rotation: 0, thumbUrl: 'blob:' + id, cropX: .5, cropY: .5, zoom: 1, fit: 'fill', hero: false, ...extra});
function harness() {
  const state = {photos: [photo('first', {cropX: .2, cropY: .8, zoom: 2, fit: 'fit', hero: true}), photo('second')], selectedPhotoId: 'first', selectedLayoutId: 'layout-1', exporting: false, generation: 0};
  const els = Object.fromEntries(['undoButton', 'redoButton', 'resetButton', 'resetPhotoButton', 'adjustPanel', 'previewCanvas', 'selectedPhotoName', 'fillButton', 'fitButton', 'zoomRange', 'zoomValue', 'heroButton', 'exportResult'].map(key => [key, element()]));
  const api = new Function('state', 'els', `
    const HISTORY_LIMIT=50,undoStack=[],redoStack=[],historyGestures=new Map();
    let historyApplying=false,historyRevision=0,initialHistorySignature='',importJob=null;
    const window={AppToast:{show(){}}};
    function tr(key){return key} function cleanupUnusedPhotoResources(){} function cancelImport(){} function cancelReplacement(){}
    function hideToast(){} function setStatus(){} function renderFinishPanel(){}
    function updateView(){renderAdjustPanel()} function renderPreview(){return Promise.resolve()}
    ${block('    function captureHistoryState(){', '    function currentPreviewUrls(')}
    ${block('    function photoRotation(', '    function replacementPhoto(')}
    ${block('    function rotatePhoto(', '    function selectPhoto(')}
    ${block('    function photoSizing(', '    function drawPhoto(')}
    ${block('    function renderAdjustPanel(){', '    const ratioPresets=')}
    ${source.split('\n').find(line => line.includes("els.zoomRange.addEventListener('input'"))}
    ${block("    els.previewCanvas.addEventListener('pointermove'", '    function endCrop(')}
    initialHistorySignature=historySignature(captureHistoryState());
    return {renderAdjustPanel,resetPhotoAdjustment:typeof resetPhotoAdjustment==='function'?resetPhotoAdjustment:undefined,rotatePhoto,sortPhotosByFilename,undoHistory,redoHistory,undoStack,redoStack,captureHistoryState};
  `)(state, els);
  return {...api, state, els};
}

// Removing the reset action or resetting the whole photo must fail these tests.
test('reset selected adjustment is one undoable change and preserves identity, order, and featured state', () => {
  const h = harness(), before = h.captureHistoryState(), firstFile = h.state.photos[0].file;
  assert.equal(typeof h.resetPhotoAdjustment, 'function');
  h.resetPhotoAdjustment();
  assert.deepEqual(h.state.photos.map(p => p.id), ['first', 'second']);
  assert.deepEqual(h.state.photos[0], {...before.photos[0], cropX: .5, cropY: .5, zoom: 1, fit: 'fill'});
  assert.equal(h.state.photos[0].file, firstFile);
  assert.deepEqual(h.state.photos[1], before.photos[1]);
  assert.equal(h.state.selectedLayoutId, 'layout-1');
  assert.equal(h.undoStack.length, 1);
  assert.equal(h.els.resetPhotoButton.disabled, true);
  h.undoHistory(); assert.deepEqual(h.captureHistoryState(), before);
  h.redoHistory(); assert.equal(h.state.photos[0].zoom, 1); assert.equal(h.state.photos[0].hero, true);
});
test('default, empty, single-photo, and exporting reset are disabled and cannot create history', () => {
  for (const mode of ['default', 'empty', 'single', 'exporting']) {
    const h = harness();
    assert.equal(typeof h.resetPhotoAdjustment, 'function');
    if (mode === 'default') h.state.selectedPhotoId = 'second';
    if (mode === 'empty') h.state.selectedPhotoId = 'missing';
    if (mode === 'single') h.state.photos.length = 1;
    if (mode === 'exporting') h.state.exporting = true;
    const before = h.captureHistoryState();
    h.renderAdjustPanel(); assert.equal(h.els.resetPhotoButton.disabled, true, mode);
    h.resetPhotoAdjustment(); assert.deepEqual(h.captureHistoryState(), before, mode); assert.equal(h.undoStack.length, 0, mode);
  }
});
test('adjusted selection enables reset; repeated reset is a no-op and keeps redo history', () => {
  const h = harness(); assert.equal(typeof h.resetPhotoAdjustment, 'function');
  h.renderAdjustPanel(); assert.equal(h.els.resetPhotoButton.disabled, false);
  h.resetPhotoAdjustment(); h.redoStack.push(h.captureHistoryState()); h.resetPhotoAdjustment();
  assert.equal(h.undoStack.length, 1); assert.equal(h.redoStack.length, 1);
});
test('rotation changes the oriented dimensions and reset restores the original angle', () => {
  const h=harness();
  h.state.selectedPhotoId='second';
  h.rotatePhoto('second');
  assert.equal(h.state.photos[1].rotation,90);
  assert.equal(h.state.photos[1].cropX,.5);
  assert.equal(h.undoStack.length,1);
  h.renderAdjustPanel();
  assert.equal(h.els.resetPhotoButton.disabled,false);
  h.resetPhotoAdjustment();
  assert.equal(h.state.photos[1].rotation,0);
  h.undoHistory();assert.equal(h.state.photos[1].rotation,90);
  h.redoHistory();assert.equal(h.state.photos[1].rotation,0);
});
test('filename sorting is numeric, bidirectional, undoable, and preserves photo identity', () => {
  const h=harness();const photos=[photo('image10'),photo('image2'),photo('image1')];
  h.state.photos=photos;h.state.selectedPhotoId=photos[0].id;
  h.sortPhotosByFilename('asc');
  assert.deepEqual(h.state.photos.map(p=>p.id),['image1','image2','image10']);
  assert.equal(h.state.selectedPhotoId,'image10');
  assert.equal(h.undoStack.length,1);
  h.undoHistory();assert.deepEqual(h.state.photos.map(p=>p.id),['image10','image2','image1']);
  h.redoHistory();assert.deepEqual(h.state.photos.map(p=>p.id),['image1','image2','image10']);
  h.sortPhotosByFilename('desc');
  assert.deepEqual(h.state.photos.map(p=>p.id),['image10','image2','image1']);
});
test('Undo and Redo clear the download details, but a no-op keeps them', () => {
  const h = harness();
  h.resetPhotoAdjustment();
  h.els.exportResult.textContent = 'picture.png';
  h.resetPhotoAdjustment();
  assert.equal(h.els.exportResult.textContent, 'picture.png');
  h.undoHistory();
  assert.equal(h.els.exportResult.textContent, '');
  h.els.exportResult.textContent = 'older.png';
  h.redoHistory();
  assert.equal(h.els.exportResult.textContent, '');
});
test('crop invalidates the output on the first actual movement, before pointerup', () => {
  const h = harness(), canvas = h.els.previewCanvas;
  h.state.selectedPhotoId = 'second';
  h.els.exportResult.textContent = 'current.png';
  canvas.width = 600;
  canvas.height = 400;
  canvas.getBoundingClientRect = () => ({width:600,height:400});
  h.state.cropDrag = {id:'second',startX:0,startY:0,cropX:.5,cropY:.5,cell:{w:300,h:400}};
  const move = clientX => canvas.handlers.pointermove({clientX,clientY:0,preventDefault() {}});
  move(0);
  assert.equal(h.els.exportResult.textContent,'current.png');
  move(45);
  assert.equal(h.els.exportResult.textContent,'');
});
test('zoom and pointer crop immediately enable reset without changing photo selection', () => {
  for (const gesture of ['zoom', 'crop']) {
    const h = harness(); h.state.selectedPhotoId = 'second'; h.renderAdjustPanel(); assert.equal(h.els.resetPhotoButton.disabled, true);
    if (gesture === 'zoom') { h.els.zoomRange.value = '2'; h.els.zoomRange.handlers.input(); }
    else {
      h.els.previewCanvas.width = 600; h.els.previewCanvas.height = 400; h.els.previewCanvas.getBoundingClientRect = () => ({width: 600, height: 400});
      h.state.cropDrag = {id: 'second', startX: 0, startY: 0, cropX: .5, cropY: .5, cell: {w: 300, h: 400}};
      h.els.previewCanvas.handlers.pointermove({clientX: 50, clientY: 0, preventDefault() {}});
    }
    assert.equal(h.els.resetPhotoButton.disabled, false, gesture); assert.equal(h.state.selectedPhotoId, 'second');
  }
});

const sanitizeFilename = new Function(block('    function sanitizeFilename(', '    function formatBytes(') + ';return sanitizeFilename;')();
// Blur and export both normalize: names must not change a second time.
test('export filename normalization is idempotent for stacked suffixes and trailing spaces', () => {
  for (const name of ['holiday.png.jpg', 'photo .png', '.png', 'report.webp.png', 'photo.jpg .png']) {
    const once = sanitizeFilename(name);
    assert.equal(sanitizeFilename(once), once, name);
    assert(once && !/[. ]$/.test(once), name);
  }
});
test('reserved filename stems are safe even with extra extensions', () => {
  for (const name of ['CON.notes.png', 'nul.backup.jpg', 'LPT1.old.webp', 'aux.png']) {
    assert(!/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(sanitizeFilename(name)), name);
  }
  assert.equal(sanitizeFilename('旅行 2026.png'), '旅行 2026');
  assert.equal(sanitizeFilename('my.photo.png'), 'my.photo');
});
test('reserved-name prefix truncation remains stable and never splits a Unicode pair', () => {
  for (const prefix of ['CON.', 'nul.', 'aux.', 'LPT1.']) {
    const once = sanitizeFilename(prefix + 'a'.repeat(94) + '.jpg.pngZZ');
    assert.equal(sanitizeFilename(once), once, prefix);
    assert(once.length <= 120);
  }
  const unicode = sanitizeFilename('a'.repeat(119) + '😀.png');
  assert(!/[\uD800-\uDBFF]$/.test(unicode), 'Do not leave a lone high surrogate at the name limit');
  assert.equal(sanitizeFilename('旅行😀.png'), '旅行😀');
});

function languageHarness() {
  const T = new Function('return (' + block('    const T=', '\n    const els=').replace('    const T=', '').trim().replace(/;$/, '') + ')')();
  const help = element(), lang = element(), state = {lang:'ja'};
  help.dataset = {i18nTitle:'helpTitle', i18nAriaLabel:'helpTitle'};
  lang.dataset = {i18nTitle:'switchLanguage', i18nAriaLabel:'switchLanguage'};
  const document = {documentElement:{}, querySelectorAll(selector){return selector==='[data-i18n]'?[]:[lang,help]}};
  const classes = new Set(), timers = new Map();
  const els = {
    languageButton:lang, statusText:element(), statusStrip:element(),
    appToast:{dataset:{},classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)}},
    appToastMessage:element(), appToastAction:element()
  };
  const api = new Function('env', `
    const {T,state,els,document,timers}=env,window={},noop=()=>{};
    let localizedStatus=null, nextTimer=0;
    function setTimeout(callback, duration){timers.set(++nextTimer,{callback,duration});return nextTimer}
    function clearTimeout(id){timers.delete(id)}
    const renderRemovePhotoConfirmation=noop,syncMobileSaveAction=noop,renderPhotos=noop,renderLayoutChoices=noop,
      renderAdjustPanel=noop,renderFinishPanel=noop,renderExportPanel=noop;
    ${block('    let toastTimer=', '    function validType(')}
    return {tr,setStatus,applyLanguage,show:window.AppToast.show};
  `)({T,state,els,document,timers});
  return {...api,state,els,lang,help,classes,timers};
}

test('language button names the destination in the current language and Help stays localized', () => {
  const {state,lang,help,applyLanguage:apply}=languageHarness();
  for (const [language, visible, label, helpLabel] of [['ja','EN','英語に切り替え','使い方と注意事項'],['en','JA','Switch to Japanese','How to use & notes']]) {
    state.lang=language;apply();assert.equal(lang.textContent,visible);assert.equal(lang.attrs['aria-label'],label);assert.equal(lang.title,label);assert.equal(help.attrs['aria-label'],helpLabel);assert.equal(help.title,helpLabel);
  }
  assert.match(source, /id="languageButton"[^>]*data-i18n-title="switchLanguage"[^>]*data-i18n-aria-label="switchLanguage"/);
  assert.match(source, /id="resetPhotoButton"[^>]*type="button"[^>]*data-i18n="resetPhoto"/);
  assert(source.includes("els.resetPhotoButton.addEventListener('click',resetPhotoAdjustment)"));
});

test('header keeps 44-pixel language and Help targets, with build details outside the header', () => {
  assert.match(source, /\.language-button\{[^}]*min-width:44px[^}]*min-height:44px/);
  assert.match(source, /\.header-icon-button\{[^}]*width:44px[^}]*height:44px/);
  assert.match(source, /\.header-actions\{[^}]*flex-shrink:0/);
  assert.match(source, /\.brand-name\{[^}]*display:flex/);
  const header = block('<header', '</header>');
  assert.equal(header.includes('versionBadge'), false);
  assert.equal(header.includes('helpButton'), true);
  assert.equal(block('<footer data-bk-footer>', '</footer>').includes('versionBadge'), true);
});

test('export lock makes all editor sections inert and restores them', () => {
  const state={exporting:false,photos:[{},{}]},targets=['.input-panel','#layoutPage','#finishPage','#photosPage','.export-grid'];
  const areas=Object.fromEntries(targets.map(selector=>[selector,{inert:false}]));
  let navRefresh=0;
  const doc={body:{dataset:{}},querySelector:selector=>areas[selector]||null};
  const code=block('    function setExportBusy(', '    async function exportImage(');
  const sortControl={disabled:false};const els={photoSortSelect:sortControl};
  const setExportBusy=new Function('state','document','els','syncMobileNavigation',code+'return setExportBusy;')(state,doc,els,()=>{navRefresh++});
  setExportBusy(true);
  assert.equal(state.exporting,true);assert.equal(doc.body.dataset.exporting,'true');assert.equal(sortControl.disabled,true,'sorting is locked while exporting');
  assert(targets.every(selector=>areas[selector].inert));
  setExportBusy(false);
  assert.equal(state.exporting,false);assert.equal(doc.body.dataset.exporting,'false');assert.equal(sortControl.disabled,false,'sorting is restored after export');
  assert(targets.every(selector=>!areas[selector].inert));assert.equal(navRefresh,2);
});
test('export is immune to destructive edits during image encoding', () => {
  for(const name of ['removePhoto','movePhoto','movePhotoNear','resetEditor','setCanvasRatio','applyCustomRatio','setExportFormat','setResolutionKey','applyCustomLongSide','resetPhotoAdjustment']){
    const pattern=new RegExp('function '+name+'\\([^\\n]*\\)\\{if\\(state.exporting\\)return;');
    assert.match(source,pattern,name+' must refuse edits during export');
  }
  assert(source.includes("setExportBusy(true);renderAdjustPanel();renderExportPanel();"));
  assert(source.includes("setExportBusy(false);renderAdjustPanel();"));
  assert(source.includes("clearExportResult();undoStack.push(before);"));
});
test('status retranslation retains the error and overflow detail after language changes', () => {
  const api=languageHarness(),{els,state}=api;
  const vars={ok:1,bad:1,overflow:2},descriptor={key:'partialWithLimit',vars,tone:'warning'};
  api.setStatus(api.tr(descriptor.key,vars),'warning',descriptor);
  assert(els.statusText.textContent.includes('残り2枚'));
  state.lang='en';api.applyLanguage();
  assert(els.statusText.textContent.includes('2 files'));
  assert.equal(els.statusStrip.className,'status-strip show warning');
  api.setStatus('', 'warning');state.lang='ja';api.applyLanguage();
  assert.equal(els.statusText.textContent,'');
});

test('English import counts agree independently for added, failed and skipped files', () => {
  const {tr,state}=languageHarness();
  state.lang='en';
  assert.equal(tr('loaded',{count:1}),'Added 1 photo');
  assert.equal(tr('loaded',{count:2}),'Added 2 photos');
  assert.equal(tr('limit',{count:1}),'Up to 20 photos can be used at once. 1 photo was not added.');
  assert.match(tr('limit',{count:2}),/2 photos were not added\.$/);
  assert.equal(tr('partial',{ok:1,bad:2}),'Added 1 photo. 2 photos could not be loaded.');
  assert.equal(tr('partialWithLimit',{ok:2,bad:1,overflow:2}),
    'Added 2 photos. 1 photo could not be loaded. 2 files were not checked because the limit was reached.');
  assert.equal(tr('partialWithLimit',{ok:1,bad:2,overflow:1}),
    'Added 1 photo. 2 photos could not be loaded. 1 file was not checked because the limit was reached.');
});

test('language changes update only live toast text and preserve the original timer and Undo action', () => {
  const {show,state,applyLanguage,els,classes,timers}=languageHarness();
  let actions=0;
  show({key:'removed',actionKey:'undoAction',onAction:()=>actions++,duration:5000});
  const undo=els.appToastAction.onclick;
  assert.equal(els.appToastAction.textContent,'元に戻す');
  state.lang='en';applyLanguage();
  assert.equal(els.appToastMessage.textContent,'Photo removed');
  assert.equal(els.appToastAction.textContent,'Undo');
  assert.equal(els.appToastAction.onclick,undo);
  assert.equal(actions,0);
  assert.equal(timers.size,1);
  assert.equal(timers.get(1).duration,5000);
  undo();
  assert.equal(actions,1);
  assert.equal(timers.size,0);
  show({key:'loaded',vars:{count:1}});
  assert.equal(els.appToastAction.hidden,true);
  assert.equal(els.appToastAction.onclick,null);
  state.lang='ja';applyLanguage();
  assert.equal(els.appToastMessage.textContent,'1枚を追加しました');
  timers.get(2).callback();
  state.lang='en';applyLanguage();
  assert.equal(classes.has('show'),false);
  assert.equal(timers.size,0);
});
