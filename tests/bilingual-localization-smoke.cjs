const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'src','app-shell.html'),'utf8');
function baseDictionary(name){const re=name==='enToZh'?/const enToZh=\{([\s\S]*?)\n \};/:/const zhToEn=\{([\s\S]*?)\n \};/;const m=html.match(re);assert.ok(m,`missing ${name}`);return Function(`return ({${m[1]}})`)()}
const en=baseDictionary('enToZh'),zh=baseDictionary('zhToEn');
for(const m of html.matchAll(/Object\.assign\(enToZh,(\{[\s\S]*?\})\);/g))Object.assign(en,Function(`return (${m[1]})`)());
for(const m of html.matchAll(/Object\.assign\(zhToEn,(\{[\s\S]*?\})\);/g))Object.assign(zh,Function(`return (${m[1]})`)());
for(const [english,chinese] of Object.entries(en))if(!Object.prototype.hasOwnProperty.call(zh,chinese))zh[chinese]=english;const cleanedIds=[...html.matchAll(/\{id:'([^']+)',name:'/g)].map(x=>x[1]);for(const id of cleanedIds){const wrong=en[id];delete en[id];if(wrong&&zh[wrong]===id)delete zh[wrong];}
function buildTrie(dict){const root={};for(const [key,value] of Object.entries(dict)){let node=root;for(const ch of key){node[ch]=node[ch]||{};node=node[ch]}node.$value=value}return root}
function translate(text,dict){const trie=buildTrie(dict),word=c=>!!c&&/[A-Za-z0-9]/.test(c);let out='',i=0;while(i<text.length){let node=trie,j=i,last=null,end=i;while(j<text.length&&node[text[j]]){node=node[text[j++]];if(Object.prototype.hasOwnProperty.call(node,'$value')){const key=text.slice(i,j);if(!(word(key[0])&&word(text[i-1]))&&!(word(key[key.length-1])&&word(text[j]))) {last=node.$value;end=j}}}if(last!==null){out+=last;i=end}else out+=text[i++]}return out}

const pblock=html.match(/const PROGRAMS = \[([\s\S]*?)\n\];/)[1],cblock=html.match(/const COURSES = \[([\s\S]*?)\n\];/)[1];
const programs=[...pblock.matchAll(/\{([^{}]*)\}/g)].map(x=>x[1]).map(x=>x.match(/name:'([^']+)'/)?.[1]).filter(Boolean);
const courses=[...cblock.matchAll(/\{([^{}]*)\}/g)].map(x=>x[1]).map(x=>x.match(/name:'([^']+)'/)?.[1]).filter(Boolean);
for(const name of programs)assert.ok(en[name],`missing Chinese program name ${name}`);
for(const name of courses)assert.ok(en[name],`missing Chinese course name ${name}`);
const schoolMatch=html.match(/const ACADEMIC_SCHOOLS=(\[[\s\S]*?\]);/),departmentMatch=html.match(/const ACADEMIC_DEPARTMENTS=(\[[\s\S]*?\]);/);assert.ok(schoolMatch&&departmentMatch);
const schools=JSON.parse(schoolMatch[1]),departments=JSON.parse(departmentMatch[1]);
assert.equal(schools.length,9);assert.equal(departments.length,26);
for(const school of schools){assert.ok(en[school.name]===school.nameZh,`missing school translation ${school.name}`);assert.ok(zh[school.nameZh]===school.name,`missing reverse school translation ${school.nameZh}`)}
for(const department of departments){assert.ok(en[department.name]===department.nameZh,`missing department translation ${department.name}`);assert.ok(zh[department.nameZh]===department.name,`missing reverse department translation ${department.nameZh}`)}

for(const [file,field] of [['data-cohort.js','bio'],['data-cohort.js','advice'],['data-cohort.js','description'],['data-institutions.js','tagline']]){
 const src=fs.readFileSync(path.join(root,'src',file),'utf8');
 const re=new RegExp(field+":'([^']+)'",'g');
 for(const [,value] of src.matchAll(re))if(/[\u4e00-\u9fff]/.test(value))assert.ok(zh[value],`${file}: missing English ${field}: ${value}`);
}
for(const file of ['ui/integration.js','systems/campus-calendar.js','data-cohort.js','data-institutions.js']){
 const src=fs.readFileSync(path.join(root,'src',file),'utf8');const values=new Set();
 for(const re of [/'([^'\n]*[\u4e00-\u9fff][^'\n]*)'/g, /"([^"\n]*[\u4e00-\u9fff][^"\n]*)"/g])for(const [,value] of src.matchAll(re))if(!value.includes('${')&&!value.includes('<')&&!value.includes('>'))values.add(value);
 for(const value of values)assert.ok(zh[value]||Object.keys(zh).some(key=>value.includes(key)),`${file}: missing English translation: ${value}`);
}
for(const line of html.split('\n'))if(/\b(?:toast|log)\(/.test(line))assert.doesNotMatch(line,/[\u4e00-\u9fff]/,'runtime toast/log source should be canonical English');
for(const fn of ['renderOverview','renderCalendar','renderAcademics','renderResearch','renderEmployment','renderPathways','renderAcademicCV','renderTranscript','renderProfile','openRegistration','courseChoiceHtml']){
 const i=html.indexOf(`function ${fn}(`);assert.ok(i>=0,`missing ${fn}`);const j=html.indexOf('\nfunction ',i+10);const body=html.slice(i,j<0?html.length:j);assert.doesNotMatch(body,/[\u4e00-\u9fff]/,`${fn} should use canonical English source copy`);
}
for(const file of ['data-achievements.js','data-quests.js','data-campaigns.js']){
 const src=fs.readFileSync(path.join(root,'src',file),'utf8');
 for(const [,title] of src.matchAll(/"title":\s*"([^"]+)"/g))assert.ok(en[title],`${file}: missing Chinese title ${title}`);
 for(const [,description] of src.matchAll(/"description":\s*"([^"]+)"/g))if(/[\u4e00-\u9fff]/.test(description))assert.ok(zh[description],`${file}: missing English description ${description}`);
}
const courseStart=html.indexOf('const COURSES = ['),courseEnd=html.indexOf('\n];',courseStart);const courseSource=html.slice(courseStart,courseEnd);
for(const [,description] of courseSource.matchAll(/description:'([^']*)'/g)){
 if(/[\u4e00-\u9fff]/.test(description))assert.ok(zh[description],`missing English course description: ${description}`);
 else if(description.includes('graduate-level concepts'))assert.ok(en['graduate-level concepts, applied methods and discipline-specific projects.']);
 else if(description.includes('advanced graduate elective'))assert.ok(en[': advanced graduate elective with discipline-specific methods, applied assignments and a final project.']);
 else if(description.includes('integrative graduate-level project'))assert.ok(en[': integrative graduate-level project combining methods, professional practice and written presentation.']);
 else if(description.includes('Program-specific culminating project'))assert.ok(en[': Program-specific culminating project integrating advanced coursework, independent analysis and professional or scholarly communication.']);
 else assert.ok(en[description],`missing Chinese course description: ${description}`);
}
for(const title of ['Predoctoral Research Associate','PhD Admission — Choose Your Research Field','Investment Banking Analyst','Investment Research Analyst','Strategy Consultant','Data Scientist','Product Analyst','Policy & Economic Analyst','Systems / Operations Analyst','Marketing & Consumer Insights Associate','Startup Operations Associate','Research Assistant — Corporate Finance','Research Assistant — Asset Pricing','Research Assistant — Applied Microeconomics','Research Assistant — Machine Learning Lab','Research Assistant — Optimization Lab','Research Assistant — Strategy & Organizations','Research Assistant — Policy Evaluation','Teaching Assistant — Probability & Statistics','Teaching Assistant — Financial Markets','Lab Assistant — Programming','Teaching Assistant — Microeconomics','Grader — Financial Accounting'])assert.ok(en[title],`missing Chinese opportunity title ${title}`);
for(const title of ['Economics','Finance','Management / Organizations','Computer Science / AI','Engineering / Operations','Public Policy','Political Science / IR','Sociology / Computational Social Science','Psychology / Behavioral Science','Education','Public Health','Environmental Studies'])assert.ok(en[title],`missing Chinese PhD field ${title}`);
assert.ok(en['graduate-level concepts, applied methods and discipline-specific projects.'],'generic course descriptions need a Chinese equivalent');
for(const text of ['Faculty Directory','Active Appointments','Course Registration','Add Selected Courses','Course Withdrawal Policy','12-Week Syllabus','Academic Transcript','Campus Calendar','Quest Board','Achievement Hall','Campus & Cohort','Course registered successfully.','No active appointments yet.'])assert.ok(en[text],`missing Chinese UI label ${text}`);
for(const text of ['完整继承 BSIM 1.6.0 的16所可玩虚构校园。硕士项目、学费、生活成本和研究资源采用 MSIM 独立规则。','BSIM 的92所真实大学名称属于模拟教职招聘市场，不是可玩校园，因此不加入入学目录。外部 Predoc 雇主将放在独立的 Research Employer 数据库中。','头像由本地程序生成；相同种子在不同设备和周目中可复现。','点击日期查看当天安排。颜色区分学业、研究、职业、校园、个人和财务事件。日历仅用于游戏内规划。','社交行动消耗 AP；关系、信任和合作会影响后续研究与职业机会，但不会直接保证 Offer。','挑战只追踪目标，不会提高 GPA、招聘或录取概率。'])assert.ok(zh[text],`missing English integration copy: ${text}`);
for(const text of ['课程与硕士毕业进度','课程退出规则','主动寻找研究机会','教授目录','本月行动','课程注册成功。','本学期尚未注册课程。','校园与同学'])assert.ok(zh[text],`missing English UI label ${text}`);
for(const [,msg] of html.matchAll(/toast\('([^']+)'\)/g)){if(/[\u4e00-\u9fff]/.test(msg))assert.ok(zh[msg]||Object.keys(zh).some(k=>msg.includes(k)),`toast missing English translation: ${msg}`);else if(/[A-Za-z]/.test(msg))assert.ok(en[msg]||Object.keys(en).some(k=>msg.includes(k)),`toast missing Chinese translation: ${msg}`)}
for(const [,title] of html.matchAll(/openModal\('([^']+)'/g))assert.ok(en[title]||Object.keys(en).some(k=>title.includes(k)),`modal title missing Chinese translation: ${title}`);
assert.equal(courses.length,375,'all 375 course titles should be covered');
const programIds=[...pblock.matchAll(/\{id:'([^']+)',name:'/g)].map(x=>x[1]);
for(const id of programIds)assert.ok(!Object.prototype.hasOwnProperty.call(en,id),`program ID ${id} must never be used as a free-text translation key`);
const firstScreen=[
 ['Your master\'s journey','你的硕士旅程'],['starts here.','从这里开始。'],
 ['Build your path through a master\'s program. Choose graduate courses, find faculty mentors, pursue RA and TA roles, conduct research, and prepare for your next step after graduation.','在硕士项目中规划自己的道路：选择研究生课程、寻找导师、申请研究助理和教学助理岗位、开展研究，并为毕业后的下一步做好准备。'],
 ['What\'s included?','游戏包含哪些内容？'],
 ['Course catalog, prerequisites, registration, GPA and degree audit.','课程目录、先修要求、选课、GPA 和毕业审核。']
];
for(const [english,chinese] of firstScreen){assert.equal(translate(english,en),chinese,`Chinese first-screen copy: ${english}`);assert.equal(translate(chinese,zh),english,`English first-screen copy: ${chinese}`)}
const setupStart=html.indexOf('<body>'),setupEnd=html.indexOf('<script',setupStart),setupMarkup=html.slice(setupStart,setupEnd);assert.doesNotMatch(setupMarkup,/Financial rules:|Design principle:|财务规则：|设计原则：/,'internal design and finance explanations must not be shown to players');
for(const match of setupMarkup.matchAll(/>([^<>]+)</g)){
 const raw=match[1], text=raw.trim();if(!text)continue;
 const openingTag=setupMarkup.slice(setupMarkup.lastIndexOf('<',match.index),match.index+1);
 // Language-switch labels intentionally show the destination language (e.g. English).
 if(/id="languageToggleModal"/.test(openingTag)&&/data-i18n-skip="true"/.test(openingTag)){
  assert.equal(text,'English','the modal language switch is an intentional proper label');continue;
 }

 const zhText=translate(text,en),englishRemainder=zhText.replace(/\b(?:MSIM|BSIM|GPA|RA|TA|MFE|MEng|MiM|PhD)\b/g,'');
 assert.ok(!/[A-Za-z]{3,}/.test(englishRemainder),`Chinese initial screen contains untranslated copy: ${text} => ${zhText}`);
 assert.equal(translate(text,zh),text,`English initial screen should remain English: ${text}`);
}
const standalone=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(standalone,/<title>MSIM — Master's Life Simulator · Version 2\.8\.0<\/title>/);assert.match(standalone,/name="msim-build" content="2\.8\.0-standalone"/);
assert.equal(en['MFE'],undefined,'MFE acronym must remain intact');
assert.equal(en['MBA'],undefined,'MBA acronym must remain intact');
const instData=JSON.parse(fs.readFileSync(path.join(root,'data','institutions.json'),'utf8')).institutions;for(const campus of instData){assert.equal(en[campus.name],campus.name,`university proper name must stay English: ${campus.name}`)}
const campusHelper=fs.readFileSync(path.join(root,'src','ui','integration.js'),'utf8');assert.match(campusHelper,/function campusDisplayName\(campus\)\{return campus\?\.name\|\|'';?\}/,'campus selector must always use canonical English names');
assert.doesNotMatch(html,/<b>Financial rules:<\/b>|<b>Design principle:<\/b>/,'setup page must not expose internal design or financial-principle copy');
assert.equal(en['Career Fair'],'职业招聘会');assert.equal(en['Operations Research'],'运筹学');assert.equal(en['Advanced Derivatives Pricing'],'高级衍生品定价');assert.equal(zh['职业招聘会'],'Career Fair');assert.equal(zh['运筹学'],'Operations Research');
assert.equal(translate('Faculty Directory',en),'教授目录');
assert.equal(translate('教授目录',zh),'Faculty Directory');
assert.equal(translate('Achievement Hall',en),'成就殿堂');
assert.equal(translate('Monday',en),'Monday','short labels must not translate inside larger words');
assert.equal(translate('Call',en),'Call','word-boundary handling must preserve unrelated words');
assert.equal(translate('Master\'s Academic Center',en),'硕士学业中心','full UI labels should translate as phrases');
assert.ok(html.includes('const word=c=>!!c&&/[A-Za-z0-9]/.test(c);'),'translation matching must respect word boundaries');
assert.equal(translate('成就殿堂',zh),'Achievement Hall');
assert.match(html,/localStorage\.setItem\('msim-language',lang\)/,'language preference must persist');
assert.match(html,/formatDay\(day\)/,'calendar day labels must be localized');
assert.match(fs.readFileSync(path.join(root,'src','ui','integration.js'),'utf8'),/MSIM_I18N\?\.formatDay/,'calendar event cards must use localized day labels');
const toggle=html.match(/window\.toggleLanguage=function\(\)\{([\s\S]*?)\};/)[1];
assert.doesNotMatch(toggle,/resetGame|startGame/,'language switching must not reset or restart the game');
assert.match(toggle,/apply\(document\.body\)/,'language switching must update the current screen');
assert.match(html,/Object\.entries\(enToZh\)\.forEach/,'all English dictionary entries should have a reverse mapping');
console.log(`Bilingual localization passed: ${programs.length} programs, ${courses.length} courses, achievements/quests/campaigns, UI labels, English reverse translations and persistent language toggle.`);
