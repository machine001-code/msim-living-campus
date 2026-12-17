const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'src', 'app-shell.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter((m) => !/\bsrc=/i.test(m[1]) && !/data-msim-bootstrap|data-msim-i18n/i.test(m[1]) && m[2].trim()).map((m) => m[2]);
assert.equal(scripts.length, 1, 'Expected exactly one inline core application script in the source shell');
const script = scripts.join('\n');
new Function(script);
const i18n = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].find((m) => /data-msim-i18n/i.test(m[1]));
assert.ok(i18n, 'Bilingual language module must exist');
new Function(i18n[2]);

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
const context = {
  document, console, Math, Date, JSON,
  localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
  Blob: function Blob() {}, URL: { createObjectURL() { return ''; }, revokeObjectURL() {} },
  FileReader: function FileReader() {}, confirm() { return true; },
  setTimeout() {}, clearTimeout() {}, globalThis: null
};
context.globalThis = context;
vm.runInNewContext(`${script}\nglobalThis.__MSIM_TEST__ = { PROGRAMS, COURSES, PROFESSORS, RA_POSITIONS, TA_POSITIONS, GOALS, BACKGROUNDS, familyTemplate, termPlan, courseAvailable, getCourse, raCourseRequirementsMet };`, context, { timeout: 5000 });
const data = context.__MSIM_TEST__;

const institutionRegistry = JSON.parse(fs.readFileSync(path.join(root, 'data', 'institutions.json'), 'utf8'));
const institutionNames = JSON.parse(fs.readFileSync(path.join(root, 'data', 'institutions.json'), 'utf8')).institutions;
assert.equal(institutionRegistry.institutions.length, 16, 'MSIM must include all sixteen selectable BSIM legacy campuses');
assert.equal(institutionRegistry.count, 16, 'Institution registry count must match its records');
assert.equal(new Set(institutionNames.map(x=>x.id)).size,16,'Institution IDs must be unique');
assert.equal(new Set(institutionRegistry.institutions.map((x) => x.name)).size, 16, 'Institution names must be unique');
assert.ok(institutionRegistry.institutions.every((x) => x.kind === 'legacy_playable_campus' && x.selectableForEnrollment === true));
assert.ok(institutionRegistry.institutions.every((x) => x.msimProfile && x.msimProfile.programFamilies.length && x.msimProfile.livingCostMonthly > 0));
assert.ok(institutionRegistry.institutions.every((x) => x.msimProfile.tuitionIndex >= 0.7 && x.msimProfile.tuitionIndex <= 1.5));

const expectedBsimCampuses = [
  'Metropolitan Research University','Lakeside School of Business','Regional Research University','Northbridge Institute of Technology','Cedar Behavioral Science University','Capital Policy & Economics University','Harbor Graduate School of Management','Prairie Comprehensive University','Summit Interdisciplinary University','Redwood University','Crown School of Economics','Riverbend Agricultural & Policy University','Atlantic International Business School','Granite Analytics University','Willow College of Management','Meridian University'
];
assert.deepEqual(institutionRegistry.institutions.map(x=>x.name), expectedBsimCampuses, 'MSIM campus catalog must preserve the exact BSIM source order and all 16 names');
assert.deepEqual(institutionRegistry.institutions.map(x=>x.bsimSourceIndex), Array.from({length:16},(_,i)=>i), 'BSIM source indices must be complete and stable');
assert.equal(institutionRegistry.sourceAudit.initialCampusArrayCount,9);
assert.equal(institutionRegistry.sourceAudit.laterCampusPushCount,7);
assert.equal(institutionRegistry.sourceAudit.totalPlayableCampuses,16);

assert.equal(institutionRegistry.institutions.filter((x) => x.msimProfile.programFamilies.includes('quantfinance')).length >= 1, true, 'At least one BSIM campus must support MFE');
for (const program of data.PROGRAMS) assert.ok(institutionRegistry.institutions.some(c => c.msimProfile.programFamilies.includes(program.family)), `${program.id}: no BSIM campus offers this program family`);

assert.equal(data.PROGRAMS.length, 39, 'Expected 39 program profiles');
assert.equal(data.COURSES.length, 212, 'Expected 212 course records including the expanded discipline catalog');
const enrichment = data.COURSES.filter(c => c.category === 'enrichment');
assert.equal(enrichment.length, 6, 'Expected six optional campus-life enrichment electives');
assert.ok(enrichment.every(c => c.family === 'life' && c.credits === 1 && c.workload <= 2), 'Enrichment electives must remain low-workload one-credit courses');
assert.ok(['LIFE510','LIFE520','LIFE530','LIFE540','LIFE550','LIFE560'].every(id => enrichment.some(c => c.id === id)), 'Wine, cooking, tennis, yoga, outdoor leadership and photography electives must be present');
assert.equal(new Set(data.PROGRAMS.map((p) => p.id)).size, data.PROGRAMS.length, 'Program IDs must be unique');
assert.equal(new Set(data.COURSES.map((c) => c.id)).size, data.COURSES.length, 'Course IDs must be unique');

const courseIds = new Set(data.COURSES.map((c) => c.id));
for (const course of data.COURSES) {
  assert.ok(course.credits > 0, `${course.id}: credits must be positive`);
  assert.ok(course.workload > 0, `${course.id}: workload must be positive`);
  assert.ok(course.difficulty >= 0 && course.difficulty <= 100, `${course.id}: invalid difficulty`);
  for (const prerequisite of course.prereq || []) {
    assert.ok(courseIds.has(prerequisite), `${course.id}: missing prerequisite ${prerequisite}`);
  }
  const weights = [...String(course.assessment).matchAll(/(\d+(?:\.\d+)?)%/g)].map((m) => Number(m[1]));
  assert.ok(weights.length > 0, `${course.id}: assessment weights are missing`);
  assert.equal(weights.reduce((a, b) => a + b, 0), 100, `${course.id}: assessment weights must sum to 100`);
  assert.ok((course.terms || []).every((term) => ['Fall', 'Spring', 'Summer'].includes(term)), `${course.id}: invalid offering term`);
}

for (const program of data.PROGRAMS) {
  assert.ok(program.credits > 0, `${program.id}: missing credit requirement`);
  assert.ok(program.durations.length > 0, `${program.id}: missing duration options`);
  assert.ok(program.durations.every((duration) => duration >= 8 && duration <= 24), `${program.id}: duration outside 8–24 months`);
  const template = data.familyTemplate(program.family);
  for (const id of [...template.core, ...template.electives, template.capstone]) {
    assert.ok(courseIds.has(id), `${program.id}: curriculum references missing course ${id}`);
  }
  const coreCredits = template.core.reduce((sum, id) => sum + data.getCourse(id).credits, 0);
  const capstoneCredits = data.getCourse(template.capstone).credits;
  const electiveCapacity = [...new Set(template.electives)].reduce((sum, id) => sum + data.getCourse(id).credits, 0);
  assert.ok(coreCredits + capstoneCredits + electiveCapacity + 6 >= program.credits,
    `${program.id}: listed electives plus 6 bridge credits cannot satisfy degree credits`);
  for (const duration of program.durations) {
    const terms = data.termPlan(duration);
    assert.ok(terms.length > 0, `${program.id}/${duration}: no teaching terms`);
    assert.ok(terms.at(-1).end <= duration, `${program.id}/${duration}: term exceeds program duration`);
    for (const requiredId of [...template.core, template.capstone]) {
      const course = data.getCourse(requiredId);
      assert.ok(terms.some((term) => data.courseAvailable(course, term)),
        `${program.id}/${duration}: required course ${requiredId} is never offered`);
    }
  }
}

for (const position of data.RA_POSITIONS) {
  assert.ok(data.PROFESSORS.some((professor) => professor.id === position.prof), `${position.id}: missing supervisor`);
  for (const id of [...(position.courses || []), ...(position.coursesAnyOf || [])]) {
    assert.ok(courseIds.has(id), `${position.id}: missing course requirement ${id}`);
  }
}
for (const position of data.TA_POSITIONS) {
  assert.ok(courseIds.has(position.course), `${position.id}: missing course ${position.course}`);
  for (const programId of position.programs || []) {
    assert.ok(data.PROGRAMS.some((program) => program.id === programId), `${position.id}: unknown program ${programId}`);
  }
}


const achievements = JSON.parse(fs.readFileSync(path.join(root, 'data', 'achievements.json'), 'utf8'));
const quests = JSON.parse(fs.readFileSync(path.join(root, 'data', 'quests.json'), 'utf8'));
const campaigns = JSON.parse(fs.readFileSync(path.join(root, 'data', 'quest-campaigns.json'), 'utf8'));
const avatarOptions = JSON.parse(fs.readFileSync(path.join(root, 'data', 'avatar-options.json'), 'utf8'));
assert.equal(achievements.achievements.length, 92, 'Expected 92 evidence-based achievements');
assert.equal(new Set(achievements.achievements.map(x => x.id)).size, 92, 'Achievement IDs must be unique');
assert.ok(achievements.achievements.every(x => x.metric && x.target !== undefined && x.points > 0));
assert.equal(quests.quests.length, 42, 'Expected 42 quest templates');
assert.equal(new Set(quests.quests.map(x => x.id)).size, 42, 'Quest IDs must be unique');
assert.ok(quests.quests.every(x => x.metric && x.target > 0 && x.suggestedMonths > 0));
assert.equal(campaigns.campaigns.length, 7, 'Expected seven branching quest campaigns');
assert.equal(avatarOptions.hairStyles.length, 8);
assert.equal(avatarOptions.skinTones.length, 8);
assert.equal(avatarOptions.cosmeticFrames.length, 6);
assert.ok(campaigns.campaigns.every(x => x.stages.length >= 3 && x.stages.every(s => ['all','any'].includes(s.logic) && s.conditions.length > 0)));
const externalScripts=[...html.matchAll(/<script\b[^>]*\bsrc=[\"']([^\"']+)[\"'][^>]*>/gi)].map(m=>m[1]);
for (const src of externalScripts) assert.ok(fs.existsSync(path.join(root,src)),`Missing browser script ${src}`);

const cohortData=JSON.parse(fs.readFileSync(path.join(root,'data','cohort.json'),'utf8')).cohort;
assert.equal(cohortData.students.length,24,'Expected 24 deterministic cohort student templates');
assert.equal(cohortData.alumni.length,8,'Expected 8 alumni templates');
assert.equal(cohortData.clubs.length,8,'Expected 8 campus clubs');
assert.equal(cohortData.events.length,8,'Expected 8 campus event templates');
for (const modulePath of ['src/systems/avatar.js','src/systems/achievement-engine.js','src/systems/quest-engine.js','src/systems/cohort-engine.js','src/systems/campus-calendar.js','src/ui/integration.js','src/data-achievements.js','src/data-quests.js','src/data-campaigns.js','src/data-institutions.js','src/data-cohort.js']) {
  new Function(fs.readFileSync(path.join(root,modulePath),'utf8'));
}

console.log(`Data validation passed: ${data.PROGRAMS.length} programs, ${data.COURSES.length} courses, ${data.PROFESSORS.length} faculty, ${data.RA_POSITIONS.length} RA roles, ${data.TA_POSITIONS.length} TA/Grader roles, ${institutionRegistry.institutions.length} BSIM campuses, ${achievements.achievements.length} achievements, ${quests.quests.length} quests, ${cohortData.students.length} cohort templates.`);

