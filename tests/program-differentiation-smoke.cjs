const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/\bsrc=/i.test(m[1])&&!/data-msim-bootstrap|data-msim-i18n/i.test(m[1])&&m[2].trim());
const els=new Map();function el(id){if(!els.has(id))els.set(id,{id,value:'',innerHTML:'',textContent:'',files:[],style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},click(){},focus(){}});return els.get(id)}
const document={getElementById:el,querySelector(){return el('q')},querySelectorAll(){return []},createElement(){return el('new')},body:el('body')};
const store=new Map(),localStorage={getItem(k){return store.get(k)||null},setItem(k,v){store.set(k,v)},removeItem(k){store.delete(k)}};
const context={document,console,Math,Date,JSON,localStorage,Blob:function(){},URL:{createObjectURL(){return''},revokeObjectURL(){}},FileReader:function(){},confirm(){return true},setTimeout(){},clearTimeout(){},globalThis:null};context.globalThis=context;
vm.runInNewContext(`${scripts[0][2]}\nglobalThis.API={PROGRAMS,COURSES,PROGRAM_ELECTIVE_POOLS,programElectiveIds,courseCategory,courseAllowedForProgram,familyTemplate,setProgram:id=>{S={programId:id,completed:[],enrolled:[]}}};`,context,{timeout:5000});
const a=context.API,course=id=>a.COURSES.find(c=>c.id===id);
for(const [program,ids] of Object.entries(a.PROGRAM_ELECTIVE_POOLS)){
 const prog=a.PROGRAMS.find(p=>p.id===program);assert.ok(prog,`${program} program exists`);
 a.setProgram(program);for(const id of ids){const c=course(id);assert.ok(c,`${id} course exists`);assert.equal(a.courseCategory(c,a.familyTemplate(prog.family)), 'elective',`${program}:${id} remains an ordinary elective`);assert.equal(a.courseAllowedForProgram(c,a.familyTemplate(prog.family)),true,`${program}:${id} should be registrable`);}
}
assert.ok(a.PROGRAM_ELECTIVE_POOLS.MFE.includes('FIN680'));assert.ok(['FIN680','STAT680','CS680','MATH680','OR680','OR710','OR720','MATH670','FIN610','FIN615'].every(id=>a.PROGRAM_ELECTIVE_POOLS.MFE.includes(id)));assert.ok(!a.COURSES.some(c=>/^(?:MFE|QF)\d{3}$/.test(c.id)),'MFE is a degree program, not a course prefix');assert.ok(a.PROGRAM_ELECTIVE_POOLS.MFIN.includes('MFIN580'));
assert.ok(!a.PROGRAM_ELECTIVE_POOLS.MFIN.includes('FIN680'));
assert.ok(a.PROGRAM_ELECTIVE_POOLS.MPP.includes('MPP580'));
assert.ok(a.PROGRAM_ELECTIVE_POOLS.MPA.includes('MPA580'));
assert.ok(a.PROGRAM_ELECTIVE_POOLS.MSAI.includes('MSAI580'));
assert.ok(!a.PROGRAM_ELECTIVE_POOLS.MSDS.includes('MSAI580'));
a.setProgram('MFE');assert.equal(a.courseCategory(course('FIN680'),a.familyTemplate('quantfinance')),'elective');assert.equal(a.courseAllowedForProgram(course('FIN680'),a.familyTemplate('quantfinance')),true);
a.setProgram('MFIN');assert.equal(a.courseCategory(course('FIN680'),a.familyTemplate('finance')),'bridge','a different program may take the course as an unrestricted general elective');assert.equal(a.courseCategory(course('MFIN580'),a.familyTemplate('finance')),'elective');assert.equal(a.courseAllowedForProgram(course('FIN680'),a.familyTemplate('finance')),true,'cross-department electives are not credit-capped');
a.setProgram('MSAI');assert.equal(a.courseCategory(course('MSAI580'),a.familyTemplate('datascience')),'elective');a.setProgram('MSDS');assert.equal(a.courseCategory(course('MSAI580'),a.familyTemplate('datascience')),'bridge','another program’s dedicated specialization course is treated as a general cross-disciplinary elective');
console.log('Program differentiation passed: specialization electives are correctly mapped and remain outside Core.');
