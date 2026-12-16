'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{test}=require('node:test');
const source=fs.readFileSync(path.resolve(__dirname,'../src/index.template.html'),'utf8');
function slice(start,end){
  const lo=source.indexOf('    function '+start+'('),hi=source.indexOf('    function '+end+'(',lo);
  assert(lo>=0&&hi>lo,'missing '+start);
  return source.slice(lo,hi);
}
const {photoSizing,replacementPhoto,collageFrame,cellFrame}=new Function(
  slice('photoRotation','replacementPhoto')+slice('replacementPhoto','renderReplacementStatus')+
  slice('collageFrame','drawPhoto')+'return {photoSizing,replacementPhoto,collageFrame,cellFrame};'
)();
const mk=(width,height,opts={})=>({id:'original',name:'sample.png',file:{name:'sample.png'},thumbUrl:'blob:old',
  width,height,aspect:width/height,cropX:.5,cropY:.5,zoom:1,fit:'fill',hero:false,rotation:0,...opts});
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,a+' vs '+b);
const center=(size,frame,crop)=>(frame/2+Math.max(0,size-frame)*crop)/size;

test('replacement retains slot, featured state and zoom, not the original file or manual rotation',()=>{
  const old=mk(320,640,{rotation:90,zoom:2.6,hero:true,cropX:.31,cropY:.72});
  const next=mk(570,385,{id:'temporary',thumbUrl:'blob:new'});
  const actual=replacementPhoto(old,next,{w:225,h:190});
  assert.equal(actual.id,old.id);assert.notEqual(actual.file,old.file);assert.equal(actual.thumbUrl,next.thumbUrl);
  assert.equal(actual.hero,true);assert.equal(actual.zoom,2.6);assert.equal(actual.rotation,0);
  const before=photoSizing(old,225,190),after=photoSizing(actual,225,190);
  near(center(before.dw,225,old.cropX),center(after.dw,225,actual.cropX));
  near(center(before.dh,190,old.cropY),center(after.dh,190,actual.cropY));
  assert.equal(old.rotation,90);assert.equal(next.id,'temporary');
});
test('only remaining pan space can keep a crop center; fitted photos stay centered',()=>{
  const frame={w:200,h:170},old=mk(4000,200,{cropX:0,cropY:1});
  const tall=mk(100,460),replacement=replacementPhoto(old,tall,frame);
  assert.equal(replacement.cropX,.5);assert.equal(replacement.cropY,.5);
  const cannotReach=replacementPhoto(old,mk(201,170),frame);
  assert.equal(cannotReach.cropX,0);
  const fit=replacementPhoto({...old,fit:'fit',zoom:3,hero:true},tall,frame);
  assert.equal(fit.fit,'fit');assert.equal(fit.hero,true);assert.equal(fit.cropX,.5);assert.equal(fit.cropY,.5);
  const scale=photoSizing(fit,frame.w,frame.h);
  near(scale.dh,170);assert.equal(scale.overflowX,0);assert.equal(scale.overflowY,0);
});
test('canvas gap, margin and tile frame remain proportional in preview and export',()=>{
  const shape={gap:16,outerMargin:20,cornerRadius:8};
  const preview=collageFrame(900,675,shape),exported=collageFrame(2160,1620,shape),factor=2.4;
  const cell={x:0.2,y:0.33,w:.325,h:.42};
  const a=cellFrame(preview,cell),b=cellFrame(exported,cell);
  for(const key of Object.keys(a))near(a[key]*factor,b[key]);
  near(preview.radius*factor,exported.radius);
});
