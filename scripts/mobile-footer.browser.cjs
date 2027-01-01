// Shell, modal and navigation checks for the generated, offline application.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const config=require('../app.config.json');
const license=fs.readFileSync(path.resolve(__dirname,'../LICENSE'),'utf8').trim().replace(/\r\n/g,'\n');
const evidence=path.resolve('test-results/mobile-footer');

async function checkHelp(page,language,phone,label){
  const help=page.locator('#helpDialog');
  await page.locator('#helpButton').focus();
  await page.keyboard.press('Enter');
  assert.equal(await help.isVisible(),true,label+': keyboard opens Help');
  assert.equal(await help.locator('#helpTitle').innerText(),language==='ja'?'使い方と注意事項':'How to use & notes');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).overflowY),'hidden',label+': modal locks background');
  assert.equal(await help.locator('.help-phone').first().isVisible(),phone);
  assert.equal(await help.locator('.help-pc').first().isVisible(),!phone);
  const instructions=await help.innerText();
  assert.match(instructions,/90°/,label+': photo rotation');
  assert.match(instructions,language==='ja'?/「拡大」/:/Zoom/,label+': zoom');
  assert.match(instructions,language==='ja'?/この写真を大きく/:/Make this photo larger/,label+': featured photo');
  const history=/取り消し|元に戻|やり直|undo|redo/i;
  assert.equal(history.test(instructions),!phone,label+': Help only describes available history controls');
  const about=help.locator('.build-details>summary');
  assert.equal(await about.innerText(),language==='ja'?'アプリ情報':'About this app');
  assert.equal(await about.locator('.about-icon circle').count(),2,'ⓘ is distinct from Help');
  await about.focus();
  await page.keyboard.press('Space');
  assert.equal(await help.locator('#buildVersion').innerText(),config.version);
  const utc=await page.evaluate(()=>window.StandaloneAssets.manifest.generatedAtUtc);
  assert.equal(await help.locator('#builtAt').innerText(),utc.slice(0,16).replace('T',' ')+' UTC');
  await help.locator('.license-details>summary').click();
  const text=help.locator('.license-text');
  assert.equal((await text.textContent()).trim(),license);
  await help.locator('.dialog-body').evaluate(el=>{el.scrollTop=el.scrollHeight});
  const bounds=await text.evaluate(el=>{el.scrollIntoView({block:'end'});
    const range=document.createRange(),node=el.firstChild;
    range.setStart(node,node.textContent.length-1);range.setEnd(node,node.textContent.length);
    const line=range.getBoundingClientRect(),body=el.closest('.dialog-body'),clip=body.getBoundingClientRect();
    return {lastLine:line.bottom,firstPixel:line.top,top:Math.max(clip.top,0),bottom:Math.min(clip.bottom,innerHeight),overflow:body.scrollWidth-body.clientWidth};
  });
  assert.ok(bounds.firstPixel>=bounds.top-1&&bounds.lastLine<=bounds.bottom+1&&bounds.overflow<=1,label+': Help end reachable '+JSON.stringify(bounds));
  const header=await help.locator('.dialog-header').boundingBox();
  assert.ok(header&&header.y>=0&&header.y+header.height<=page.viewportSize().height,label+': Help header stays visible');
  await page.keyboard.press('Escape');
  assert.equal(await help.isVisible(),false,label+': Escape closes Help');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'helpButton',label+': focus restored');
  assert.notEqual(await page.evaluate(()=>getComputedStyle(document.documentElement).overflowY),'hidden',label+': background unlocked');
  await page.locator('#helpButton').click();
  assert.equal(await help.locator('.dialog-body').evaluate(el=>el.scrollTop),0,label+': reopen at beginning');
  await page.locator('#closeHelpButton').click();
  assert.equal(await help.isVisible(),false,label+': close button');
  await page.locator('#helpButton').click();
  await page.mouse.click(2,2);
  assert.equal(await help.isVisible(),false,label+': backdrop');
}

async function main(){
  fs.mkdirSync(evidence,{recursive:true});
  const browser=await chromium.launch();
  try{
    for(const language of ['ja','en'])for(const [width,height,touch,variant='index'] of [
      [1360,900,false],[601,568,false],[600,568,false],[320,568,true],[393,252,false],[900,500,true],[1024,390,true],
      [1360,900,false,'index.self-extract'],[320,568,true,'index.self-extract']
    ]){
      const context=await browser.newContext({viewport:{width,height},locale:language,reducedMotion:'reduce',hasTouch:touch,offline:true});
      const page=await context.newPage(),errors=[],requests=[],label=language+'-'+width+'x'+height+(touch?'-coarse':'')+'-'+variant;
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
      page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
      try{
        await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/'+variant+'.html')).href);
        await page.locator('#helpButton').waitFor();
        if(await page.locator('html').getAttribute('lang')!==language)await page.locator('#languageButton').click();
        const phone=width<=600||(touch&&height<=520);
        const badge=page.locator('[data-i18n="privacyBadge"]');
        assert.equal((await badge.textContent()).trim(),language==='ja'?'完全ローカル処理':'Fully local processing');
        assert.equal(await badge.isVisible(),!phone,label+': local badge');
        assert.equal(await page.locator('body > footer').isVisible(),page.viewportSize().width > 820,label+': footer');
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+': page width');
        assert.equal(await page.locator('.app-mobile-bottom-bar').isVisible(),phone,label+': functional navigation preserved');
        assert.equal(await page.locator('#dropTitle').isVisible(),!phone,label+': desktop drop hint only');
        await page.locator('#chooseButton').focus();
        await page.keyboard.press('Tab');
        assert.notEqual(await page.evaluate(()=>document.activeElement.id),'fileInput',label+': no invisible file input in tab order');
        if(phone)assert.equal(await page.evaluate(()=>document.activeElement.id),'fileFallbackButton');
        assert.doesNotMatch(await page.locator('.app-header').innerText(),/v?\d+\.\d+\.\d+/);
        assert.equal(await page.locator('footer #footerVersion').textContent(),'v'+config.version);
        assert.equal(await page.locator('footer a').getAttribute('href'),'https://github.com/ttomohisa/htmlapps-photo-collage');
        if([1360,320].includes(width))await page.screenshot({path:path.join(evidence,label+'.png')});
        await checkHelp(page,language,phone,label);
        assert.deepEqual(errors,[],label+': runtime errors');assert.deepEqual(requests,[],label+': external requests');
        console.log('PASS '+label);
      }catch(error){
        await page.screenshot({path:path.join(evidence,'failure-'+label+'.png')}).catch(()=>{});
        throw error;
      }finally{await context.close()}
    }
  }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
