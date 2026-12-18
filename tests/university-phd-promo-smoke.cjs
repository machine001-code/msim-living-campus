const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const institutions=fs.readFileSync(path.join(root,'src','data-institutions.js'),'utf8');
const match=institutions.match(/root\.MSIM_INSTITUTION_CATALOG\s*=\s*(\[[\s\S]*?\]);/);
assert.ok(match,'institution catalog exists');
const campuses=JSON.parse(match[1]);
assert.equal(campuses.length,16);
const names=new Set();
for(const c of campuses){
 assert.ok(c.name&&c.nameZh,`${c.id} needs canonical English and Chinese names`);
 assert.ok(!names.has(c.nameZh),`duplicate Chinese campus name ${c.nameZh}`);
 names.add(c.nameZh);
}
const integration=fs.readFileSync(path.join(root,'src','ui','integration.js'),'utf8');
assert.match(integration,/function campusDisplayName\(campus\)/);
assert.match(integration,/esc\(campusDisplayName\(c\)\)/,'campus dropdown must use language-aware proper names');
assert.match(integration,/esc\(campusDisplayName\(campus\)\)/,'campus preview must use language-aware proper names');
const helper=integration.match(/function campusDisplayName\(campus\)\{[^}]+\}/)[0];
const chineseName=new Function('root',`return (${helper});`)({MSIM_I18N:{language:'zh'}});
const englishName=new Function('root',`return (${helper});`)({MSIM_I18N:{language:'en'}});
for(const c of campuses){assert.equal(chineseName(c),c.name,`${c.name} must remain English in Chinese mode`);assert.equal(englishName(c),c.name,`${c.name} must remain English in English mode`)}

const app=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
assert.match(app,/institutionNameZh:campus\.nameZh/,'new saves should preserve Chinese campus names');
assert.match(app,/function institutionDisplayName\(\)\{const c=getInstitution\(S\?\.institutionId\);return S\?\.institutionName\|\|c\?\.name\|\|''\}/,'university name should always use the canonical English institution name');
assert.ok((app.match(/institutionDisplayName\(\)/g)||[]).length>=5,'dashboard, profile, CV and transcript should use localized campus names');
assert.match(app,/doctoral-promo/);
assert.match(app,/href="https:\/\/machine001-code\.github\.io\/bsim-living-academia\/"/,'doctoral promotion must link to the BSIM GitHub Pages website');
assert.match(app,/Explore BSIM — Business School Simulator/);
assert.match(app,/Enter BSIM — Business School Simulator/);
assert.doesNotMatch(app,/Full PhD simulation coming later|PhD Life Simulator · Coming in a future expansion/);
assert.ok(!fs.existsSync(path.join(root,'bsim')),'BSIM must not be bundled locally; it is independently hosted on GitHub Pages');
assert.match(app,/PhD is a destination only, not a playable degree stage/);
assert.match(app,/window\.MSIM_I18N/);
const programs=app.match(/const PROGRAMS = \[([\s\S]*?)\n\];/)[1];
const playableProgramNames=[...programs.matchAll(/\{id:'([^']+)',name:'([^']+)'/g)].map(x=>({id:x[1],name:x[2]}));
assert.ok(!playableProgramNames.some(x=>/^PhD|Doctor of Philosophy|Doctoral Program/i.test(x.name)||/^PHD/i.test(x.id)),"doctoral stage must not become a playable degree in the Master's release");
const i18n=app.slice(app.indexOf('<script data-msim-i18n>'));
for(const c of campuses){assert.ok(i18n.includes(JSON.stringify(c.name)),`missing English campus name ${c.name}`);assert.ok(i18n.includes(JSON.stringify(c.nameZh)),`missing Chinese campus name ${c.nameZh}`)}
for(const phrase of ['Ready for the next chapter after your Master\'s?','BSIM · Business School Simulator','Explore BSIM — Business School Simulator ↗','Could a PhD be your next step?','Enter BSIM — Business School Simulator ↗'])assert.ok(i18n.includes(phrase),`missing doctoral promo localization ${phrase}`);
console.log("University names and doctoral promotion passed: 16 bilingual campus identities, English-only university names in both language modes, dropdown/preview/saves/CV/transcript, direct BSIM links in landing and career pages, and Master's-only scope preserved.");
