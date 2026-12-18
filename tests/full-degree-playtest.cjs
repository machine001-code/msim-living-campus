const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
const script=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/\bsrc=/i.test(m[1])&&!/data-msim-bootstrap|data-msim-i18n/i.test(m[1])&&m[2].trim()).map(m=>m[2]).join('\n');
function makeGame(programId,bg,duration){
 const els=new Map();function el(id){if(!els.has(id))els.set(id,{id,value:'',innerHTML:'',textContent:'',files:[],style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},click(){},focus(){}});return els.get(id)}
 const selectedInputs=[];const document={getElementById:el,querySelector(){return el('q')},querySelectorAll(sel){return sel==='#courseChoices .course-select:checked'?selectedInputs:[]},createElement(){return el('new')},body:el('body')};
 const store=new Map(),localStorage={getItem(k){return store.get(k)||null},setItem(k,v){store.set(k,v)},removeItem(k){store.delete(k)}};
 const context={document,console,Math,Date,JSON,localStorage,Blob:function(){},URL:{createObjectURL(){return''},revokeObjectURL(){}},FileReader:function(){},confirm(){return true},setTimeout(){},clearTimeout(){},globalThis:null};context.globalThis=context;
 vm.runInNewContext(`${script}\nglobalThis.API={S:()=>S,startGame,registerCourse,studyCourse,advanceMonth,openRegistration,registerSelectedCourses,degreeAudit,creditsEarned,gpa,renderAcademicCV,renderTranscript};`,context,{timeout:10000});
 vm.runInNewContext(fs.readFileSync(path.join(root,'src/data-institutions.js'),'utf8'),context,{timeout:3000});
 const api=context.API;el('universitySelect').value='bsim-campus-northbridge-institute-of-technology';el('programSelect').value=programId;el('durationSelect').value=String(duration);el('backgroundSelect').value=bg;el('playerName').value='Full Degree Playtest';el('priorGpa').value='3.8';el('goalSelect').value='exploration';el('aidRate').value='0.25';api.startGame();api.S().seed=101;
 return {api,S:api.S(),el,select(ids){selectedInputs.splice(0,selectedInputs.length,...ids.map(value=>({value})))}};
}
const g=makeGame('MFE','finance',18),{api,S,el}=g;
function enroll(ids){for(const id of ids)assert.equal(api.registerCourse(id,true),true,`could not register ${id} in month ${S.month}`)}
function finishTerm(ids){const end={1:5,6:10,13:17}[S.month];for(let m=S.month;m<=end;m++){for(const id of ids)api.studyCourse(id);api.advanceMonth()}}
// Capstone cannot be registered before Core completion or the final academic segment.
api.openRegistration(false);assert.equal(api.registerCourse('FIN690',true),undefined);assert.ok(!S.enrolled.some(e=>e.courseId==='FIN690'));
// Term 1: 9 Core credits.
g.select(['QNT510','MATH510','COMP510']);api.registerSelectedCourses();assert.equal(S.enrolled.filter(e=>e.status==='in_progress').length,3,'batch registration should add all selected courses together');finishTerm(['QNT510','MATH510','COMP510']);
assert.equal(S.month,6);assert.equal(api.degreeAudit().coreCredits,9);assert.equal(api.degreeAudit().requiredElectiveCredits,18);assert.equal(api.registerCourse('FIN690',true),undefined,'capstone remains blocked before the final six-month segment');assert.ok(!S.enrolled.some(e=>e.courseId==='FIN690'));
// Term 2: complete the quantitative finance foundations, then add electives.
enroll(['FIN530','MATH520','FIN610','FIN615','FIN580']);finishTerm(['FIN530','MATH520','FIN610','FIN615','FIN580']);
assert.equal(S.month,11);api.advanceMonth();api.advanceMonth();assert.equal(S.month,13);assert.equal(api.creditsEarned(),24);
assert.equal(api.degreeAudit().coreCredits,15);assert.equal(api.degreeAudit().requiredElectiveCredits,15,'extra Core credits must offset elective credits, not make the degree exceed total credits');
// Term 3: advanced derivatives elective, applied finance capstone and one final elective.
enroll(['FIN690','FIN680','FIN586']);finishTerm(['FIN690','FIN680','FIN586']);
assert.equal(S.month,18);assert.equal(api.creditsEarned(),36);
const audit=api.degreeAudit();assert.equal(audit.graduated,true);assert.equal(audit.electiveCredits,15);assert.equal(audit.capstoneComplete,true);assert.ok(api.gpa()>=3.0);
api.advanceMonth();assert.equal(S.graduated,true);
assert.ok(api.renderTranscript().includes('FIN690'));assert.ok(api.renderAcademicCV().includes('Master of Financial Engineering'));
// Check discipline-specific elective availability in other programmes.
const mpp=makeGame('MPP','policy',24);mpp.api.openRegistration(false);assert.ok(mpp.el('modalBody').innerHTML.includes('PPA560'));assert.ok(mpp.el('modalBody').innerHTML.includes('PPA570'));
const ai=makeGame('MSAI','engineering',18);ai.api.openRegistration(false);assert.ok(ai.el('modalBody').innerHTML.includes('AI510'));assert.ok(ai.el('modalBody').innerHTML.includes('AI520'));
// A second full run validates the 24-month MPP sequence and its own policy curriculum.
const policy=makeGame('MPP','policy',24),pa=policy.api,PS=policy.S;
function policyEnroll(ids){for(const id of ids)assert.equal(pa.registerCourse(id,true),true,`MPP could not register ${id} in month ${PS.month}`)}
function policyTerm(ids,end){for(let m=PS.month;m<=end;m++){for(const id of ids)pa.studyCourse(id);pa.advanceMonth()}}
policyEnroll(['PPA510','QNT510','COM510']);policyTerm(['PPA510','QNT510','COM510'],5);
assert.equal(pa.degreeAudit().coreCredits,9);
policyEnroll(['PPA560','PPA570','URP510']);policyTerm(['PPA560','PPA570','URP510'],10);
pa.advanceMonth();pa.advanceMonth();
policyEnroll(['ECON510','PPA540','PPA580','INT550','EDU510']);policyTerm(['ECON510','PPA540','PPA580','INT550','EDU510'],17);
policyEnroll(['PPA550','PPA590']);policyTerm(['PPA550','PPA590'],22);
assert.equal(PS.month,23);assert.equal(pa.creditsEarned(),42);assert.equal(pa.degreeAudit().graduated,true);
pa.advanceMonth();assert.equal(PS.month,24);pa.advanceMonth();assert.equal(PS.graduated,true);

console.log('Full gameplay passed: MFE 18-month graduation and MPP 24-month graduation; MFE, MFin, MSAI and MPP specialization electives registered, graded and counted as ordinary elective credits.');
