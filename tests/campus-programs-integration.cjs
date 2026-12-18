const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src/app-shell.html'),'utf8');
const core=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!(/\bsrc=|data-msim-/.test(m[1]))&&m[2].trim())[0][2];
const els=new Map();function el(id){if(!els.has(id))els.set(id,{id,value:'',innerHTML:'',textContent:'',files:[],style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},removeAttribute(){},setAttribute(){},insertAdjacentHTML(pos,h){this.innerHTML+=h},querySelector(){return null},click(){},focus(){}});return els.get(id);}
const store=new Map(),c={console,Math,Date,JSON,setTimeout(){},clearTimeout(){},document:{getElementById:el,querySelector(){return el('q')},querySelectorAll(){return []},createElement(){return el('new')},body:el('body')},localStorage:{getItem(k){return store.get(k)||null},setItem(k,v){store.set(k,v)},removeItem(k){store.delete(k)}},URL:{createObjectURL(){return ''},revokeObjectURL(){}},Blob:function(){},FileReader:function(){},confirm(){return true}};c.window=c;c.globalThis=c;
vm.createContext(c);vm.runInContext(core+`\nglobalThis.API={startGame,registerCourse,getState:()=>S,renderAcademicCV,prepareOpportunityInterview,CAREER_OPPORTUNITIES,advanceMonth};`,c,{timeout:10000});
for(const f of ['src/data-institutions.js','src/systems/campus-programs.js','src/ui/campus-programs.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{timeout:3000});
for(const [id,val] of Object.entries({universitySelect:'bsim-campus-northbridge-institute-of-technology',programSelect:'MFE',durationSelect:'18',backgroundSelect:'finance',playerName:'Campus QA',priorGpa:'3.8',goalSelect:'exploration',aidRate:'0.25'}))el(id).value=val;
c.MSIM_I18N={language:'en',translate:x=>x};c.API.startGame();const s=c.API.getState(),E=c.MSIM_CAMPUS_PROGRAMS;
const booked=E.book(s,'case-challenge',{month:1,slotId:'a',optionId:'market-entry'}).booking;
assert.ok(booked);assert.doesNotMatch(c.renderAcademicCV(),/Campus Projects/);
E.prepare(s,booked.id);assert.doesNotMatch(c.renderAcademicCV(),/Campus Projects/);
E.complete(s,booked.id);assert.match(c.renderAcademicCV(),/Campus Projects/);assert.match(c.renderAcademicCV(),/Case memo and presentation/);assert.equal(s.outputs.length,0);assert.equal(s.jobs.length,0);
c.MSIM_I18N.language='zh';const chinese=c.MSIM_CAMPUS.renderBoard();assert.match(chinese,/预约与校园项目/);assert.doesNotMatch(chinese,/Reserve|Completed activities|Month 1/);assert.match(c.renderAcademicCV(),/校园项目/);
c.MSIM_I18N.language='en';const english=c.MSIM_CAMPUS.renderBoard();assert.match(english,/Reservations &amp; projects|Reservations & projects/);assert.doesNotMatch(english,/[\u4e00-\u9fff]/);
// Exercise the real recruiting function: no stubbed probability or interview result logic.
const mock=E.book(s,'mock-interview',{month:1,slotId:'b',optionId:'behavioral'}).booking;E.prepare(s,mock.id);E.complete(s,mock.id);const practice=s.campusPrograms.practice[0];assert.ok(practice.bonus>0);
const phd=c.API.CAREER_OPPORTUNITIES.find(x=>x.type==='PhD'),industry=c.API.CAREER_OPPORTUNITIES.find(x=>x.type==='Industry');
s.apSpent=0;s.ap=7;
s.applications.push({id:'phd-test',type:'Opportunity',opportunityId:phd.id,status:'Interview',note:''});
c.API.prepareOpportunityInterview('phd-test');assert.equal(s.applications.find(a=>a.id==='phd-test').campusPracticeBonus,0);assert.equal(practice.usedBy,null);
s.applications.push({id:'industry-test',type:'Opportunity',opportunityId:industry.id,status:'Interview',note:''});
c.API.prepareOpportunityInterview('industry-test');assert.equal(s.applications.find(a=>a.id==='industry-test').campusPracticeBonus,practice.bonus);assert.equal(practice.usedBy,'industry-test');
s.applications.push({id:'industry-again',type:'Opportunity',opportunityId:industry.id,status:'Interview',note:''});c.API.prepareOpportunityInterview('industry-again');assert.equal(s.applications.find(a=>a.id==='industry-again').campusPracticeBonus,0);
// Only finished projects appear on the CV, never a reservation, cancelled project or practice interview.
assert.equal(s.campusPrograms.portfolio.length,1);
const later=E.book(s,'hospitality-practicum',{month:2,slotId:'a',optionId:'guest-experience'}).booking;assert.ok(later);E.cancel(s,later.id);assert.doesNotMatch(c.renderAcademicCV(),/Operations brief and review/);
const saved=JSON.parse(store.get('msim-prototype-v01'));assert.ok(saved.campusPrograms);assert.equal(saved.campusPrograms.portfolio.length,1);
console.log('Campus Programs integration passed: completed-only CV, direct bilingual UI, real industry interview credit, PhD exclusion, single-use cap and saved records.');
