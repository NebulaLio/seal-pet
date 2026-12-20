  const STORAGE_KEY = 'sealo.pet.v1';
  const DEFAULT_STATE = {
    speciesId:'harbor-seal', sound:true, follow:true, expression:'happy', lang:detectLang(),
    collected:['harbor-seal'], libraryRead:[], libraryLast:null, bookmarks:[],
    stats:{ mood:82, full:64, energy:88 }, lastTick:0, lowPower:false,
    notes:{}, observation:{date:'', step:0},
    echo:{ wins:{}, songs:{}, invited:'', aurora:true, skyChosen:false }
  };
  const clone = value => JSON.parse(JSON.stringify(value));
  const structuredCloneSafe = clone;
  const validDateKey = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const validSong = value => typeof value === 'string' && /^[012]{4}$/.test(value);
  const uniqueIds = list => [...new Set(list.filter(id => SPECIES_BY_ID.has(id)))];
  const expressionKeys = ['neutral','happy','sleepy','surprised','wink','grumpy','blush'];
  const statKeys = Object.keys(DEFAULT_STATE.stats);
  function normalizeState(input) {
    const next = clone(DEFAULT_STATE);
    if (!input || typeof input !== 'object') return next;
    if (SPECIES_BY_ID.has(input.speciesId)) next.speciesId = input.speciesId;
    for (const key of ['sound','follow','lowPower']) {
      if (typeof input[key] === 'boolean') next[key] = input[key];
    }
    if (LOCALE_ORDER.includes(input.lang)) next.lang = input.lang;
    if (expressionKeys.includes(input.expression)) next.expression = input.expression;
    for (const key of ['collected','libraryRead','bookmarks']) {
      if (Array.isArray(input[key])) next[key] = uniqueIds(input[key]);
    }
    if (!next.collected.includes(next.speciesId)) next.collected.push(next.speciesId);
    if (SPECIES_BY_ID.has(input.libraryLast)) next.libraryLast = input.libraryLast;
    for (const key of statKeys) {
      const n = input.stats?.[key];
      if (Number.isFinite(n)) next.stats[key] = clamp(n,0,100);
    }
    if (Number.isFinite(input.lastTick)) next.lastTick = input.lastTick;
    for (const [day,id] of Object.entries(input.notes || {})) {
      if (validDateKey(day) && SPECIES_BY_ID.has(id)) next.notes[day] = id;
    }
    const quest = input.observation;
    const echo = input.echo;
    if (echo) {
      for (const {id} of SPECIES) {
        if (validDateKey(echo.wins?.[id])) next.echo.wins[id] = echo.wins[id];
        if (validSong(echo.songs?.[id])) next.echo.songs[id] = echo.songs[id];
      }
      if (validDateKey(echo.invited)) next.echo.invited = echo.invited;
      // Before the sky switch was free, false with no wins meant "locked".
      // Keep explicit daylight choices, including those from the previous release.
      const legacyChoice = echo.skyChosen === undefined && Object.keys(next.echo.wins).length > 0;
      if (typeof echo.aurora === 'boolean' && (echo.skyChosen === true || legacyChoice)) {
        next.echo.aurora = echo.aurora;
        next.echo.skyChosen = true;
      }
    }
    if (quest && typeof quest.date === 'string' && validDateKey(quest.date) && [1,2].includes(quest.step)) {
      next.observation = {date:quest.date,step:quest.step};
    }
    return next;
  }

  // An action only affects the field the player changed. Apply it to the most
  // recent snapshot inside the write lock, never to a stale tab's full state.
  function applyChange(next, action) {
    if (action.restore) {
      // Take settings and vitals from the chosen save, merge the newest local
      // collection under the same write lock, and never replay a reward.
      const restored = normalizeState(action.restore);
      applyChange(restored,{merge:next});
      return Object.assign(next,restored);
    }
    const {id,day} = action;
    if (action.select && SPECIES_BY_ID.has(action.select)) {
      next.speciesId = action.select;
      if (!next.collected.includes(next.speciesId)) next.collected.push(next.speciesId);
    }
    if (action.read && SPECIES_BY_ID.has(action.read)) {
      next.libraryLast = action.read;
      if (!next.libraryRead.includes(action.read)) next.libraryRead.push(action.read);
    }
    if (action.bookmark && SPECIES_BY_ID.has(id)) {
      next.bookmarks = next.bookmarks.filter(v => v !== id);
      if (action.bookmark === 'add') next.bookmarks.push(id);
    }
    for (const key of ['lang','expression','sound','follow','lowPower']) {
      if (key in action) next[key] = action[key];
    }
    if (action.changes) {
      for (const key of statKeys) {
        next.stats[key] = clamp(next.stats[key] + (action.changes[key] || 0),0,100);
      }
    }
    if (action.tick && (action.tick < next.lastTick || action.tick - next.lastTick >= 44000)) {
      next.lastTick = action.tick;
      next.stats.mood = Math.max(20,next.stats.mood - 1);
      next.stats.full = Math.max(15,next.stats.full - 1);
      next.stats.energy = Math.max(15,next.stats.energy - 0.5);
    }
    if (day && action.step) {
      const previous = next.observation.date === day ? next.observation.step : 0;
      next.observation = {date:day,step:Math.max(previous,action.step)};
    }
    if (day && action.record && !next.notes[day] && SPECIES_BY_ID.has(id)) next.notes[day] = id;
    const echo = next.echo;
    // Keep legacy exported memories readable without granting gameplay rewards.
    if (action.merge) {
      const incoming = normalizeState(action.merge);
      for (const k of ['bookmarks','libraryRead','collected']) next[k] = uniqueIds(next[k].concat(incoming[k]));
      next.notes = {...incoming.notes,...next.notes};
      for (const [seal,date] of Object.entries(incoming.echo.wins)) {
        if (!echo.wins[seal] || echo.wins[seal] < date) echo.wins[seal] = date;
      }
      echo.songs = {...incoming.echo.songs,...echo.songs};
    }
    return next;
  }

  let memoryOnly = false;
  const pendingWrites = new Set();
  function loadState() {
    let raw;
    try { raw = localStorage.getItem(STORAGE_KEY); }
    catch { memoryOnly = true; }
    try { return normalizeState(JSON.parse(raw || 'null')); }
    catch {
      // Keep a damaged original intact until the player can recover it.
      memoryOnly = true;
      return clone(DEFAULT_STATE);
    }
  }
  const state = loadState();
  function refreshFromStorage() {
    if (memoryOnly || pendingWrites.size) return;
    const fresh = loadState();
    if (memoryOnly || JSON.stringify(fresh) === JSON.stringify(state)) return;
    const previous = {...state};
    Object.assign(state, fresh);
    syncFromOtherTab(previous);
  }
  function commit(action) {
    const alreadyComplete = state.collected.length === SPECIES.length;
    applyChange(state,action);
    if (memoryOnly) {
      if (action.select && !alreadyComplete && state.collected.length === SPECIES.length) showToast(t('toast.all20'),4200);
      return;
    }
    pendingWrites.add(persist);
    function persist() {
      if (!pendingWrites.has(persist)) return;
      try {
        if (memoryOnly) return;
        const fresh = loadState();
        if (memoryOnly) return;
        const complete = fresh.collected.length === SPECIES.length;
        applyChange(fresh,action);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        if (action.select && !complete && fresh.collected.length === SPECIES.length) {
          showToast(t('toast.all20'),4200);
        }
      } catch {
        memoryOnly = true;
      } finally {
        pendingWrites.delete(persist);
        if (memoryOnly) $('#storageNotice').hidden = false;
        else if (!pendingWrites.size) refreshFromStorage();
      }
    }
    if (navigator.locks?.request) {
      navigator.locks.request(STORAGE_KEY, persist).catch(() => {
        persist();
      });
    } else {
      persist();
    }
  }
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY && event.newValue) refreshFromStorage();
  });
  window.addEventListener('pageshow', refreshFromStorage);


  // The browser may cancel a lock request if the page closes immediately
  // after an action. Flush only actions which have not yet been committed.
  window.addEventListener('pagehide', () => {
    for (const persist of pendingWrites) persist();
  });
