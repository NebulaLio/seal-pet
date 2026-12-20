// Offline touch, resolution and GPU work checks for the shipping single file.
// Counts are work submitted to WebGL, not estimates of a particular phone's FPS.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const file=path.resolve(__dirname,'../index.html'),out=path.join(__dirname,'evidence');
const report={checks:[],errors:[],sha256:{'index.html':require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')}};
fs.mkdirSync(out,{recursive:true});
const pass=m=>{report.checks.push(m);console.log('PASS',m)};
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
  try{
    const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,hasTouch:true,isMobile:true,locale:'zh-TW',offline:true});
    p.on('pageerror',e=>report.errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
    await p.addInitScript(()=>{
      const measure=window.work={main:0,mirror:0,indexed:0,vertices:0,slow:false};
      const proto=WebGLRenderingContext.prototype;
      let mirror=false;
      for(const key of ['clear','bindFramebuffer','drawArrays','drawElements']){
        const draw=proto[key];
        proto[key]=function(...args){
          if(key==='bindFramebuffer')mirror=!!args[1];
          else if(key==='clear')measure[mirror?'mirror':'main']++;
          else if(key==='drawArrays')measure.vertices+=args[2];
          else{measure.indexed++;measure.vertices+=args[1]}
          return draw.apply(this,args);
        };
      }
      // Inject slower delivery only during the adaptation check.
      const raf=window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame=fn=>!measure.slow?raf(fn):raf(t=>setTimeout(()=>fn(performance.now()),65));
    });
    const wait=ms=>p.waitForTimeout(ms);
    const stats=()=>p.evaluate(()=>{
      const canvas=document.querySelector('#sealCanvas');
      return {...work,width:canvas.width,height:canvas.height,pixels:canvas.width*canvas.height};
    });
    const shot=name=>p.locator('#stage').screenshot({scale:'css',path:path.join(out,'mobile-'+name+'.png')});
    await p.goto(pathToFileURL(file).href);
    await p.waitForSelector('#loading',{state:'detached'});
    await p.waitForSelector('#stage[data-scene3d]');
    await wait(1300);
    const initial=report.initial=await stats();
    assert(initial.main>2&&initial.indexed>=initial.main&&initial.pixels<=219000);
    assert(initial.vertices/initial.main<180000 && initial.mirror<initial.main);
    await shot('aurora');
    pass('High-DPI phone uses a bounded draw surface, indexed sea and fewer mirror passes');

    const cdp=await p.context().newCDPSession(p);
    const touch=async(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
    const swipe=async(dx,dy)=>{
      const r=await p.locator('#stage').boundingBox();
      const x=r.x+r.width*.54,y=r.y+r.height*.6;
      await touch('touchStart',x,y);
      for(let i=1;i<=9;i++){await touch('touchMove',x+dx*i/9,y+dy*i/9);await wait(18)}
      await touch('touchEnd');
    };
    const forward=()=>p.evaluate(()=>{
      const gl=document.querySelector('#sealCanvas').getContext('webgl');
      const prog=gl.getParameter(gl.CURRENT_PROGRAM);
      return gl.getUniform(prog,gl.getUniformLocation(prog,'camF'))[0];
    });
    const base=await forward();
    await swipe(-128,0);await wait(350);
    assert(Math.abs(await forward()-base)>.2);
    await swipe(0,-184);await p.waitForFunction(()=>scrollY>30);
    pass('Horizontal touch turns the camera and vertical movement scrolls the page');

    await p.evaluate(()=>window.scrollTo({top:document.body.scrollHeight,behavior:'instant'}));
    await p.waitForFunction(()=>document.querySelector('#stage').getBoundingClientRect().bottom<0);
    await wait(220);const away=await stats();await wait(510);
    assert.equal((await stats()).main,away.main);
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.waitForFunction(n=>work.main>n+2,away.main);
    await p.tap('#quickLibrary');await p.waitForSelector('#libraryDialog[open]');
    await wait(400);const paused=await stats();await wait(600);
    assert.equal((await stats()).main,paused.main);
    await p.tap('#libraryClose');await p.waitForFunction(n=>work.main>n+2,paused.main);
    pass('Hidden and covered stages suspend rendering and resume on return');

    await p.evaluate(()=>document.querySelector('[data-species="harbor-seal"]').click());
    const normal=await stats();
    await p.evaluate(()=>work.slow=true);
    await p.waitForFunction(w=>document.querySelector('#sealCanvas').width<w*.94,normal.width,{timeout:8000});
    await p.evaluate(()=>work.slow=false);
    report.reduced=await stats();
    await p.tap('#powerBtn');await wait(300);
    const eco=await stats();assert(eco.pixels<105000);
    await p.tap('#powerBtn');await wait(300);
    assert((await stats()).pixels>eco.pixels);
    pass('Slow frames trigger resolution reduction, and the power switch still works');

    await p.setViewportSize({width:844,height:390});await wait(550);
    const wide=await stats();
    assert(wide.width>wide.height && wide.pixels<=219000);
    await shot('landscape');
    await p.setViewportSize({width:390,height:844});await wait(380);
    const ids=await p.locator('#speciesGrid [data-species]').evaluateAll(els=>els.map(el=>el.dataset.species));
    assert.equal(ids.length,20);
    for(const id of ids){
      await p.evaluate(id=>document.querySelector('[data-species="'+id+'"]').click(),id);
      await p.waitForFunction(id=>document.querySelector('#stage').dataset.world?.startsWith(id+'/'),id);
    }
    assert.equal(await p.evaluate(()=>document.querySelector('#sealCanvas').getContext('webgl').getError()),0);
    pass('Rotation and all twenty mobile habitat swaps render without GL errors');
    assert.deepEqual(report.errors,[]);
  }catch(e){report.errors.push(e.message);throw e}
  finally{await browser.close();fs.writeFileSync(path.join(out,'mobile.json'),JSON.stringify(report,null,2))}
})().catch(e=>{console.error(e);process.exitCode=1});
