const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
const script=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/\bsrc=/i.test(m[1])&&!/data-msim-bootstrap|data-msim-i18n/i.test(m[1])&&m[2].trim()).map(m=>m[2]).join('\n');
function makeGame(programId,bg,goal='exploration',seed=21){
 const els=new Map();function el(id){if(!els.has(id))els.set(id,{id,value:'',innerHTML:'',textContent:'',files:[],style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},click(){},focus(){}});return els.get(id)}
 const document={getElementById:el,querySelector(){return el('q')},querySelectorAll(){return []},createElement(){return el('new')},body:el('body')};
 const store=new Map(),localStorage={getItem(k){return store.get(k)||null},setItem(k,v){store.set(k,v)},removeItem(k){store.delete(k)}};
 const context={document,console,Math,Date,JSON,localStorage,Blob:function(){},URL:{createObjectURL(){return''},revokeObjectURL(){}},FileReader:function(){},confirm(){return true},setTimeout(){},clearTimeout(){},globalThis:null};context.globalThis=context;
 vm.runInNewContext(`${script}\nglobalThis.API={S:()=>S,startGame,registerCourse,studyCourse,attendCourse,submitCoursework,advanceMonth,openRegistration,registerSelectedCourses,degreeAudit,creditsEarned,gpa,courseCategory,courseAllowedForProgram,renderAcademics,renderPathways,applyOpportunity,prepareOpportunityInterview,CAREER_OPPORTUNITIES,phdFieldById,graduate,renderAcademicCV,renderTranscript};`,context,{timeout:10000});
 vm.runInNewContext(fs.readFileSync(path.join(root,'src/data-institutions.js'),'utf8'),context,{timeout:3000});
 el('universitySelect').value='bsim-campus-northbridge-institute-of-technology';el('programSelect').value=programId;el('durationSelect').value=programId==='MFE'?'18':programId==='MPP'?'24':'18';el('backgroundSelect').value=bg;el('playerName').value='Playtest '+programId;el('priorGpa').value='3.75';el('goalSelect').value=goal;el('aidRate').value='0.25';
 context.API.startGame();context.API.S().seed=seed;
 return {api:context.API,el,context,store};
}
const g=makeGame('MFE','finance');const api=g.api,S=api.S();
assert.equal(S.programId,'MFE');api.openRegistration(false);const reg=g.el('modalBody').innerHTML;
assert.ok(reg.includes('MATH670')&&reg.includes('FIN580'),'MFE should expose finance engineering electives');
for(const id of ['QNT510','MATH510','FIN510','MATH670'])assert.equal(api.registerCourse(id,true),true,`register ${id}`);
assert.equal(S.enrolled.filter(e=>e.status==='in_progress').length,4);assert.equal(S.enrolled.filter(e=>e.termStart===1).reduce((n,e)=>n+3,0),12);
api.attendCourse('MATH670');api.submitCoursework('MATH670');api.studyCourse('MATH670');
assert.equal(S.enrolled.find(e=>e.courseId==='MATH670').attendanceCount,1);assert.equal(S.enrolled.find(e=>e.courseId==='MATH670').courseworkScores.length,1);
for(let m=0;m<5;m++)api.advanceMonth();assert.equal(S.month,6);assert.ok(S.completed.some(x=>x.courseId==='MATH670'));assert.ok(api.gpa()>0);
assert.ok(api.renderTranscript().includes('MATH670'));assert.ok(api.renderAcademicCV().includes('Master of Financial Engineering'));
const mpp=makeGame('MPP','policy');mpp.api.openRegistration(false);assert.ok(mpp.el('modalBody').innerHTML.includes('PPA560'));assert.ok(mpp.el('modalBody').innerHTML.includes('PPA570'));
const ai=makeGame('MSAI','engineering');ai.api.openRegistration(false);assert.ok(ai.el('modalBody').innerHTML.includes('AI510'));assert.ok(ai.el('modalBody').innerHTML.includes('AI520'));
console.log('Full playthrough passed: MFE registration → attendance → coursework → study → term grading → transcript/CV; MPP and AI catalog discovery passed.');
