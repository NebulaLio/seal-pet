  const quietMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  const quietMotion = () => quietMedia.matches;
  const targets = ['ringed-seal','ribbon-seal','northern-elephant-seal'];
  let resting = false;
  let napTimer;
  let lastDay = '';
  let journalPage = 'daily';
  function today() {
    const date = new Date();
    const dayNumber = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()) / 86400000;
    const day = new Date(dayNumber * 86400000).toISOString().slice(0,10);
    const index = dayNumber % targets.length;
    const id = targets[index];
    const name = spName(SPECIES_BY_ID.get(id));
    const step = state.notes[day] ? 3 : state.observation.date === day ? state.observation.step : 0;
    const hint = [t('prompt.'+index),fmt('right',{name}),fmt('pat.task',{name}),t('finished')][step];
    return {day,id,index,name,step,hint};
  }
  function personality(sp=currentSpecies()) {
    return petRoutines[sp.id].temper;
  }
  function careHint() {
    if (resting) return t('sleep');
    if (state.stats.full < 40) return t('hungry');
    if (state.stats.energy < 40) return t('tired');
    return state.stats.mood < 45 ? t('gentle') : '';
  }
  function wake() {
    if (!resting) return;
    resting = false;
    clearInterval(napTimer);
    updateCompanion();
    updateFallback();
  }
  function toggleNap() {
    if (resting) { wake(); say(t('awake')); return; }
    resting = true;
    updateCompanion();
    updateFallback();
    say(t('sleep'));
    let ticks = 0;
    napTimer = window.setInterval(() => {
      if (!stageVisible()) return;
      addStat('energy', 5, t('vital.energy'));
      if (++ticks >= 6 || state.stats.energy === 100) {
        wake();
        say(t('awake'));
      }
    },5000);
  }
  function syncBookmark() {
    const saved = state.bookmarks.includes(libraryCurrentId);
    const btn = $('#bookmark');
    btn.setAttribute('aria-pressed',String(saved));
    btn.title = t(saved ? 'bookmark.remove' : 'bookmark.add');
    btn.setAttribute('aria-label',btn.title);
  }
  function syncReadingTask() {
    const q = today();
    $('#confirmReading').hidden = q.id !== libraryCurrentId || q.step !== 1;
  }
  function updateCompanion() {
    const q = today();
    lastDay = q.day;
    $('#dailyTitle').textContent = t('daily') + '  ·  ' + (q.step===3?'✓':(q.step+1)+'/3');
    $('#dailyHint').textContent = q.hint;
    $('#noteCount').textContent = String(Object.keys(state.notes).length);
    $('#napLabel').textContent = t(resting ? 'wake' : 'nap');
    dom.stage.classList.toggle('resting',resting);
    $('#napBtn').setAttribute('aria-pressed',String(resting));
    $('#powerBtn').setAttribute('aria-pressed',String(state.lowPower));
    dom.stage.classList.toggle('eco',state.lowPower);
    $('.observation-bar').classList.toggle('completed',q.step === 3);
    resizeGL();
    if (dom.libraryDialog.open) syncReadingTask();
  }
  function checkDate() {
    if (lastDay === today().day) return;
    updateCompanion();
    if ($('#journal').open) renderJournal();
  }
  function finishObservation() {
    const q = today();
    if (q.step !== 2 || q.id !== state.speciesId) return false;
    commit({day:q.day,id:q.id,record:true});
    updateCompanion();
    say(t('finished'));
    spawnSparkles(12,true);
    return true;
  }
  function continueTask() {
    const q = today();
    if (q.step === 0 || q.step === 3) return openJournal(q.step===0?'daily':'notes');
    if (q.step === 1) {
      openLibrary(q.id);
      const appearance = $$('.lib-section',dom.libArticle)[1];
      appearance.classList.add('observation-focus');
      appearance.scrollIntoView({block:'start',behavior:'instant'});
    } else meetTarget(q);
  }
  function meetTarget(q) {
    if (dom.libraryDialog.open) closeLibrary();
    if (state.speciesId !== q.id) selectSpecies(q.id,{silent:true});
    $('.pet-column').scrollIntoView({block:'start',behavior:quietMotion()?'instant':'smooth'});
    say(q.hint,6500);
    $('[data-action="pet"]').focus({preventScroll:true});
  }
  let pair = [];
  function renderComparison(panel) {
    const seals = pair.map(id => SPECIES_BY_ID.get(id));
    const names = seals.map((sp,i) => {
      const options = SPECIES.map(item => '<option value="'+item.id+'"'+(sp.id===item.id?' selected':'')+
        (item.id===pair[1-i]?' disabled':'')+'>'+spName(item)+'</option>').join('');
      return '<div class="compare-seal">'+miniSealMarkup(sp)+'<select aria-label="'+t(i?'right.seal':'left.seal')+
        '" data-side="'+i+'">'+options+'</select><i>'+sp.scientific+'</i></div>';
    });
    const fields = [
      ['detail.stat.length',sp=>sp.length],['detail.stat.weight',sp=>sp.weight],
      ['conservation',sp=>sp.iucn+' · '+statusLabel(sp.iucn)],
      ['library.section.appearance',sp=>profile(sp).appearance],['detail.stat.region',sp=>profile(sp).region],
      ['detail.stat.diet',sp=>profile(sp).diet],['library.section.behavior',sp=>profile(sp).behavior]
    ];
    const stats = fields.map(([label,get])=>'<div class="compare-row"><b>'+t(label)+'</b>'+
      seals.map(sp=>'<div>'+get(sp)+'</div>').join('')+'</div>').join('');
    panel.innerHTML = '<div class="compare-pair">'+names.join('')+'</div>'+stats+
      '<div class="compare-pair">'+seals.map(sp=>'<button type="button" class="detail-btn" data-article="'+sp.id+'">'+t('open.article')+'</button>').join('')+'</div>';
  }
  function openJournal(page) {
    if (page === 'compare') pair = [state.speciesId, SPECIES.find(sp=>sp.id!==state.speciesId).id];
    journalPage = page;
    renderJournal();
    const journal = $('#journal');
    if (!journal.open) journal.showModal();
    $('#journalClose').focus();
    journal.scrollTop = 0;
  }
  function fieldCard(id,day) {
    const sp = SPECIES_BY_ID.get(id);
    return '<button type="button" class="field-card" data-article="'+id+'">'+
      miniSealMarkup(sp)+'<span><small>'+day+'</small><b>'+spName(sp)+'</b><span>'+spInfo(sp).fact+'</span></span></button>';
  }
  function renderJournal() {
    const q = today();
    const panel = $('#journalBody');
    $('#journalTitle').textContent = t(journalPage);
    if (journalPage === 'compare') return renderComparison(panel);
    if (journalPage === 'daily' && q.step > 0) { journalPage = 'notes'; return renderJournal(); }
    if (journalPage === 'daily') {
      const order = targets.slice();
      const shift = Math.floor(Number(q.day.slice(-2)) / 3) % 3;
      order.push(...order.splice(0,shift));
      panel.innerHTML = '<p class="journal-question">'+q.hint+'</p><div class="field-choices">'+
        order.map(id => '<button type="button" data-answer="'+id+'">'+miniSealMarkup(SPECIES_BY_ID.get(id))+'<b>'+spName(SPECIES_BY_ID.get(id))+'</b></button>').join('')+
        '</div><p class="field-feedback" role="status">'+t('choose')+'</p>';
      return;
    }
    const dates = Object.keys(state.notes).sort().reverse();
    const earned = state.collected.length === SPECIES.length;
    const badge = '<div class="medal '+(earned?'earned':'')+'"><span aria-hidden="true">'+(earned?'🏅':'☆')+'</span><b>'+t('award')+'</b><span>'+state.collected.length+' / '+SPECIES.length+'</span></div>';
    panel.innerHTML = badge+'<h3>'+t('cards')+' · '+dates.length+'</h3>'+
      (q.step!==3 ? '<button type="button" class="field-task" data-task>'+q.hint+' →</button>' : '')+
      '<div class="field-notes">'+dates.map(day=>fieldCard(state.notes[day],day)).join('')+'</div>'+
      '<h3>'+t('saved')+' · '+state.bookmarks.length+'</h3>'+
      (state.bookmarks.length ? '<div class="field-notes">'+state.bookmarks.map(id=>fieldCard(id,SPECIES_BY_ID.get(id).scientific)).join('')+'</div>' : '<p>'+t('none')+'</p>')+
      '<div class="backup"><button class="detail-btn" data-export>'+t('export')+'</button><button class="detail-btn light" data-import>'+t('import')+'</button><input id="loadCollection" type="file" accept=".json" hidden></div>'+
      '<h3>'+t('save.title')+'</h3><div class="backup-save"><button class="detail-btn" data-full>'+t('save.export')+'</button><button class="detail-btn light" data-restore>'+t('save.restore')+'</button>'+
      '<input type="file" id="loadSave" accept=".json" hidden></div><p id="backupResult" role="status"></p>';
  }
  function exportCollection() {
    const {collected,libraryRead,bookmarks,notes,echo:{wins,songs}} = state;
    saveFile({format:'sealo.collection.1',collected,libraryRead,bookmarks,notes,echo:{wins,songs}},'SEALO');
  }
  function saveFile(value,name) {
    const data = JSON.stringify(value,null,2);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([data],{type:'application/json'}));
    link.download = name+'-'+today().day+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),3000);
  }
  function exportSave(name='SEALO-save') {
    saveFile({format:'sealo.save.1',state},name);
  }
  async function restoreSave(file) {
    if (!file) return;
    let saved;
    try {
      if (file.size>1024*1024) throw Error();
      const data=JSON.parse(await file.text());
      saved=data?.format==='sealo.save.1' ? data.state : data;
      if ((data?.format && data.format!=='sealo.save.1') ||
          !SPECIES_BY_ID.has(saved?.speciesId) || !Array.isArray(saved.collected) ||
          !statKeys.every(key=>Number.isFinite(saved.stats?.[key]))) throw Error();
    } catch {
      if ($('#backupResult')) $('#backupResult').textContent=t('save.error');
      return;
    }
    if (!$('#journal').open || !confirm(fmt('save.ask',{name:spName(SPECIES_BY_ID.get(saved.speciesId))}))) return;
    refreshFromStorage();
    exportSave('SEALO-before-restore');
    wake();
    const previous=clone(state);
    commit({restore:saved});
    syncFromOtherTab(previous);
    updateNameplate();
    renderJournal();
    if ($('#backupResult')) $('#backupResult').textContent=t('save.ok');
    showToast(t('save.ok'));
  }
  async function importCollection(file) {
    if (!file) return;
    try {
      if (file.size > 1024*1024) throw Error();
      const data = JSON.parse(await file.text());
      const input = data?.format==='sealo.save.1' ? data.state : data;
      if (!Array.isArray(input?.collected) || !input.collected.some(id=>SPECIES_BY_ID.has(id))) throw Error();
      if (input.format !== 'sealo.collection.1' && !SPECIES_BY_ID.has(input.speciesId)) throw Error();
      commit({merge:input});
      habitat.sync();
      renderAll();
      updateLibraryRead();
      updateCompanion();
      if (journalPage === 'notes') renderJournal();
      if ($('#backupResult')) $('#backupResult').textContent = t('import.ok');
    } catch {
      if ($('#backupResult')) $('#backupResult').textContent = t('import.error');
    }
  }
  function handleJournal(event) {
    const button = event.target.closest('button');
    if (!button) return;
    const journal = $('#journal');
    const q = today();
    if (lastDay !== q.day) { checkDate(); return; }
    if (button.dataset.answer) {
      if (button.dataset.answer !== q.id) {
        $('.field-feedback').textContent = t('tryagain');
        button.classList.add('tried');
        return;
      }
      commit({day:q.day,step:1});
      updateCompanion();
      journal.close();
      continueTask();
    } else if (button.hasAttribute('data-task')) {
      journal.close();
      continueTask();
    } else if (button.dataset.article) {
      journal.close();
      openLibrary(button.dataset.article);
    } else if (button.hasAttribute('data-export')) exportCollection();
    else if (button.hasAttribute('data-import')) $('#loadCollection').click();
    else if (button.hasAttribute('data-full')) exportSave();
    else if (button.hasAttribute('data-restore')) $('#loadSave').click();
  }

  // Use one canvas in either window. Restore it before the floating document closes.
  function returnFromPip() {
    if (!pipWindow) return;
    const old = pipWindow;
    pipWindow = null;
    stopFrames();
    $('#pipPlaceholder').after(dom.stage.closest('.pet-column'));
    $('#pipPlaceholder').hidden = true;
    $('#desktopBtn').disabled = false;
    $('#pipBtn').disabled = false;
    dom.exitDesktop.textContent = t('exit.desktop');
    dom.exitDesktop.hidden = true;
    resizeGL();
    startFrames();
    if (!old.closed) old.close();
  }
  async function openPip() {
    if (pipWindow || !window.documentPictureInPicture) return;
    try {
      const win = await window.documentPictureInPicture.requestWindow({width:420,height:475});
      pipWindow = win;
      const inline = document.getElementById('sealoStyles');
      const link = inline ? inline.cloneNode(true) : win.document.createElement('link');
      if (!inline) {
        link.rel = 'stylesheet';
        link.href = document.querySelector('link[rel="stylesheet"]').href;
      }
      win.document.head.append(link);
      win.document.documentElement.lang = state.lang;
      win.document.title = 'SEALO';
      win.document.body.className = 'pip';
      $('#pipPlaceholder').hidden = false;
      $('#desktopBtn').disabled = $('#pipBtn').disabled = true;
      win.document.body.append($('.pet-column'));
      dom.exitDesktop.textContent = t('float.return');
      dom.exitDesktop.hidden = false;
      win.addEventListener('pagehide', returnFromPip,{once:true});
      win.addEventListener('resize', resizeGL);
      win.addEventListener('keydown',e=>{if(e.key==='Escape') returnFromPip();});
      link.addEventListener('load',resizeGL,{once:true});
      resizeGL();
      startFrames();
    } catch {
      if (pipWindow) returnFromPip();
      showToast(t('float.fail'));
    }
  }
  function setupCompanion() {
    $('#storageNotice').hidden = !memoryOnly;
    $$('.filter-chip').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.filter===filter)));
    $$('.species-total').forEach(el=>el.textContent='/ '+SPECIES.length);
    $('#napBtn').onclick = toggleNap;
    $('#powerBtn').onclick = () => {commit({lowPower:!state.lowPower});updateCompanion();};
    $('#dailyBtn').onclick = continueTask;
    $('#journalBtn').onclick = () => openJournal('notes');
    $('#journalClose').onclick = () => $('#journal').close();
    $('#journalBody').onclick = handleJournal;
    $('#journalBody').onchange = event => {
      if (event.target.matches('[data-side]')) {
        const side = Number(event.target.dataset.side);
        pair[side] = event.target.value;
        renderJournal();
        $$('[data-side]')[side].focus({preventScroll:true});
      } else if (event.target.type==='file') {
        const file=event.target.files?.[0];
        event.target.value='';
        if (event.target.id==='loadSave') restoreSave(file);
        else importCollection(file);
      }
    };
    $('#bookmark').onclick = () => {
      commit({id:libraryCurrentId,bookmark:state.bookmarks.includes(libraryCurrentId)?'remove':'add'});
      syncBookmark();
    };
    $('#confirmReading').onclick = () => {
      const q = today();
      if (q.step!==1 || q.id!==libraryCurrentId) return checkDate();
      commit({day:q.day,step:2});
      updateCompanion();
      meetTarget(today());
    };
    $('#pipBtn').hidden = !window.documentPictureInPicture;
    $('#pipBtn').onclick = openPip;
    $('#bringBack').onclick = returnFromPip;
    setInterval(checkDate,15000);
    updateCompanion();
  }
