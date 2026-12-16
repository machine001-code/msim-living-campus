const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const store=new Map();
const localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
const context={window:null,localStorage,console,Math,Date,JSON};context.window=context;
for(const file of ['src/data-achievements.js','src/systems/achievement-engine.js','src/systems/campus-calendar.js'])
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context,{timeout:3000});
const Awards=context.MSIMAchievementEngine,Calendar=context.MSIMCampusCalendar;

// Achievement scope: per-run records repeat; permanent collection points are awarded only once.
const run1={seed:1,programId:'MFE',duration:18,goal:'finance_predoc',month:1,meta:{runId:'run-one'}};
Awards.ensureRun(run1);
let first=Awards.evaluate(run1,{coursesCompleted:1});
assert.ok(first.some(x=>x.id==='first_course'));
assert.equal(Awards.getLedger().unlocked.filter(x=>x.id==='first_course').length,1);
const firstPoints=Awards.getLedger().points;
const run2={seed:2,programId:'MFE',duration:18,goal:'finance_predoc',month:1,meta:{runId:'run-two'}};
Awards.ensureRun(run2);
first=Awards.evaluate(run2,{coursesCompleted:1});
assert.ok(first.some(x=>x.id==='first_course'),'run-scoped achievement should be earnable again in a new run');
assert.equal(Awards.getLedger().runUnlocks.filter(x=>x.id==='first_course').length,2);
assert.equal(Awards.getLedger().unlocked.filter(x=>x.id==='first_course').length,1,'permanent collection should remain unique');
assert.equal(Awards.getLedger().points,firstPoints,'repeat run unlock must not farm permanent achievement points');
assert.equal(Awards.progress(run2,{coursesCompleted:1}).find(x=>x.id==='first_course').unlocked,true);
assert.equal(Awards.progress(run1,{coursesCompleted:0}).find(x=>x.id==='first_course').unlocked,true,'archived run records remain queryable for their own run');

// Account-wide achievement should unlock only after a completed degree run is archived.
run1.graduated=true;run1.graduationMonth=18;run1.score={final:88,base:82};
Awards.archiveRun(run1);
const accountUnlock=Awards.evaluate(run2,{completedRuns:1,distinctPrograms:2,distinctGoals:2});
assert.ok(accountUnlock.some(x=>x.id==='first_completed_run'));
assert.equal(Awards.evaluate(run2,{completedRuns:1,distinctPrograms:2,distinctGoals:2}).length,0,'account achievements are idempotent');

// Calendar is relative to an academic start date, but renders real month labels.
const state={seed:7,month:1,duration:12,meta:{runId:'calendar-run'},enrolled:[],jobs:[],cohort:{events:[],clubs:[]}};
Calendar.ensure(state);
Calendar.sync(state,[{start:1,end:4,label:'Fall 1'},{start:5,end:8,label:'Spring 1'}],[]);
assert.equal(Calendar.monthLabel(state,1),'August 2027');
assert.ok(Calendar.list(state,1).some(x=>x.id==='term-registration-1'));
assert.ok(Calendar.list(state,3).some(x=>x.id==='term-midterm-1'));
const beforeSync=Calendar.all(state).length;
Calendar.sync(state,[{start:1,end:4,label:'Fall 1'},{start:5,end:8,label:'Spring 1'}],[]);
assert.equal(Calendar.all(state).length,beforeSync,'calendar sync must be idempotent');

// Calendar intentionally remains an in-game planner; no external calendar export.
assert.equal(typeof Calendar.toICalendar,'undefined');

// Personal tasks can be completed early; on-time and active-month statistics are tracked.
const task=Calendar.addPersonal(state,{title:'Submit predoc writing sample',kind:'task',month:2,day:12,category:'research'});
assert.equal(task.ok,true);
assert.equal(Calendar.complete(state,task.event.id).ok,true,'tasks may be completed before their due month');
assert.equal(Calendar.stats(state).tasksCompleted,1);
assert.equal(Calendar.stats(state).onTimeCompletions,1);
assert.ok(Calendar.stats(state).activeMonths>=1);

// A missed task is recorded once; a month with all tasks completed is counted once as perfect.
const missed=Calendar.addPersonal(state,{title:'Missed application follow-up',kind:'task',month:1,day:10});
assert.equal(missed.ok,true);
const perfect=Calendar.addPersonal(state,{title:'Finish course plan',kind:'task',month:3,day:22});
assert.equal(perfect.ok,true);
Calendar.complete(state,perfect.event.id);
Calendar.closeMonth(state,1);
assert.equal(Calendar.stats(state).missedTasks,1);
Calendar.closeMonth(state,3);
Calendar.closeMonth(state,3);
assert.equal(Calendar.stats(state).perfectMonths,1,'perfect month should not double count');

// Calendar mirrors cohort attendance without double-counting on repeated sync.
state.month=4;
state.cohort.events=[{id:'cohort-event-1',title:'Research Showcase',category:'Research',description:'Present work',month:4,status:'attended',rewards:{}}];
Calendar.sync(state,[],[]);
assert.equal(Calendar.stats(state).eventsAttended,1);
Calendar.sync(state,[],[]);
assert.equal(Calendar.stats(state).eventsAttended,1,'syncing attended cohort events must be idempotent');

// New calendar achievements are evidence-based.
const calMetrics={calendarEventsAttended:12,calendarTasksCreated:5,calendarTasksCompleted:5,calendarOnTimeCompletions:5,calendarPersonalEventsCreated:5,calendarSeminarsAttended:5,calendarActiveMonths:6,calendarPerfectMonths:3,calendarCleanGraduate:1};
const calendarUnlocks=Awards.evaluate(run2,calMetrics);
assert.ok(calendarUnlocks.some(x=>x.id==='calendar_campus_regular'));
assert.ok(calendarUnlocks.some(x=>x.id==='calendar_deadline_keeper'));
assert.ok(calendarUnlocks.some(x=>x.id==='calendar_clean_finish'));

// v1 archives migrate to v2 without losing the permanent collection.
const legacy={version:1,unlocked:[{id:'first_course',title:'First Course',points:5,runId:'legacy-run'}],runs:[],quests:[],points:5,questPoints:0};
const imported=Awards.importLedger(legacy);
assert.equal(imported.ok,true);
assert.ok(Awards.getLedger().runUnlocks.some(x=>x.id==='first_course'&&x.runId==='legacy-run'));
console.log('Calendar & achievement smoke passed: per-run/permanent scopes, no point farming, v1 migration, academic dates, personal tasks, missed/perfect months, cohort sync, and calendar achievements.');
