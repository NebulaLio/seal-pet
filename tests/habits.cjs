// Test the shipped standalone file, with isolated local storage and no network.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const file=path.resolve(__dirname,'../index.html'),out=path.join(__dirname,'evidence');
const report={checks:[],errors:[],sha256:{'index.html':require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')}};
const pass=m=>{report.checks.push(m);console.log('PASS',m)};
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
  try{
    const p=await browser.newPage({offline:true,locale:'zh-TW',viewport:{width:1366,height:830}});
    p.on('pageerror',e=>report.errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});
    const stage=p.locator('#stage'),card=p.locator('#habitCard'),toggle=p.locator('#petProfile');
    const shot=name=>stage.screenshot({path:path.join(out,'habit-'+name+'.png')});
    const select=id=>p.evaluate(id=>document.querySelector('#speciesGrid [data-species="'+id+'-seal"]').click(),id);
    const until=(key,expected)=>p.waitForFunction(([key,expected])=>document.querySelector('#stage').dataset[key]===expected,[key,expected],{timeout:32000});
    await p.goto(pathToFileURL(file).href);
    await p.waitForSelector('#loading',{state:'detached'});
    await toggle.click();
    assert(await card.isVisible());
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    await p.waitForTimeout(250);await shot('harbor');
    await p.keyboard.press('Escape');
    assert(!await card.isVisible());
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    await toggle.click();await p.click('#habitatBtn');
    assert(!await card.isVisible());
    pass('Profile opens on the stage, closes on Escape or outside click');
    await p.mouse.move(1,1);
    for(const [id,pose] of [['hawaiian-monk','doze'],['northern-elephant','snooze']]){
      await select(id);await until('rest','asleep');
      assert.equal(await stage.getAttribute('data-travel'),pose);
      await p.waitForTimeout(870);
      assert(await p.isVisible('.dream-bubbles i:first-child'));
      await shot(id);
      await p.click('[data-action=pet]');
      await until('rest','awake');await until('travel','idle');
      assert(!await p.isVisible('.dream-bubbles i:first-child'));
    }
    pass('Both natural sleep poses show a sleep cue and wake up on petting');
    await select('spotted');await until('travel','skip');
    await until('gait','flight');await shot('spotted');
    await select('ringed');await until('air','under');await shot('ringed');
    await until('air','breath');await until('air','under');await until('air','breath');
    assert.equal(await p.locator('#sealCanvas').evaluate(el=>el.getContext('webgl').getError()),0);
    pass('Extra hops and two successive dives with two breaths on the live WebGL stage');
    await p.setViewportSize({width:320,height:720});
    await p.emulateMedia({reducedMotion:'reduce'});
    for(const lang of ['zh-Hant','zh-Hans','en','ja']){
      await p.locator('#langSelect').selectOption(lang);
      await select('southern-elephant');
      await toggle.click();await p.waitForTimeout(300);await shot('phone-'+lang);
      const rows=await p.evaluate(()=>{
        const $=sel=>document.querySelector(sel);
        return Array.from(document.querySelectorAll('#speciesGrid [data-species]'),node=>{
          $('#speciesGrid [data-species="'+node.dataset.species+'"]').click();
          const box=$('#habitCard').getBoundingClientRect(),stage=$('#stage').getBoundingClientRect();
          return {
            title:$('#habitTitle').textContent,line:$('#habitLine').textContent,
            same:$('#habitTitle').textContent===$('#habitName').textContent,
            fits:box.width>0&&box.x>=stage.x&&box.right<=stage.right&&box.bottom<=stage.bottom,
            clear:$('#petProfile').getBoundingClientRect().right<=$('.stage-badges').getBoundingClientRect().left,
            style:$('#stage').dataset.habit
          };
        });
      });
      assert.equal(rows.length,20);
      assert(rows.every(r=>r.same&&r.fits&&r.clear&&r.title&&r.line));
      for(const key of ['title','line'])assert.equal(new Set(rows.map(r=>r[key])).size,20);
      assert.equal(new Set(rows.map(r=>r.style)).size,4);
      await toggle.click();assert(!await card.isVisible());
      pass(lang+' at 320px, twenty distinct profiles and unobstructed controls');
    }
    assert.deepEqual(report.errors,[]);
  }catch(e){report.errors.push(e.message);throw e}
  finally{await browser.close();fs.writeFileSync(path.join(out,'habits.json'),JSON.stringify(report,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
