const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'src', 'app-shell.html'), 'utf8');
const script = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter((m) => !/\bsrc=/i.test(m[1]) && !/data-msim-bootstrap|data-msim-i18n/i.test(m[1]) && m[2].trim()).map((m) => m[2]).join('\n');

const elements = new Map();
function element(id) {
  if (!elements.has(id)) {
    elements.set(id, {
      id, value: '', innerHTML: '', textContent: '', files: [], style: {},
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener() {}, click() {}, focus() {}
    });
  }
  return elements.get(id);
}
const document = {
  getElementById: element,
  querySelector() { return element('query'); },
  querySelectorAll() { return []; },
  createElement() { return element('created'); },
  body: element('body')
};
const storage = new Map();
const localStorage = {
  getItem(key) { return storage.get(key) || null; },
  setItem(key, value) { storage.set(key, value); },
  removeItem(key) { storage.delete(key); }
};
const context = {
  document, console, Math, Date, JSON, localStorage,
  Blob: function Blob() {}, URL: { createObjectURL() { return ''; }, revokeObjectURL() {} },
  FileReader: function FileReader() {}, confirm() { return true; },
  setTimeout() {}, clearTimeout() {}, globalThis: null
};
context.globalThis = context;
vm.runInNewContext(`${script}\nglobalThis.__MSIM_API__ = { getState: () => S, startGame, registerCourse, studyCourse, advanceMonth, searchResearch, applyRA, acceptOffer, predocEligibility, degreeAudit, creditsEarned, gpa, applyIndustry, courseCategory, courseAllowedForProgram };`, context, { timeout: 5000 });

vm.runInNewContext(fs.readFileSync(path.join(root,'src/data-institutions.js'),'utf8'), context, {timeout:3000});
const api = context.__MSIM_API__;
element('universitySelect').value = 'bsim-campus-northbridge-institute-of-technology';
element('programSelect').value = 'MFE';
element('durationSelect').value = '18';
element('backgroundSelect').value = 'finance';
element('playerName').value = 'MFE Pathway Smoke Test';
element('priorGpa').value = '3.65';
element('goalSelect').value = 'finance_predoc';
element('aidRate').value = '0.25';

api.startGame();
const state = api.getState();
state.seed = 8; // deterministic test seed
assert.equal(state.programId, 'MFE');
assert.equal(state.institutionId, 'bsim-campus-northbridge-institute-of-technology');
assert.equal(state.institutionName, 'Northbridge Institute of Technology');
assert.equal(state.livingCost, 1450, 'campus profile should set MSIM living cost');
assert.equal(state.duration, 18);
assert.equal(state.ap, 7, 'base AP should be 7 in a normal teaching month');
assert.equal(api.courseCategory({id:'ART510',family:'arts',category:'creative'}),'elective','creative arts must remain an ordinary elective');
assert.equal(api.courseAllowedForProgram({id:'ART510',family:'arts',category:'creative',credits:3}),true,"creative electives should be available in a Master's program");

for (const courseId of ['QNT510', 'MATH510', 'FIN510', 'COMP510']) api.registerCourse(courseId);
assert.equal(state.enrolled.filter((entry) => entry.status === 'in_progress').length, 4);
for (let round = 0; round < 3; round += 1) {
  for (const courseId of ['QNT510', 'MATH510', 'FIN510', 'COMP510']) api.studyCourse(courseId);
  if (round < 2) api.advanceMonth();
}
for (let month = 0; month < 3; month += 1) api.advanceMonth();
assert.equal(state.month, 6);
assert.equal(api.creditsEarned(), 12, 'MFE core courses should earn credits once completed');
assert.ok(api.degreeAudit().coreComplete, 'MFE core requirements should be complete');
assert.ok(api.gpa() >= 3.2, 'deterministic test GPA should be at least 3.2');

api.searchResearch();
assert.ok(state.discovered.includes('ra_fin_1'), 'MFE should discover a relevant Corporate Finance RA opportunity');
api.applyRA('ra_fin_1');
const raApplication = state.applications.find((application) => application.type === 'RA');
assert.ok(raApplication, 'RA application should be recorded');
assert.equal(raApplication.status, 'Offer', 'deterministic seed should yield an RA offer');
api.acceptOffer(raApplication.id);
assert.ok(state.jobs.some((job) => job.status === 'active' && job.type === 'RA'), 'accepted RA offer should create an appointment');

for (let month = 0; month < 7; month += 1) api.advanceMonth();
assert.equal(state.month, 13);
assert.equal(state.researchMonths, 5, 'five-month RA appointment should create five research months');
const predoc = api.predocEligibility({
  family: ['finance', 'quantfinance', 'financeecon', 'economics'],
  skills: { quantitative: 68, programming: 50 },
  research: 2,
  gpa: 3.2
});
assert.ok(predoc.ok, `MFE → RA → Finance Predoc should become eligible: ${predoc.reason}`);
state.cohort={referrals:[{alumniId:'alum-test',sector:'Finance',used:false}]};
api.applyIndustry('industry-finance-analyst','Finance Analyst');
const referredApplication=state.applications.find(x=>x.type==='Industry');
assert.ok(referredApplication?.referral&&referredApplication.note.includes('Alumni referral +8'),'matching alumni referral should add a limited application bonus');
assert.equal(state.cohort.referrals[0].used,true,'an alumni referral can only be consumed once');
state.cohort.referrals.push({alumniId:'alum-tech',sector:'Technology',used:false});
api.applyIndustry('industry-data-scientist','Data Scientist');
const techReferralApplication=state.applications.filter(x=>x.type==='Industry')[1];
assert.ok(techReferralApplication?.referral,'sector-matched technology alumni referral should support a data role');

const creditsBeforeDuplicate = api.creditsEarned();
state.completed.push({ courseId: 'QNT510', letter: 'A', gpaPoints: 4, earned: true, score: 95, term: 'duplicate test', degreeCategory: 'core' });
assert.equal(api.creditsEarned(), creditsBeforeDuplicate, 'retaking a course must not double-count credits');

const saved = storage.get('msim-prototype-v01');
assert.ok(saved, 'autosave should persist game state');
assert.equal(JSON.parse(saved).programId, 'MFE');
console.log(`Runtime smoke passed: MFE → RA → Finance Predoc eligibility; GPA ${api.gpa().toFixed(2)}, research ${state.researchMonths} months.`);


// Cross-disciplinary smoke test: MEng → Independent Study → Finance RA → Finance Predoc.
const crossElements = new Map();
function crossElement(id) {
  if (!crossElements.has(id)) {
    crossElements.set(id, {
      id, value: '', innerHTML: '', textContent: '', files: [], style: {},
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener() {}, click() {}, focus() {}
    });
  }
  return crossElements.get(id);
}
const crossDocument = {
  getElementById: crossElement,
  querySelector() { return crossElement('query'); },
  querySelectorAll() { return []; },
  createElement() { return crossElement('created'); },
  body: crossElement('body')
};
const crossStorage = new Map();
const crossLocalStorage = {
  getItem(key) { return crossStorage.get(key) || null; },
  setItem(key, value) { crossStorage.set(key, value); },
  removeItem(key) { crossStorage.delete(key); }
};
const crossContext = {
  document: crossDocument, console, Math, Date, JSON, localStorage: crossLocalStorage,
  Blob: function Blob() {}, URL: { createObjectURL() { return ''; }, revokeObjectURL() {} },
  FileReader: function FileReader() {}, confirm() { return true; },
  setTimeout() {}, clearTimeout() {}, globalThis: null
};
crossContext.globalThis = crossContext;
vm.runInNewContext(`${script}\nglobalThis.__CROSS_API__ = { S: () => S, startGame, registerCourse, studyCourse, advanceMonth, readProfessor, startIndependentStudy, workResearch, searchResearch, applyRA, acceptOffer, hasBridgeFor, bridgeEligibleForPosition, predocEligibility, RA_POSITIONS, gpa };`, crossContext, { timeout: 5000 });
vm.runInNewContext(fs.readFileSync(path.join(root,'src/data-institutions.js'),'utf8'), crossContext, {timeout:3000});
const cross = crossContext.__CROSS_API__;
crossElement('programSelect').value = 'MENG';
crossElement('durationSelect').value = '24';
crossElement('backgroundSelect').value = 'engineering';
crossElement('playerName').value = 'MEng Cross-Disciplinary Test';
crossElement('priorGpa').value = '3.70';
crossElement('goalSelect').value = 'finance_predoc';
crossElement('aidRate').value = '0.25';
cross.startGame();
let crossState = cross.S();
crossState.seed = 8;
for (const courseId of ['MATH510', 'ENG520']) cross.registerCourse(courseId);
for (const courseId of ['MATH510', 'ENG520']) {
  cross.studyCourse(courseId);
  cross.studyCourse(courseId);
}
for (let month = 0; month < 5; month += 1) cross.advanceMonth();
assert.ok(crossState.completed.some((entry) => entry.courseId === 'MATH510' && entry.earned));
cross.registerCourse('ENG510');
cross.registerCourse('FIN510'); // approved 3-credit cross-disciplinary bridge course
cross.readProfessor('p_huang');
cross.readProfessor('p_huang');
cross.startIndependentStudy();
for (let i = 0; i < 3; i += 1) cross.workResearch(crossState.projects[0].id);
cross.advanceMonth();
cross.workResearch(crossState.projects[0].id);
for (let i = 0; i < 3; i += 1) cross.studyCourse('FIN510');
for (let i = 0; i < 4; i += 1) cross.advanceMonth();
crossState = cross.S();
assert.ok(cross.hasBridgeFor('finance'), 'MEng should satisfy the finance bridge with finance coursework, quantitative preparation, and research evidence');
const financeRa = cross.RA_POSITIONS.find((position) => position.id === 'ra_fin_1');
assert.ok(cross.bridgeEligibleForPosition(financeRa), 'MEng should qualify for the bridged Finance RA opportunity');
cross.searchResearch();
assert.ok(crossState.discovered.includes('ra_fin_1'), 'Research discovery should surface the cross-disciplinary Finance RA');
cross.applyRA('ra_fin_1');
const crossRaApplication = crossState.applications.find((application) => application.type === 'RA');
assert.ok(crossRaApplication && crossRaApplication.status === 'Offer', 'MEng cross-disciplinary Finance RA application should produce the deterministic test offer');
cross.acceptOffer(crossRaApplication.id);
for (let month = 0; month < 8; month += 1) cross.advanceMonth();
crossState = cross.S();
const crossPredoc = cross.predocEligibility({
  family: ['finance', 'quantfinance', 'financeecon', 'economics'],
  skills: { quantitative: 68, programming: 50 },
  research: 2,
  gpa: 3.0
});
assert.ok(crossPredoc.ok, `MEng → Finance RA → Finance Predoc should become eligible: ${crossPredoc.reason}`);
console.log(`Cross-disciplinary smoke passed: MEng → Independent Study → Finance RA → Finance Predoc eligibility; GPA ${cross.gpa().toFixed(2)}, research ${crossState.researchMonths} months.`);
