const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const uri='https://sealo.test/world',body=fs.readFileSync(path.join(__dirname,'../index.html'));
const out=path.join(__dirname,'evidence');
const errors=[],checks=[];
function pass(label){checks.push(label);console.log('PASS',label)}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
 try{
  const c=await browser.newContext({locale:'zh-TW',viewport:{width:1366,height:830},serviceWorkers:'block'});
  await c.route('**/*',r=>r.request().url()===uri?r.fulfill({body,contentType:'text/html;charset=utf-8'}):r.abort());
  const p=await c.newPage();p.setDefaultTimeout(9500);
  p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
  const snap=name=>p.screenshot({path:path.join(out,name+'.png')});
  await p.addInitScript(()=>{
    // Assert poses at submission time, including the very first frame.
    for(const key of ['uniform1f','uniform2f','uniform3f']){
      const orig=WebGLRenderingContext.prototype[key];
      WebGLRenderingContext.prototype[key]=function(location,...values){
        if(values.some(v=>!Number.isFinite(v))) throw Error('Nonfinite pose '+key);
        return orig.call(this,location,...values);
      };
    }
  });
  const boot=async()=>{await p.goto(uri);await p.waitForSelector('#loading',{state:'detached',timeout:30000});};
  await boot();await p.waitForTimeout(550);
  assert(await p.evaluate(()=> {
    const canvas=document.querySelector('#sealCanvas');
    const gl=canvas.getContext('webgl');
    // Read the centre immediately after the next draw, before the buffer is discarded.
    return new Promise(resolve=>{
      const draw=gl.drawArrays;
      gl.drawArrays=function(...args){
        draw.apply(this,args);
        if(gl.getParameter(gl.FRAMEBUFFER_BINDING) || !gl.getUniformLocation(gl.getParameter(gl.CURRENT_PROGRAM),'uFur'))return;
        const pixel=new Uint8Array(4);
        gl.readPixels(canvas.width>>1,canvas.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
        gl.drawArrays=draw;
        resolve(pixel[3]>200);
      };
      setTimeout(()=>resolve(false),6500);
    });
  }));
  pass('visible seal before any interaction, finite gesture uniforms');
  await snap('atlas-home');
  await p.click('#libraryBtn');await p.waitForTimeout(550);await snap('atlas');
  await p.click('[data-lib=spotted-seal]');await p.click('.site-picks [data-point="1"]');
  assert.match(await p.innerText('.evidence'),/15991/);await snap('atlas-tracking');
  await p.click('[data-scroll=evidence]');await p.waitForTimeout(900);await snap('atlas-history');
  await p.evaluate(()=>document.querySelector('.library-article').scrollTop=0);
  await p.click('[data-map=all]');await p.click('.site-picks [data-point="7"]');
  assert.equal(await p.locator('[data-jump]').count(),5);await snap('atlas-oceans');
  await p.click('[data-jump=ross-seal]');assert.match(await p.innerText('.lib-latin'),/Ommatophoca/);
  pass('select a site, switch regions and open the species article');
  await p.click('[data-lib=caribbean-monk-seal]');
  assert.equal(await p.locator('.map-dot:not(.h)').count(),0);
  assert.match(await p.innerText('.evidence'),/1952/);
  pass('extinction history is never mapped as current');
  for(const width of [1366,390,320]){
    await p.setViewportSize({width,height:width===320?670:830});
    const issues=await p.evaluate(()=>{
     let problems=[];
     for(const b of document.querySelectorAll('[data-lib]')){
      b.click();
      if(!document.querySelector('.map-dot')||document.querySelectorAll('.refs a').length<4||document.querySelectorAll('.evidence p').length<2) problems.push(b.dataset.lib);
      for(const s of ['.library-shell','.library-article','.atlas','.library-top']) {
        const el=document.querySelector(s);
        if(el.scrollWidth>el.clientWidth+2) problems.push([b.dataset.lib,s,el.scrollWidth,el.clientWidth]);
      }
     }
     return problems;
    });
    assert.deepEqual(issues,[]);
    if(width===390){await p.click('[data-lib=harp-seal]'); await snap('atlas-phone');}
    pass(width+'px, 20 species with mapped evidence, references and no overflow');
  }
  await p.click('#libraryClose');
  await p.setViewportSize({width:1366,height:830});
  await p.waitForSelector('#sealCanvas:visible');
  const actions=[['wave',480],['hop',410],['feed',425],['play',342],['dance',590],['belly',624],['pet',184]];
  const tap=action=>p.click('[data-action="'+action+'"],[data-trick="'+action+'"]');
  for (const [action,delay] of actions){
    await tap(action);
    await p.waitForTimeout(delay);
    await snap('gl-'+action);
    await p.waitForTimeout(1450-delay);
  }
  assert(await p.isVisible('#sealCanvas'));
  pass('seven actions on the WebGL stage');
  await p.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(k,...args){return k.includes('webgl')?null:get.call(this,k,...args)};
  });
  await boot();
  for(const [action,delay] of actions){
    await tap(action);await p.waitForTimeout(delay);
    await snap('action-'+action);
    await p.waitForTimeout(1450-delay);
  }
  await p.waitForTimeout(620);
  assert.equal(await p.locator('.fx-fish,.fx-snowball,.fx-pat').count(),0);
  assert.equal(await p.evaluate(()=>document.querySelector('#fallbackSeal svg > g').getAnimations({subtree:true}).length),0);
  pass('seven illustrated actions settle with no leftover effects');
  assert.deepEqual(errors,[]);
 }finally{await browser.close();fs.writeFileSync(path.join(out,'atlas.json'),JSON.stringify({checks,errors},null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
