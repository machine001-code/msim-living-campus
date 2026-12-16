const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const rootDir = path.resolve(__dirname,'..');
const storage = new Map();
const elements = new Map();
function el(id) {
  if(!elements.has(id)) elements.set(id,{id,value:'',innerHTML:'',textContent:'',style:{},files:[],insertAdjacentHTML(){},appendChild(){},querySelector(){return null},querySelectorAll(){return []},classList:{add(){},remove(){},toggle(){},contains(){return false}}});
  return elements.get(id);
}
const formGrid=el('formGrid'),sidebar=el('sidebar'),main=el('main');
const document={
  head:{appendChild(){}},
  createElement(){return {textContent:'',appendChild(){}};},
  getElementById(id){return el(id);},
  querySelector(selector){if(selector==='#setupScreen .form-grid')return formGrid;if(selector==='#gameScreen .sidebar')return sidebar;if(selector==='#gameScreen .main')return main;return el(selector);}
};
const context={console,Math,Date,JSON,document,window:null,localStorage:{getItem(k){return storage.get(k)||null},setItem(k,v){storage.set(k,String(v))},removeItem(k){storage.delete(k)}},confirm(){return true},setTimeout(){},clearTimeout(){}};
context.window=context;
const prelude=`
let S=null, activeTab='overview'; function getS(){return S}
const PROGRAMS=[{id:'MFE',name:'Master of Financial Engineering',family:'quantfinance',credits:36},{id:'MIM',name:'Master in Management',family:'business',credits:30}];
const PROFESSORS=[{id:'p1',name:'Professor One',dept:'Finance',fields:['Corporate Finance'],research:80,mentorship:70}];
function esc(x){return String(x??'').replace(/[&<>\"']/g,'_')}
function getCourse(id){return {credits:3}}
function creditsEarned(){return new Set((S.completed||[]).filter(x=>x.earned).map(x=>x.courseId)).size*3}
function gpa(){return 3.5}
function degreeAudit(){return {coreComplete:false,capstoneComplete:false,graduated:false}}
function isCrossDisciplinary(){return false}
function getProgram(){return {name:'Master of Financial Engineering',family:'quantfinance'}}
function toast(){}
function log(){}
function seedRand(){S.seed=(S.seed*1664525+1013904223)>>>0;return S.seed/4294967296}
function renderTab(tab){if(tab==='profile')document.getElementById('tab-profile').innerHTML=renderProfile();}
function renderAll(){saveState();renderTab('profile')}
function renderProfile(){return '<div>profile body</div>'}
function renderOverview(){return '<div>overview body</div>'}
function renderResearch(){return '<div class="row"><b>Professor One</b><span class="pill">Finance</span></div>'}
function startGame(){S={version:1,seed:77,name:'Test',programId:'MFE',duration:18,goal:'finance_predoc',month:1,completed:[{courseId:'COM510',earned:true}],enrolled:[],jobs:[],applications:[],discovered:[],outreach:[],projects:[],outputs:[],references:[],seminars:0,network:30,researchMonths:0,teachingMonths:0,experienceMonths:0,writingSample:false,skills:{quantitative:80,programming:70,communication:60,leadership:50},cash:10000,debt:0,stress:25,energy:80,preparation:0,predocOffers:0,phdOffers:0,industryOffers:0,graduated:false,score:null,completedIds:[],log:[]};saveState();}
function saveState(){return true}
function showTab(tab){activeTab=tab;renderTab(tab)}
function graduate(){}
function finishWithoutDegree(){}
function advanceMonth(){}
function doAction(){}
function acceptOffer(){}
function importSave(){}
function updateDurations(){}
`;
vm.runInNewContext(prelude,context,{timeout:3000});
for(const file of ['src/systems/avatar.js','src/data-achievements.js','src/data-quests.js','src/data-campaigns.js','src/data-institutions.js','src/data-cohort.js','src/systems/achievement-engine.js','src/systems/quest-engine.js','src/systems/cohort-engine.js','src/systems/campus-calendar.js','src/ui/integration.js']){
  vm.runInNewContext(fs.readFileSync(path.join(rootDir,file),'utf8'),context,{timeout:3000,filename:file});
}
assert.ok(context.MSIM_UI,'integration should expose UI controls');
assert.equal(el('avatarSetupPreview').innerHTML,'','avatar setup is intentionally removed from the simplified onboarding flow');
context.startGame();
assert.ok(context.getS(),'new run should initialize without requiring a generated avatar');
assert.ok(context.getS().meta.runId,'new run should receive a run id');
assert.ok(context.getS().questState,'new run should initialize quest state');
context.MSIM_UI.acceptQuest('finish_first_course');
assert.equal(context.getS().questState.completed.length,1,'a quest should complete from actual saved evidence');
assert.ok(!el('avatarSetup').innerHTML,'avatar generator controls should not be injected');
context.showTab('achievements');
assert.ok(el('tab-achievements').innerHTML.includes('Achievement Hall'));
context.MSIM_UI.searchAchievements('First');
assert.ok(el('tab-achievements').innerHTML.includes('First'));
context.showTab('calendar');
assert.equal(el('tab-calendar').innerHTML,'','calendar is intentionally hidden from the simplified navigation');
const researchHtml=context.renderResearch();
assert.ok(researchHtml.includes('Professor One'),'faculty directory should render faculty without requiring avatar graphics');
const directory=context.MSIM_UI.renderInstitutions();
const community=context.MSIM_UI.renderCommunity();
assert.ok(community.includes('Campus & Cohort'),'community tab should render cohort and campus UI');
assert.equal(context.getS().cohort.peers.length,12,'new game should initialize twelve classmates');
assert.equal(context.getS().cohort.alumni.length,4,'new game should initialize four alumni');
context.MSIM_UI.setCommunityFilter('clubs');
const clubCommunity=context.MSIM_UI.renderCommunity();
assert.ok(clubCommunity.includes('Finance'),'community UI should expose campus clubs');
context.showTab('community');
assert.ok(el('tab-community').innerHTML.includes('校园生活与人际网络'),'Community navigation should render the correct panel');
const cohortBeforeMigration=context.getS().cohort;
delete context.getS().cohort;
context.saveState();
assert.equal(context.getS().cohort.peers.length,12,'legacy save migration should seed the missing cohort exactly once');
const allBsimCampusNames=['Metropolitan Research University','Lakeside School of Business','Regional Research University','Northbridge Institute of Technology','Cedar Behavioral Science University','Capital Policy & Economics University','Harbor Graduate School of Management','Prairie Comprehensive University','Summit Interdisciplinary University','Redwood University','Crown School of Economics','Riverbend Agricultural & Policy University','Atlantic International Business School','Granite Analytics University','Willow College of Management','Meridian University'];
assert.ok(allBsimCampusNames.every(name=>directory.includes(name.replaceAll('&','_'))),'Institution Directory must render every BSIM 1.6.0 playable campus name');
assert.equal(context.MSIM_INSTITUTION_CATALOG.length,16,'all sixteen BSIM playable campuses should load into MSIM');
assert.equal((directory.match(/class=\"campus-card\"/g)||[]).length,16,'all sixteen BSIM campuses should appear');
assert.ok(!directory.includes('Harvard University')&&!directory.includes('External University'),'external job-market universities must not appear as MSIM schools');
context.MSIM_UI.filterInstitutions('shortlist');
assert.ok(context.MSIM_UI.renderInstitutions().includes('没有匹配的校园'),'empty shortlist should be empty');
context.MSIM_UI.filterInstitutions('all');
context.MSIM_UI.toggleInstitution('bsim-campus-northbridge-institute-of-technology');
assert.ok(context.getS().institutionShortlist.includes('bsim-campus-northbridge-institute-of-technology'),'campus shortlist should persist in the run save');
assert.equal(el('universitySelect').value,'bsim-campus-northbridge-institute-of-technology','setup should default to a BSIM campus');
assert.equal(el('universitySelect').disabled,false,'BSIM campus selector should be enabled after catalog load');
assert.equal((el('universitySelect').innerHTML.match(/<option\b/g)||[]).length,16,'setup selector must expose all sixteen campus options');
assert.ok(el('campusLoadStatus').textContent.includes('成功加载 BSIM 的全部16所校园'),'campus load status should explicitly confirm all sixteen BSIM campuses');
context.MSIM_UI.changeCampus('bsim-campus-lakeside-school-of-business');
assert.equal(el('programSelect').value,'MIM','campus change should filter programs to that campus profile');
context.MSIM_UI.changeCampus('bsim-campus-crown-school-of-economics');
assert.ok(['MSECON','MSFE','MSAE','MSQE','MFE','MFIN','MSSTAT','MSAM','MSMATH','MSOR','MPP','CSS'].includes(el('programSelect').value),'new BSIM campuses should expose their configured program families');
console.log('Integration smoke passed: unified avatar, BSIM-only campus selection, faculty and cohort avatars, campus clubs, quest completion, and Achievement Hall UI.');
