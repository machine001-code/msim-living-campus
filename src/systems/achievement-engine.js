(function (root) {
  'use strict';
  const KEY = 'msim-account-ledger-v2';
  const LEGACY_KEY = 'msim-account-ledger-v1';
  const catalog = () => root.MSIM_ACHIEVEMENT_CATALOG || [];
  const safeParse = (raw, fallback) => { try { const value = JSON.parse(raw); return value && typeof value === 'object' ? value : fallback; } catch { return fallback; } };
  const unique = values => [...new Set((values || []).filter(Boolean))];
  const runKey = (runId, id) => `${runId || 'unknown'}:${id}`;
  function emptyLedger() {
    return {version:2,unlocked:[],runUnlocks:[],runs:[],quests:[],cosmetics:['frame_none'],points:0,questPoints:0,createdAt:Date.now(),updatedAt:Date.now()};
  }
  function migrateLedger(input) {
    const ledger = {...emptyLedger(),...(input || {})};
    const defs = new Map(catalog().map(item => [item.id,item]));
    ledger.unlocked = Array.isArray(input?.unlocked) ? [...new Map(input.unlocked.filter(x => x && typeof x.id === 'string' && defs.has(x.id)).map(x=>[x.id,x])).values()] : [];
    ledger.runUnlocks = Array.isArray(input?.runUnlocks) ? [...new Map(input.runUnlocks.filter(x => x && typeof x.id === 'string' && defs.has(x.id) && x.runId).map(x=>[x.key||runKey(x.runId,x.id),{...x,key:x.key||runKey(x.runId,x.id)}])).values()] : [];
    if (Number(input?.version) === 1) {
      for (const record of ledger.unlocked) {
        const def = defs.get(record.id);
        if ((def?.scope || record.scope || 'run') === 'run' && record.runId) {
          const key = runKey(record.runId,record.id);
          if (!ledger.runUnlocks.some(x => x.key === key)) ledger.runUnlocks.push({...record,key,scope:'run'});
        }
      }
    }
    ledger.runs = Array.isArray(input?.runs) ? [...new Map(input.runs.filter(x => x && typeof x.runId === 'string').map(x=>[x.runId,x])).values()] : [];
    ledger.quests = Array.isArray(input?.quests) ? [...new Map(input.quests.filter(x => x && typeof x.key === 'string').map(x=>[x.key,x])).values()] : [];
    ledger.cosmetics = unique(['frame_none',...(Array.isArray(input?.cosmetics) ? input.cosmetics : [])]);
    ledger.points = ledger.unlocked.reduce((sum,x) => sum + (Number(x.points) || 0),0);
    ledger.questPoints = ledger.quests.reduce((sum,x) => sum + (Number(x.points) || 0),0);
    ledger.version = 2;
    ledger.updatedAt = Date.now();
    return ledger;
  }
  function getLedger() {
    let raw = null;
    try { raw = root.localStorage?.getItem(KEY); } catch {}
    if (!raw) { try { raw = root.localStorage?.getItem(LEGACY_KEY); } catch {} }
    const parsed = safeParse(raw,emptyLedger());
    const ledger = migrateLedger(parsed);
    if (Number(parsed.version) !== 2) putLedger(ledger);
    return ledger;
  }
  function putLedger(ledger) {
    try {
      ledger.version = 2;
      ledger.updatedAt = Date.now();
      ledger.points = (ledger.unlocked || []).reduce((sum,x) => sum + (Number(x.points) || 0),0);
      ledger.questPoints = (ledger.quests || []).reduce((sum,x) => sum + (Number(x.points) || 0),0);
      root.localStorage?.setItem(KEY,JSON.stringify(ledger));
      return true;
    } catch { return false; }
  }
  function ensureRun(state) {
    if (!state) return null;
    state.meta ||= {};
    state.meta.runId ||= `run-${Date.now().toString(36)}-${Math.floor(Math.random()*0xffffff).toString(36)}`;
    state.meta.achievementIds = unique(state.meta.achievementIds || []);
    state.meta.achievementRunKeys = unique(state.meta.achievementRunKeys || []);
    state.meta.events ||= {};
    state.questState ||= {active:[],completed:[],campaign:null};
    state.avatar ||= root.MSIMAvatar?.generate(state.seed || Date.now());
    return state;
  }
  function metricMet(value,target) {
    if (typeof value === 'boolean') return value && Number(target) > 0;
    const n = Number(value);
    return Number.isFinite(n) && n >= Number(target || 1);
  }
  function unlock(state,ledger,def) {
    const scope = def.scope === 'account' ? 'account' : 'run';
    const id = def.id;
    const key = runKey(state.meta.runId,id);
    if (scope === 'account' && ledger.unlocked.some(x => x.id === id)) return null;
    if (scope === 'run' && ledger.runUnlocks.some(x => x.key === key)) return null;
    const record = {
      id,title:def.title,category:def.category,tier:def.tier,points:Number(def.points)||0,
      scope,runId:state.meta.runId,programId:state.programId,goal:state.goal,
      unlockedAt:Date.now(),reward:def.reward||null
    };
    const firstEver = !ledger.unlocked.some(x => x.id === id);
    if (scope === 'run') ledger.runUnlocks.push({...record,key,pointsAwarded:firstEver?record.points:0});
    if (firstEver) {
      ledger.unlocked.push({...record,pointsAwarded:record.points});
      if (def.reward && !ledger.cosmetics.includes(`frame_${def.reward}`)) ledger.cosmetics.push(`frame_${def.reward}`);
    }
    state.meta.achievementIds = unique([...state.meta.achievementIds,id]);
    state.meta.achievementRunKeys = unique([...state.meta.achievementRunKeys,key]);
    return {...record,firstEver,pointsAwarded:firstEver?record.points:0};
  }
  function evaluate(state,metrics) {
    if (!state) return [];
    ensureRun(state);
    const ledger = getLedger();
    const newly = [];
    for (const def of catalog()) {
      const scope = def.scope === 'account' ? 'account' : 'run';
      const already = scope === 'account'
        ? ledger.unlocked.some(x => x.id === def.id)
        : ledger.runUnlocks.some(x => x.key === runKey(state.meta.runId,def.id));
      if (already) continue;
      if (metricMet(metrics?.[def.metric],def.target)) {
        const record = unlock(state,ledger,def);
        if (record) newly.push(record);
      }
    }
    if (newly.length) putLedger(ledger);
    return newly;
  }
  function archiveRun(state) {
    if (!state) return null;
    ensureRun(state);
    const ledger = getLedger();
    const existing = ledger.runs.find(x => x.runId === state.meta.runId);
    const patch = {
      name:state.name || 'Graduate Student',programId:state.programId,duration:state.duration,goal:state.goal,
      graduated:!!state.graduated,graduationMonth:state.graduationMonth || state.month || null,
      finalScore:state.score?.final ?? null,baseScore:state.score?.base ?? null,
      achievementIds:[...(state.meta.achievementIds||[])],finishedAt:Date.now()
    };
    if (existing) Object.assign(existing,patch);
    else ledger.runs.push({runId:state.meta.runId,...patch,archivedAt:Date.now()});
    putLedger(ledger);
    return existing || ledger.runs[ledger.runs.length-1];
  }
  function recordQuest(state,questRecord) {
    if (!questRecord || !questRecord.id) return false;
    ensureRun(state);
    const ledger = getLedger();
    const key = `${state.meta.runId}:${questRecord.id}`;
    if (ledger.quests.some(x => x.key === key)) return false;
    ledger.quests.push({key,id:questRecord.id,title:questRecord.title||questRecord.id,runId:state.meta.runId,completedAt:Date.now(),month:state.month||null,points:Number(questRecord.points)||0});
    putLedger(ledger);
    return true;
  }
  function progress(state,metrics) {
    const ledger = getLedger();
    const runId = state?.meta?.runId || null;
    return catalog().map(def => {
      const scope = def.scope === 'account' ? 'account' : 'run';
      const raw = metrics?.[def.metric];
      const value = typeof raw === 'boolean' ? (raw?1:0) : Number(raw || 0);
      const target = Number(def.target || 1);
      const everUnlocked = ledger.unlocked.some(x => x.id === def.id);
      const unlocked = scope === 'account' ? everUnlocked : !!runId && ledger.runUnlocks.some(x => x.key === runKey(runId,def.id));
      const runCount = ledger.runUnlocks.filter(x => x.id === def.id).length;
      return {...def,value,unlocked,everUnlocked,runCount,percent:unlocked?100:Math.max(0,Math.min(100,value/target*100))};
    });
  }
  function availableFrames() {
    const ledger = getLedger();
    const allowed = new Set(root.MSIMAvatar?.frames || ['none']);
    return ['none',...ledger.cosmetics.filter(x => x.startsWith('frame_')).map(x => x.slice(6)).filter(x => x !== 'none' && allowed.has(x))];
  }
  function summary(state) {
    const ledger = getLedger();
    const currentRun = state?.meta?.runId;
    return {
      unlocked:ledger.unlocked.length,total:catalog().length,points:ledger.points,
      runUnlocked:currentRun?ledger.runUnlocks.filter(x => x.runId===currentRun).length:0,
      runRecords:ledger.runUnlocks.length,completedRuns:ledger.runs.filter(x=>x.graduated).length,
      runs:ledger.runs.length,quests:ledger.quests.length,questPoints:ledger.questPoints,
      frames:availableFrames()
    };
  }
  function exportLedger() { return JSON.stringify(getLedger(),null,2); }
  function importLedger(incoming) {
    if (typeof incoming === 'string') { try { incoming=JSON.parse(incoming); } catch { return {ok:false,reason:'Invalid JSON'}; } }
    if (!incoming || ![1,2].includes(Number(incoming.version)) || !Array.isArray(incoming.unlocked) || !Array.isArray(incoming.runs) || !Array.isArray(incoming.quests)) return {ok:false,reason:'Unsupported achievement archive'};
    const imported = migrateLedger(incoming), ledger = getLedger();
    const ids = new Set(ledger.unlocked.map(x=>x.id));
    const runKeys = new Set(ledger.runUnlocks.map(x=>x.key));
    const runIds = new Set(ledger.runs.map(x=>x.runId));
    const questKeys = new Set(ledger.quests.map(x=>x.key));
    for (const x of imported.unlocked) if (!ids.has(x.id)) { ledger.unlocked.push(x); ids.add(x.id); }
    for (const x of imported.runUnlocks) if (!runKeys.has(x.key)) { ledger.runUnlocks.push(x); runKeys.add(x.key); }
    for (const x of imported.runs) if (!runIds.has(x.runId)) { ledger.runs.push(x); runIds.add(x.runId); }
    for (const x of imported.quests) if (!questKeys.has(x.key)) { ledger.quests.push(x); questKeys.add(x.key); }
    const allowed = new Set(root.MSIMAvatar?.frames || ['none']);
    ledger.cosmetics = unique([...ledger.cosmetics,...imported.cosmetics,'frame_none']).filter(x=>x==='frame_none'||(x.startsWith('frame_')&&allowed.has(x.slice(6))));
    putLedger(ledger);
    return {ok:true,unlocked:ledger.unlocked.length,runUnlocks:ledger.runUnlocks.length,runs:ledger.runs.length,quests:ledger.quests.length};
  }
  root.MSIMAchievementEngine = Object.freeze({KEY,LEGACY_KEY,catalog,getLedger,putLedger,ensureRun,evaluate,archiveRun,recordQuest,progress,availableFrames,summary,exportLedger,importLedger,metricMet});
})(window);
