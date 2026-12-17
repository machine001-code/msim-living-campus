const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
const script=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/\bsrc=/i.test(m[1])&&!/data-msim-bootstrap|data-msim-i18n/i.test(m[1])&&m[2].trim()).map(m=>m[2]).join('\n');
const els=new Map();function el(id){if(!els.has(id))els.set(id,{id,value:'',innerHTML:'',textContent:'',files:[],style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},click(){},focus(){}});return els.get(id)}
const document={getElementById:el,querySelector(){return el('q')},querySelectorAll(){return []},createElement(){return el('new')},body:el('body')};
const store=new Map(),localStorage={getItem(k){return store.get(k)||null},setItem(k,v){store.set(k,v)},removeItem(k){store.delete(k)}};
const context={document,console,Math,Date,JSON,localStorage,Blob:function(){},URL:{createObjectURL(){return''},revokeObjectURL(){}},FileReader:function(){},confirm(){return true},setTimeout(){},clearTimeout(){},globalThis:null};context.globalThis=context;
vm.runInNewContext(`${script}\nglobalThis.API={PROGRAMS,COURSES,PROGRAM_CORE_PLANS,PROGRAM_ELECTIVE_POOLS,programTemplate,courseCategory,courseAllowedForProgram,recommendedCoreSequence,courseInstructor,setProgram:id=>{S={programId:id,completed:[],enrolled:[]}}};`,context,{timeout:5000});
const a=context.API,courses=new Map(a.COURSES.map(c=>[c.id,c]));
assert.equal(Object.keys(a.PROGRAM_CORE_PLANS).length,39);
assert.equal(new Set(Object.values(a.PROGRAM_CORE_PLANS).map(x=>x.capstone)).size,39,"every Master's program must have its own capstone");
assert.equal(new Set(Object.values(a.PROGRAM_CORE_PLANS).map(x=>x.core.join(','))).size,39,"every Master's program should have its own distinct Core pool");
for(const p of a.PROGRAMS){
 a.setProgram(p.id);const plan=a.PROGRAM_CORE_PLANS[p.id],tpl=a.programTemplate(p);
 assert.ok(plan,`${p.id} has an individual Core plan`);
 assert.ok(plan.focus&&plan.focus.length>40,`${p.id} has a curriculum focus statement`);
 assert.ok(plan.core.length>=Math.ceil(plan.credits/3),`${p.id} has enough Core options to meet its credit threshold`);
 assert.ok(plan.credits===9||plan.credits===12,`${p.id} has a defined Core credit requirement`);
 assert.ok(courses.has(plan.capstone),`${p.id} capstone exists`);
 assert.equal(courses.get(plan.capstone).credits,6,`${p.id} capstone is six credits`);assert.equal(courses.get(plan.capstone).capstone,true,`${p.id} capstone has explicit capstone metadata`);
 assert.equal(a.courseCategory(courses.get(plan.capstone),tpl),'capstone',`${p.id} designated capstone is classified correctly`);
 const sequence=a.recommendedCoreSequence(p).flatMap(stage=>stage.ids);assert.equal(sequence.length,new Set(plan.core).size,`${p.id} sequence should include each Core option once`);for(const id of plan.core){assert.ok(courses.has(id),`${p.id} Core course ${id} exists`);assert.equal(a.courseCategory(courses.get(id),tpl),'core',`${p.id}:${id} is Core`);assert.equal(a.courseAllowedForProgram(courses.get(id),tpl),true,`${p.id}:${id} can be registered`);for(const dep of courses.get(id).prereq||[]){assert.ok(plan.core.includes(dep),`${p.id}:${id} prerequisite ${dep} is included in its selectable Core pool`);assert.ok(sequence.indexOf(dep)<sequence.indexOf(id),`${p.id}:${dep} should appear before ${id} in the recommended sequence`)}}
 for(const other of Object.keys(a.PROGRAM_CORE_PLANS)){if(other!==p.id&&a.PROGRAM_CORE_PLANS[other].capstone!==plan.capstone){const c=courses.get(a.PROGRAM_CORE_PLANS[other].capstone);assert.equal(a.courseAllowedForProgram(c,tpl),false,`${p.id} cannot register ${other}'s capstone as an elective`);}}
 for(const id of a.PROGRAM_ELECTIVE_POOLS[p.id]||[]){assert.ok(!plan.core.includes(id),`${p.id}:${id} specialization elective must not be Core`);assert.equal(a.courseCategory(courses.get(id),tpl),'elective',`${p.id}:${id} remains an ordinary elective`)}
}
assert.notDeepEqual(a.PROGRAM_CORE_PLANS.MFE.core,a.PROGRAM_CORE_PLANS.MFIN.core);
assert.notDeepEqual(a.PROGRAM_CORE_PLANS.MSAI.core,a.PROGRAM_CORE_PLANS.MSDS.core);
assert.notDeepEqual(a.PROGRAM_CORE_PLANS.MPP.core,a.PROGRAM_CORE_PLANS.MPA.core);
a.setProgram('MFE');assert.equal(a.courseInstructor(courses.get('MFE590')).id,'p_huang');
a.setProgram('MFIN');assert.equal(a.courseInstructor(courses.get('MFIN590')).id,'p_shah');
a.setProgram('MSAI');assert.equal(a.courseInstructor(courses.get('AI590')).id,'p_patel');
a.setProgram('MPP');assert.equal(a.courseInstructor(courses.get('PPA590')).id,'p_martinez');
console.log('Program-specific Core plans passed: 39 distinct degree plans, selectable Core pools, unique capstone mapping, and non-Core specialization electives.');
