// Smoke-test the final standalone file offline in a disposable browser context.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const file=path.resolve(__dirname,'../index.html'),url=pathToFileURL(file).href;
const report={checks:[],errors:[],sha256:{'index.html':require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')}};
const pass=label=>{report.checks.push(label);console.log('PASS',label)};
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
 try {
   const c=await browser.newContext({offline:true,serviceWorkers:'block',locale:'zh-TW',viewport:{width:1180,height:810}});
   const p=await c.newPage();
   p.on('pageerror',e=>report.errors.push(e.message));
   p.on('request',req=>{if(![url,'data:','blob:'].some(x=>req.url().startsWith(x)))report.errors.push('External resource requested')});
   await p.goto(url);
   await p.waitForSelector('#loading',{state:'detached'});
   await p.waitForSelector('.stage.aurora[data-scene3d][data-world^=harbor-seal]');
   assert(!await p.isVisible('.terrain'));
   assert(await p.isVisible('#swimBtn'));
   assert(await p.isVisible('#sealCanvas'));
   pass('Offline standalone file opens with the Alaskan landscape, aurora and WebGL seal');
   await p.click('[data-species=hawaiian-monk-seal]');
   await p.waitForSelector('#stage[data-world^=hawaiian-monk-seal]');
   await p.click('#habitatBtn');
   assert.equal(await p.getAttribute('#stage','data-weather'),'clear');
   await p.reload();
   await p.waitForSelector('#stage[data-world^=hawaiian-monk-seal]');
   assert.equal(await p.getAttribute('#stage','data-weather'),'breeze');
   assert.equal(await p.textContent('#habitatPlace'),'夏威夷群島');
   assert.deepEqual(report.errors,[]);
   pass('Offline reload retains the saved species and restores local default weather without external requests');
 }catch(e){report.errors.push(e.message);throw e}
 finally{await browser.close();fs.writeFileSync(path.join(__dirname,'evidence/local.json'),JSON.stringify(report,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
