'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const standard=pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href;
const readCardIds=p=>p.locator('#photoGrid .photo-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.photoId));
const photosReady=(p,n)=>p.waitForFunction(n=>document.querySelectorAll('#photoGrid .photo-card').length===n,n);
const phaseReady=p=>p.waitForFunction(()=>document.body.dataset.appPhase==='ready');
async function fixture(p,{name,width=360,height=260,color='#0844cc',marked=false,alpha=false}){
  const data=await p.evaluate(({width,height,color,marked,alpha})=>{
    const c=document.createElement('canvas');c.width=width;c.height=height;const ctx=c.getContext('2d');
    ctx.fillStyle=color;ctx.fillRect(0,0,width,height);
    if(marked){
      ctx.fillStyle='#2ff650';ctx.fillRect(width*.05,height*.2,width*.22,height*.36);
      ctx.fillStyle='#ffed6c';ctx.fillRect(width*.73,height*.6,width*.25,height*.4);
      ctx.fillStyle='#f281ff';ctx.fillRect(width*.35,height*.05,width*.30,height*.15);
    }
    if(alpha)ctx.clearRect(width*.42,height*.39,width*.19,height*.24);
    return c.toDataURL('image/png').split(',')[1];
  },{width,height,color,marked,alpha});
  return {name,mimeType:'image/png',buffer:Buffer.from(data,'base64')};
}
async function setViaPicker(p,button,files){
  const [chooser]=await Promise.all([p.waitForEvent('filechooser'),button.click()]);
  await chooser.setFiles(files);
}
async function canvasData(p,selector){
  return p.locator(selector).evaluate(canvas=>[canvas.width,canvas.height,canvas.toDataURL('image/png')]);
}
async function waitCanvasDifferent(p,selector,old){
  await p.waitForFunction(({selector,old})=>document.querySelector(selector)?.toDataURL('image/png')!==old,{selector,old});
}
async function takeDownload(p,action){
  const [download]=await Promise.all([p.waitForEvent('download'),action.click()]);
  return fs.readFileSync(await download.path());
}
function watch(p){const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});return errors}
async function withPage(browser,options,test){
  const {url=standard,offline=true,lang='en',width=1360,height=900,touch=false}=options;
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch,acceptDownloads:true,reducedMotion:'reduce',locale:lang,offline});
  page.setDefaultTimeout(5500);const errors=watch(page);await page.context().route(/^https?:/,route=>route.abort());
  try{await page.goto(url);await page.locator('#chooseButton').waitFor();await test(page);assert.deepEqual(errors,[])}
  finally{await page.close()}
}
async function replacementCheck(browser,options={}){
  await withPage(browser,options,async p=>{
    const l=s=>p.locator(s),active='.layout-option[aria-pressed="true"] canvas';
    const images=await Promise.all([
      fixture(p,{name:'same.png',width:360,height:205,color:'#b42122',marked:true}),
      fixture(p,{name:'same.png',width:270,height:460,color:'#325aaf',marked:true}),
      fixture(p,{name:'last.png',width:425,height:198,color:'#128d52'}),
      fixture(p,{name:'extra.png',width:200,height:200,color:'#9960aa'})
    ]);
    await setViaPicker(p,l('#chooseButton'),images);await photosReady(p,4);await phaseReady(p);
    const ids=await readCardIds(p);const card=l('#photoGrid .photo-card').nth(1);
    const replace=card.locator('.replace-photo-button');assert.equal(await replace.count(),1,'photo card has a single replace action');
    const replaceTitle=options.lang==='ja'?'差し替え':'Replace';
    assert((await replace.getAttribute('aria-label')).includes(replaceTitle));
    await card.click();await l('#heroButton').click();
    await l('.layout-option').nth(2).click();
    await l('#zoomRange').press('End');await l('#previewCanvas').press('Shift+ArrowRight');await l('#previewCanvas').press('Shift+ArrowDown');
    await l('#gapRange').press('End');await l('#marginRange').press('End');
    await l('[data-long-side="1080"]').click();await l('[data-format="png"]').click();
    const previous=await takeDownload(p,l('#exportButton'));
    await p.waitForFunction(()=>document.body.dataset.exporting==='false');
    const result=await l('#exportResult').innerText();
    const oldSrc=await card.locator('img').getAttribute('src');
    // A chooser cancellation and an invalid image leave even the existing save result intact.
    const [picker]=await Promise.all([p.waitForEvent('filechooser'),replace.click()]);
    await picker.setFiles([]);assert.equal(await card.locator('img').getAttribute('src'),oldSrc);
    await setViaPicker(p,replace,{name:'bad.png',mimeType:'image/png',buffer:Buffer.from('broken')});
    await p.waitForFunction(()=>document.getElementById('cancelReplacePhoto').hidden);
    assert((await l('#replacePhotoMessage').innerText()).includes('bad.png'));
    assert.equal(await card.locator('img').getAttribute('src'),oldSrc);
    assert.equal(await l('#exportResult').innerText(),result);
    const next=await fixture(p,{name:'same.png',width:640,height:170,color:'#dc8625',marked:true});
    await l(active).waitFor();
    const key=await l('.layout-option[aria-pressed="true"]').getAttribute('data-layout-id');
    await setViaPicker(p,replace,next);
    await p.waitForFunction(old=>document.querySelectorAll('#photoGrid .photo-card img')[1].getAttribute('src')!==old,oldSrc);
    assert.deepEqual(await readCardIds(p),ids);
    assert.deepEqual(await l('#photoGrid .photo-name').allInnerTexts(),['same.png','same.png','last.png','extra.png']);
    assert.equal(await l('.layout-option[aria-pressed="true"]').getAttribute('data-layout-id'),key);
    assert.equal(await l('#zoomRange').inputValue(),'3');assert.equal(await l('#heroButton').getAttribute('aria-pressed'),'true');
    assert.equal(await l('#exportResult').isVisible(),false);
    const changed=await takeDownload(p,l('#exportButton'));assert(!changed.equals(previous));
    const count=await p.evaluate(async data=>{
      const pixels=await Promise.all(data.map(async str=>{
        const image=new Image();image.src='data:image/png;base64,'+str;await image.decode();
        const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d');ctx.drawImage(image,0,0);return ctx.getImageData(0,0,c.width,c.height).data;
      }));
      let changed=0,movedOther=0;
      for(let at=0;at<pixels[0].length;at+=4){
        const dif=Math.max(...[0,1,2].map(i=>Math.abs(pixels[0][at+i]-pixels[1][at+i])));
        if(dif<=4)continue;changed++;
        const [r,g,b]=pixels[0].slice(at,at+3);
        if((r>103&&r>2*g&&r>2*b)||(g>100&&r<35&&b>60&&b<110)||(r>=141&&b>145&&g>70&&g<115))movedOther++;
      }
      return {changed,movedOther};
    },[previous.toString('base64'),changed.toString('base64')]);
    assert(count.changed>2000,'new source appears in output');assert(count.movedOther<50,'other colored cells do not move');
    await p.waitForFunction(()=>document.body.dataset.exporting==='false');
    await l('#undoButton').click();assert.equal(await card.locator('img').getAttribute('src'),oldSrc);
    assert((await takeDownload(p,l('#exportButton'))).equals(previous),'Undo restores source and pixel geometry');
    await p.waitForFunction(()=>document.body.dataset.exporting==='false');
    await l('#redoButton').click();assert((await takeDownload(p,l('#exportButton'))).equals(changed),'Redo restores new source and pixel geometry');
    await p.waitForFunction(()=>document.body.dataset.exporting==='false');
    await l('.layout-option[aria-pressed="false"]').first().click();
    await l('.layout-option[data-layout-id="'+key+'"]').click();
    assert((await takeDownload(p,l('#exportButton'))).equals(changed),'reselecting the preserved frame matches its thumbnail and geometry');
    await p.waitForFunction(()=>document.body.dataset.exporting==='false');
    await l('#undoButton').click();await l('#redoButton').click();
    assert((await takeDownload(p,l('#exportButton'))).equals(changed),'history keeps preserved frames even after trialing another layout');
  });
}
async function inspectorCheck(browser,options={}){
  await withPage(browser,{width:320,height:568,touch:true,...options},async p=>{
    const l=s=>p.locator(s),save=l('[data-mobile-key="save"]'),stage=l('#previewInspectViewport');
    await setViaPicker(p,l('#chooseButton'),await Promise.all([fixture(p,{name:'a.png',marked:true}),fixture(p,{name:'b.png',color:'#872604'})]));
    await photosReady(p,2);await phaseReady(p);
    await l('[data-mobile-key="finish"]').click();await l('[data-ratio-key="9:16"]').click();
    await save.click();await l('#savePreviewCanvas').waitFor();
    await l('#outputFilename').fill('qa-preview');await l('[data-format="png"]').click();
    const open=l('#openPreviewInspect');assert.equal(await open.count(),1,'Save tab has an inspection action');
    const before=await canvasData(p,'#savePreviewCanvas'),saveBefore=await takeDownload(p,save);
    await p.waitForFunction(()=>document.body.dataset.exporting==='false');
    await open.press('Enter');const d=l('#previewInspectDialog');await d.waitFor();
    assert(await l('#previewInspectDialog #savePreviewCanvas').isVisible(),'reuse the clean Save canvas');
    assert.deepEqual(await canvasData(p,'#savePreviewCanvas'),before);
    const geom=()=>stage.evaluate(s=>[s.clientWidth,s.clientHeight,s.scrollWidth,s.scrollHeight,s.scrollLeft,s.scrollTop]);
    const g=await geom();assert(g[0]>140&&g[1]>110&&g[2]<=g[0]+1&&g[3]<=g[1]+1,'first view fits '+g);
    for(let i=0;i<4;i++)await l('#previewInspectMore').click();
    const larger=await geom();assert(larger[3]>larger[1]&&(p.viewportSize().height<400||p.viewportSize().width>500||larger[2]>larger[0]),'larger preview is pannable '+larger);
    await stage.focus();await stage.press('End');await p.waitForFunction(()=>{const n=document.getElementById('previewInspectViewport');return n.scrollHeight>n.clientHeight&&n.scrollTop>0});
    await l('#previewInspectFit').click();
    await p.waitForFunction(()=>{const n=document.getElementById('previewInspectViewport');return n.scrollWidth<=n.clientWidth+1&&n.scrollHeight<=n.clientHeight+1&&n.scrollLeft===0&&n.scrollTop===0});
    await p.keyboard.press('Escape');await d.waitFor({state:'hidden'});
    assert.equal(await p.evaluate(()=>document.activeElement.id),'openPreviewInspect');
    assert.equal(await l('#outputFilename').inputValue(),'qa-preview');
    assert.deepEqual(await canvasData(p,'#savePreviewCanvas'),before);
    const saveAfter=await takeDownload(p,save);assert(saveAfter.equals(saveBefore),'inspection cannot alter output');
  });
}
async function thumbnailCheck(browser,options={}){
  await withPage(browser,options,async p=>{
    const l=s=>p.locator(s),choice=l('.layout-option').nth(2),active='.layout-option[aria-pressed="true"] .layout-thumb';
    await setViaPicker(p,l('#chooseButton'),await Promise.all([
      fixture(p,{name:'portrait.png',width:155,height:480,color:'#eeaa14',marked:true,alpha:true}),
      fixture(p,{name:'wide.png',width:560,height:210,color:'#4c5574',marked:true}),
      fixture(p,{name:'square.png',width:280,height:280,color:'#12723d',marked:true})
    ]));
    await photosReady(p,3);await phaseReady(p);
    assert(await choice.locator('canvas.layout-thumb').count()===1,'candidate uses actual preview raster, not a CSS center crop');
    await choice.click();
    const wait=()=>p.waitForFunction(()=>Array.from(document.querySelectorAll('canvas.layout-thumb')).every(c=>c.dataset.rendered==='true'));
    await wait();const initial=(await canvasData(p,active))[2];
    const check=async edit=>{
      const old=(await canvasData(p,active))[2];await edit();await waitCanvasDifferent(p,active,old);await wait();
    };
    await check(()=>l('#zoomRange').press('End'));
    await check(()=>l('#previewCanvas').press('Shift+ArrowRight'));
    await check(()=>l('#fitButton').click());
    await check(()=>l('#photoGrid .rotate-photo-button').first().click());
    await check(()=>l('#gapRange').press('End'));
    await check(()=>l('#marginRange').press('End'));
    await check(()=>l('#radiusRange').press('End'));
    await l('[data-format="png"]').click();await check(()=>l('#transparentBackground').check());
    await p.waitForFunction(selector=>{
      const c=document.querySelector(selector);if(!c)return false;const ctx=c.getContext('2d');return [[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]].every(([x,y])=>ctx.getImageData(x,y,1,1).data[3]===0);
    },active);
    assert.notEqual((await canvasData(p,active))[2],initial);
    const stats=await p.locator(active).evaluate(c=>{const act=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      return {alpha:act[3],max:Math.max(c.width,c.height),tiles:document.querySelectorAll('canvas.layout-thumb').length};});
    assert.deepEqual(stats,{alpha:0,max:240,tiles:6});
    const png=await takeDownload(p,l('#exportButton'));
    const mismatch=await p.locator(active).evaluate(async (c,b64)=>{
      const image=new Image();image.src='data:image/png;base64,'+b64;await image.decode();
      const copy=document.createElement('canvas');copy.width=c.width;copy.height=c.height;
      const ctx=copy.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,c.width,c.height);
      const left=c.getContext('2d').getImageData(0,0,c.width,c.height).data,right=ctx.getImageData(0,0,c.width,c.height).data;
      let error=0;for(let i=0;i<left.length;i++)error+=Math.abs(left[i]-right[i]);return error/left.length;
    },png.toString('base64'));
    assert(mismatch<4,'edited thumbnail and downsampled full-quality PNG mean channel error: '+mismatch);
    console.log('Candidate vs. PNG mean channel error',mismatch.toFixed(3));
  });
}
async function replacementLifecycleCheck(browser,options={}){
  await withPage(browser,options,async p=>{
    const l=s=>p.locator(s),cards=l('#photoGrid .photo-card'),btn=id=>l('.photo-card[data-photo-id="'+id+'"] .replace-photo-button');
    await setViaPicker(p,l('#chooseButton'),await Promise.all([
      fixture(p,{name:'first.png',marked:true}),
      fixture(p,{name:'last.png',color:'#e46913'})
    ]));
    await photosReady(p,2);await phaseReady(p);
    const ids=await readCardIds(p),original=await cards.first().locator('img').getAttribute('src');
    await p.evaluate(()=>{
      const original=window.createImageBitmap,create=URL.createObjectURL.bind(URL),revoke=URL.revokeObjectURL.bind(URL);
      const releases={},audit={created:[],revoked:[],decoded:0};
      URL.createObjectURL=blob=>{const url=create(blob);audit.created.push(url);return url};
      URL.revokeObjectURL=url=>{audit.revoked.push(url);revoke(url)};
      window.createImageBitmap=async(file,...rest)=>{
        if(file?.name?.startsWith('pause-')){
          await new Promise(resolve=>{releases[file.name]=resolve});
          const bitmap=await original(file,...rest);audit.decoded++;return bitmap;
        }
        return original(file,...rest);
      };
      window.qaReplace={releases,audit};
    });
    const begin=async(name)=>{
      const next=await fixture(p,{name,width:408,height:193,color:'#989050'});
      await setViaPicker(p,btn(ids[0]),next);
      await p.waitForFunction(name=>Boolean(window.qaReplace.releases[name]),name);
      assert(await l('#exportButton').isDisabled(),'old collage cannot be exported while pending');
      assert.equal(await l('.photo-card[data-photo-id="'+ids[0]+'"] img').getAttribute('src'),original);
    };
    const finish=async(name,n)=>{
      await p.evaluate(name=>window.qaReplace.releases[name](),name);
      await p.waitForFunction(n=>window.qaReplace.audit.decoded===n,n);
      await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    };
    await begin('pause-cancel.png');await l('#cancelReplacePhoto').press('Enter');await finish('pause-cancel.png',1);
    assert(await l('#replacePhotoStatus').isHidden());assert.equal(await cards.first().locator('img').getAttribute('src'),original);
    await begin('pause-reorder.png');await cards.first().locator('.order-button').nth(1).click();await finish('pause-reorder.png',2);
    assert.deepEqual(await readCardIds(p),ids.slice().reverse());assert.equal(await cards.last().locator('img').getAttribute('src'),original);
    await begin('pause-old.png');
    const next=await fixture(p,{name:'new.png',width:150,height:530,color:'#984ccb'});
    await setViaPicker(p,btn(ids[0]),next);await l('.photo-name').filter({hasText:'new.png'}).waitFor();
    await finish('pause-old.png',3);
    assert.deepEqual(await l('.photo-name').allInnerTexts(),['last.png','new.png']);assert.deepEqual(await readCardIds(p),ids.slice().reverse());
    const audit=await p.evaluate(()=>window.qaReplace.audit);
    assert.equal(audit.created.length,1,'cancelled sources never allocate thumbnail URLs');assert.equal(audit.revoked.length,0,'committed sources and undo remain usable');
    await l('#undoButton').click();assert.equal(await cards.last().locator('img').getAttribute('src'),original);
  });
}
async function runEditorChecks(browser,options={}){
  for(const fn of [replacementCheck,replacementLifecycleCheck,inspectorCheck,thumbnailCheck]){
    if(options.only&&options.only!==fn.name)continue;
    await fn(browser,options);
    console.log('PASS',fn.name,options.lang||'en',options.url||'readable');
  }
}
module.exports={runEditorChecks,replacementCheck,replacementLifecycleCheck,inspectorCheck,thumbnailCheck,fixture};
if(require.main===module)(async()=>{
  const browser=await require('playwright').chromium.launch();
  try{await runEditorChecks(browser,{only:process.argv[2]})}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
