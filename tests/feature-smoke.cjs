const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const rootDir = path.resolve(__dirname, '..');
const storage = new Map();
const localStorage = {
  getItem(key) { return storage.has(key) ? storage.get(key) : null; },
  setItem(key, value) { storage.set(key, String(value)); },
  removeItem(key) { storage.delete(key); }
};
const context = {console, Math, Date, JSON, localStorage, window:null};
context.window = context;
const files = [
  'src/systems/avatar.js',
  'src/data-achievements.js',
  'src/data-quests.js',
  'src/data-campaigns.js',
  'src/data-cohort.js',
  'src/systems/achievement-engine.js',
  'src/systems/quest-engine.js',
  'src/systems/cohort-engine.js','src/systems/campus-calendar.js'
];
for (const file of files) vm.runInNewContext(fs.readFileSync(path.join(rootDir,file),'utf8'),context,{timeout:3000});

const avatar = context.MSIMAvatar;
const a = avatar.generate(123456);
const b = avatar.generate(123456);
assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)),'same avatar seed must reproduce the same traits');
assert.notEqual(avatar.generate(123457).hairStyle,a.hairStyle,'different seeds should normally vary traits');
assert.equal(a.version,2,'new portraits use the unified version-2 style');
assert.match(avatar.svg(a,{size:96,id:'test'}),/<svg[\s\S]*<\/svg>/);
assert.ok(!avatar.svg(a).includes('<linearGradient'),'portrait style must use flat fills, not gradients');
assert.ok(!avatar.svg(a).includes('http://example'),'avatar is fully local SVG, not a remote image');
const legacy=avatar.ensure({version:1,seed:123456,frame:'scholar'});
assert.equal(legacy.version,2,'legacy saves should migrate to the unified portrait style');
assert.equal(legacy.frame,'scholar','legacy cosmetic frame should be preserved');
const rerolled = avatar.reroll(a,'hair');
assert.equal(rerolled.skin,a.skin,'hair reroll must preserve face/skin');
assert.equal(rerolled.outfit,a.outfit,'hair reroll must preserve outfit');
assert.ok(avatar.frames.includes('scholar'));
const avatarSamples=new Set(Array.from({length:250},(_,i)=>JSON.stringify(avatar.generate(1000+i))));
assert.equal(avatarSamples.size,250,'a broad sample of seeds should produce distinct avatar profiles');

const awards = context.MSIMAchievementEngine;
const quests = context.MSIMQuestEngine;
assert.equal(awards.catalog().length,92);
assert.equal(quests.catalog().length,42);
assert.equal(quests.campaigns().length,7);
const cohort=context.MSIMCohort;
const state = {seed:88,name:'Test Student',programId:'MFE',duration:18,goal:'finance_predoc',month:1,institutionId:'northbridge',campusProfile:{programFamilies:['quantfinance','finance','engineering','statistics'],researchAccess:95},skills:{quantitative:80,programming:70,communication:60,leadership:50,teamwork:45,analytical:60,research:55},network:25,stress:25,energy:80,preparation:0,enrolled:[{courseId:'FIN510',status:'in_progress',mastery:40,progress:10}],outputs:[],meta:{runId:'test-run'},avatar:a};
cohort.ensure(state,[{id:'MFE',name:'MFE',family:'quantfinance'},{id:'MENG',name:'MEng',family:'engineering'}]);
const cohortMetrics=cohort.metrics(state);
const twin={seed:88,programId:'MFE',duration:18,goal:'finance_predoc',month:1,institutionId:'northbridge',campusProfile:{programFamilies:['quantfinance','finance','engineering','statistics']}};
cohort.ensure(twin,[{id:'MFE',name:'MFE',family:'quantfinance'},{id:'MENG',name:'MEng',family:'engineering'}]);
assert.deepEqual(state.cohort.peers.map(p=>p.name),twin.cohort.peers.map(p=>p.name),'same run seed, campus and program should reproduce the same cohort');
assert.equal(state.cohort.peers.length,12,'each run should seed twelve classmates');
assert.equal(state.cohort.alumni.length,4,'each run should seed four alumni');
assert.ok(state.cohort.peers.every(p=>p.avatar&&p.relationship),'each peer should have a stable avatar and relationship record');
assert.deepEqual(JSON.parse(JSON.stringify(cohort.metrics(state))),JSON.parse(JSON.stringify(cohort.metrics(state))),'cohort metrics should be stable');
const peer=state.cohort.peers[0];
assert.equal(cohort.interact(state,peer.id,'coffee').ok,true,'coffee chat should build peer familiarity');
assert.equal(cohort.interact(state,peer.id,'study','FIN510').ok,true,'study group should improve course mastery');
assert.ok(state.enrolled[0].mastery>40,'study group should affect course learning');
assert.equal(cohort.joinClub(state,'club-research').ok,true,'eligible student should join the research forum');
assert.equal(cohort.attendClub(state,'club-research').ok,true,'club members should attend an event');
assert.equal(cohort.promoteClub(state,'club-research').ok,false,'club leadership requires sustained contribution');
state.month++;assert.equal(cohort.attendClub(state,'club-research').ok,true);
state.month++;assert.equal(cohort.attendClub(state,'club-research').ok,true);
assert.equal(cohort.promoteClub(state,'club-research').ok,true,'three months of club participation should unlock officer progression');
const alum=state.cohort.alumni[0];
cohort.interact(state,alum.id,'coffee');
cohort.interact(state,alum.id,'coffee');
assert.equal(cohort.metrics(state).alumniContacts,1,'alumni contacts count distinct people, not repeated chats');
assert.equal(cohort.metrics(state).peerFriends,0,'alumni relationships should not count as classmate friendships');
assert.equal(cohort.askReferral(state,alum.id).ok,true,'alumni referral should unlock after relationship building');
assert.equal(cohort.askReferral(state,alum.id).ok,false,'an alumnus should not issue duplicate referrals');
assert.equal(cohort.attendEvent(state,state.cohort.events[0].id).ok,true,'campus events should be actionable');
assert.ok(cohort.metrics(state).campusEvents>=1);
const secondAlum=state.cohort.alumni.find(x=>x.id!==alum.id);
cohort.interact(state,secondAlum.id,'coffee');
assert.equal(cohort.metrics(state).alumniContacts,2,'a second distinct alumnus should increase the alumni contact metric');
const feedBefore=state.cohort.feed.length;
state.month++;cohort.advanceMonth(state,()=>0.001);
assert.ok(state.cohort.feed.length>feedBefore,'monthly advance should update the campus feed');
assert.ok(state.cohort.peers.some(p=>p.status!=='student'),'classmates should have autonomous monthly milestones');
const campusAwards=awards.evaluate(state,{friends:1,peerFriends:1,peerContacts:5,studyGroups:5,clubsJoined:1,clubLeadership:1,alumniContacts:2,uniqueConnections:10,collaborationOutputs:1});
assert.ok(campusAwards.some(x=>x.id==='first_friend')&&campusAwards.some(x=>x.id==='club_officer'),'campus achievements should unlock from evidence');
const campusQuestState={seed:89,month:1,meta:{runId:'campus-quest-test'}};
assert.equal(quests.accept(campusQuestState,'meet_first_peer').ok,true);
assert.equal(quests.accept(campusQuestState,'join_first_club').ok,true);
assert.equal(quests.accept(campusQuestState,'campus_regular').ok,true);
assert.equal(quests.accept(campusQuestState,'study_group_three').ok,false,'three simultaneous quests remain the cap');
awards.ensureRun(state);
let newly = awards.evaluate(state,{coursesCompleted:1,gpa100:385});
assert.ok(newly.some(x=>x.id==='first_course'));
assert.ok(newly.some(x=>x.id==='gpa_380'));
assert.equal(awards.evaluate(state,{coursesCompleted:1,gpa100:385}).length,0,'achievement unlocks must be idempotent');
assert.ok(awards.getLedger().points>=25);
const special=awards.evaluate(state,{mfeFinancePredoc:1});
assert.ok(special.some(x=>x.id==='quant_to_academia'),'hidden MFE-to-Finance-Predoc achievement should unlock from evidence');
assert.ok(awards.availableFrames().includes('platinum'),'achievement rewards should unlock cosmetic frames');

assert.equal(quests.accept(state,'finish_first_course').ok,true);
assert.equal(quests.accept(state,'reach_twelve_credits').ok,true);
assert.equal(quests.accept(state,'resolve_bridge').ok,true);
assert.equal(quests.accept(state,'balanced_month').ok,false,'at most three simultaneous quests');
const finished = quests.evaluate(state,{coursesCompleted:1,creditsEarned:0,bridgeCredits:0});
assert.equal(finished.length,1);
assert.equal(finished[0].id,'finish_first_course');
assert.equal(awards.getLedger().quests.length,1,'quest completion must persist in the account ledger');

assert.equal(quests.startCampaign(state,'quant_to_academia').ok,true);
quests.evaluate(state,{quantFoundation:1});
assert.equal(quests.campaignProgress(state,{quantFoundation:1}).stageIndex,1);
quests.evaluate(state,{outputs:1});
assert.equal(quests.campaignProgress(state,{outputs:1}).stageIndex,2);
quests.evaluate(state,{financePredocOffer:1});
assert.equal(quests.campaignProgress(state,{financePredocOffer:1}).stageIndex,3);
quests.evaluate(state,{financePhdApplication:1});
assert.equal(quests.campaignProgress(state,{financePhdApplication:1}).completed,true,'campaign should support MFE → research → Predoc → PhD application');
assert.equal(quests.abandonCampaign(state),false,'completed campaign cannot be abandoned');

state.graduated=true;state.graduationMonth=18;state.score={final:86.2,base:81};
const run1=awards.archiveRun(state);
const run2=awards.archiveRun(state);
assert.equal(run1.runId,run2.runId);
assert.equal(awards.getLedger().runs.length,1,'run archive must be idempotent');
assert.ok(awards.availableFrames().length>=1);
const archiveJson=awards.exportLedger();
const imported=awards.importLedger(archiveJson);
assert.equal(imported.ok,true,'account-wide archive should export and import');
assert.equal(awards.getLedger().runs.length,1,'importing the same archive must not duplicate runs');
assert.equal(awards.getLedger().unlocked.length,new Set(awards.getLedger().unlocked.map(x=>x.id)).size,'achievement ledger must not contain duplicate IDs');
console.log('Feature smoke passed: deterministic avatars, 92 persistent achievements, 42 evidence-based quests, 7 campaigns, cohort relationships, clubs, events, alumni referrals, and cross-run ledger.');
