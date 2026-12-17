const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
function baseDictionary(name){const re=name==='enToZh'?/const enToZh=\{([\s\S]*?)\n \};/:/const zhToEn=\{([\s\S]*?)\n \};/;const m=html.match(re);assert.ok(m,`missing ${name}`);return Function(`return ({${m[1]}})`)()}
const en=baseDictionary('enToZh'),zh=baseDictionary('zhToEn');
for(const m of html.matchAll(/Object\.assign\(enToZh,(\{[\s\S]*?\})\);/g))Object.assign(en,Function(`return (${m[1]})`)());
for(const m of html.matchAll(/Object\.assign\(zhToEn,(\{[\s\S]*?\})\);/g))Object.assign(zh,Function(`return (${m[1]})`)());
for(const [english,chinese] of Object.entries(en))if(!Object.prototype.hasOwnProperty.call(zh,chinese))zh[chinese]=english;
const translate=(text,dict)=>Object.keys(dict).sort((a,b)=>b.length-a.length).reduce((out,key)=>out.includes(key)?out.split(key).join(dict[key]):out,text);
const pblock=html.match(/const PROGRAMS = \[([\s\S]*?)\n\];/)[1],cblock=html.match(/const COURSES = \[([\s\S]*?)\n\];/)[1];
const programs=[...pblock.matchAll(/\{([^{}]*)\}/g)].map(x=>x[1]).map(x=>x.match(/name:'([^']+)'/)?.[1]).filter(Boolean);
const courses=[...cblock.matchAll(/\{([^{}]*)\}/g)].map(x=>x[1]).map(x=>x.match(/name:'([^']+)'/)?.[1]).filter(Boolean);
for(const name of programs)assert.ok(en[name],`missing Chinese program name ${name}`);
for(const name of courses)assert.ok(en[name],`missing Chinese course name ${name}`);
for(const [file,field] of [['data-cohort.js','bio'],['data-cohort.js','advice'],['data-cohort.js','description'],['data-institutions.js','tagline']]){
 const src=fs.readFileSync(path.join(root,'src',file),'utf8');
 const re=new RegExp(field+":'([^']+)'",'g');
 for(const [,value] of src.matchAll(re))if(/[\u4e00-\u9fff]/.test(value))assert.ok(zh[value],`${file}: missing English ${field}: ${value}`);
}
for(const file of ['data-achievements.js','data-quests.js','data-campaigns.js']){
 const src=fs.readFileSync(path.join(root,'src',file),'utf8');
 for(const [,title] of src.matchAll(/"title":\s*"([^"]+)"/g))assert.ok(en[title],`${file}: missing Chinese title ${title}`);
 for(const [,description] of src.matchAll(/"description":\s*"([^"]+)"/g))if(/[\u4e00-\u9fff]/.test(description))assert.ok(zh[description],`${file}: missing English description ${description}`);
}
for(const text of ['Faculty Directory','Active Appointments','Course Registration','Add Selected Courses','Course Withdrawal Policy','12-Week Syllabus','Academic Transcript','Campus Calendar','Quest Board','Achievement Hall','Campus & Cohort','Course registered successfully.','No active appointments yet.'])assert.ok(en[text],`missing Chinese UI label ${text}`);
for(const text of ['完整继承 BSIM 1.6.0 的16所可玩虚构校园。硕士项目、学费、生活成本和研究资源采用 MSIM 独立规则。','BSIM 的92所真实大学名称属于模拟教职招聘市场，不是可玩校园，因此不加入入学目录。外部 Predoc 雇主将放在独立的 Research Employer 数据库中。','头像由本地程序生成；相同种子在不同设备和周目中可复现。','点击日期查看当天安排。颜色区分学业、研究、职业、校园、个人和财务事件。日历仅用于游戏内规划。','社交行动消耗 AP；关系、信任和合作会影响后续研究与职业机会，但不会直接保证 Offer。','挑战只追踪目标，不会提高 GPA、招聘或录取概率。'])assert.ok(zh[text],`missing English integration copy: ${text}`);
for(const text of ['课程与硕士毕业进度','课程退出规则','主动寻找研究机会','教授目录','本月行动','课程注册成功。','本学期尚未注册课程。','校园与同学'])assert.ok(zh[text],`missing English UI label ${text}`);
for(const [,msg] of html.matchAll(/toast\('([^']+)'\)/g)){if(/[\u4e00-\u9fff]/.test(msg))assert.ok(zh[msg]||Object.keys(zh).some(k=>msg.includes(k)),`toast missing English translation: ${msg}`);else if(/[A-Za-z]/.test(msg))assert.ok(en[msg]||Object.keys(en).some(k=>msg.includes(k)),`toast missing Chinese translation: ${msg}`)}
for(const [,title] of html.matchAll(/openModal\('([^']+)'/g))assert.ok(en[title]||Object.keys(en).some(k=>title.includes(k)),`modal title missing Chinese translation: ${title}`);
assert.equal(courses.length,212,'all 212 course titles should be covered');
assert.equal(translate('Faculty Directory',en),'教授目录');
assert.equal(translate('教授目录',zh),'Faculty Directory');
assert.equal(translate('Achievement Hall',en),'成就殿堂');
assert.equal(translate('成就殿堂',zh),'Achievement Hall');
assert.match(html,/localStorage\.setItem\('msim-language',lang\)/,'language preference must persist');
const toggle=html.match(/window\.toggleLanguage=function\(\)\{([\s\S]*?)\};/)[1];
assert.doesNotMatch(toggle,/resetGame|startGame/,'language switching must not reset or restart the game');
assert.match(toggle,/apply\(document\.body\)/,'language switching must update the current screen');
assert.match(html,/Object\.entries\(enToZh\)\.forEach/,'all English dictionary entries should have a reverse mapping');
console.log(`Bilingual localization passed: ${programs.length} programs, ${courses.length} courses, achievements/quests/campaigns, UI labels, English reverse translations and persistent language toggle.`);
