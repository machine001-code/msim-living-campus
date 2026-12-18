const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/\bsrc=/i.test(m[1])&&!/data-msim-bootstrap|data-msim-i18n/i.test(m[1])&&m[2].trim());
const els=new Map();function el(id){if(!els.has(id))els.set(id,{id,value:'',innerHTML:'',textContent:'',files:[],style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},click(){},focus(){}});return els.get(id)}
const document={getElementById:el,querySelector(){return el('q')},querySelectorAll(){return []},createElement(){return el('new')},body:el('body')};
const store=new Map(),localStorage={getItem(k){return store.get(k)||null},setItem(k,v){store.set(k,v)},removeItem(k){store.delete(k)}};
const notices=[];const context={document,console,Math,Date,JSON,localStorage,Blob:function(){},URL:{createObjectURL(){return''},revokeObjectURL(){}},FileReader:function(){},confirm(){return true},setTimeout(){},clearTimeout(){},globalThis:null,toast:x=>notices.push(x)};context.globalThis=context;context.window=context;
vm.runInNewContext(`${scripts[0][2]}\nglobalThis.API={startGame,COURSES,CAMPUS_BUILDINGS,CAMPUS_MAP_COORDS,renderCampusMap,openCampusPlace,openCampusBuildingDirectory,visitCampusPlace,getState:()=>S};`,context,{timeout:10000});
vm.runInNewContext(fs.readFileSync(path.join(root,'src/data-institutions.js'),'utf8'),context,{timeout:3000});
vm.runInNewContext("renderAll=()=>{};showTab=()=>{};openCampusPlace=()=>{};",context);
const a=context.API;
el('universitySelect').value='bsim-campus-northbridge-institute-of-technology';el('programSelect').value='MFE';el('durationSelect').value='18';el('backgroundSelect').value='finance';el('playerName').value='Campus Map QA';el('priorGpa').value='3.8';el('goalSelect').value='industry_finance';el('aidRate').value='0.25';a.startGame();
const st=a.getState();
assert.equal(a.CAMPUS_BUILDINGS.length,27);
assert.equal(Object.keys(a.CAMPUS_MAP_COORDS).length,27);
for(const b of a.CAMPUS_BUILDINGS){const p=a.CAMPUS_MAP_COORDS[b.id];assert.ok(p&&p.length===2,`${b.id} has map coordinates`);assert.ok(p[0]>=0&&p[0]<=100&&p[1]>=0&&p[1]<=100,`${b.id} is inside the campus map`)}
const map=a.renderCampusMap();assert.equal((map.match(/class="map-building-pin/g)||[]).length,27);for(const id of ['university-library','career-center','student-union','recreation-center','university-dining-hall','graduate-housing'])assert.ok(map.includes(`openCampusPlace('${id}')`));
context.MSIM_I18N={language:'en',translate:x=>x};a.openCampusBuildingDirectory();assert.match(el('modalBody').innerHTML,/University Library/);assert.match(el('modalBody').innerHTML,/Career Center/);assert.match(el('modalBody').innerHTML,/Campus Services & Student Life/);context.MSIM_I18N={language:'zh',translate:x=>({'Campus Services & Student Life':'校园服务与学生生活'}[x]||x)};a.openCampusBuildingDirectory();assert.match(el('modalBody').innerHTML,/校园服务与学生生活/);
const ap=st.ap,stress=st.stress,energy=st.energy,analytical=st.skills.analytical;
a.visitCampusPlace('university-library');assert.equal(st.ap,ap-1);assert.equal(st.skills.analytical,analytical+2);assert.ok(st.stress<stress);assert.equal(st.campusVisits[`${st.month}:university-library`],true);
const after=st.ap;a.visitCampusPlace('university-library');assert.equal(st.ap,after,'one service visit per location per month');assert.match(el('toast').textContent,/already visited/i);
const network=st.network||0;a.visitCampusPlace('career-center');assert.equal(st.network,network+3);assert.equal(st.careerRecruiting.careerCenterVisits,1);
const cash=st.cash,energy2=st.energy;a.visitCampusPlace('university-dining-hall');assert.equal(st.cash,cash-12);assert.ok(st.energy>energy2);
console.log('Campus map passed: 27 mapped locations, six student-service destinations, bilingual directory, once-per-month AP visits and library/career/dining effects.');
