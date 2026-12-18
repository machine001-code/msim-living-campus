(function (root) {
  'use strict';
  const Avatar = root.MSIMAvatar;
  const Awards = root.MSIMAchievementEngine;
  const Quests = root.MSIMQuestEngine;
  const Cohort = root.MSIMCohort;
  const Calendar = root.MSIMCampusCalendar;
  let draftAvatar = Avatar.generate(Avatar.randomSeed());
  let achievementFilter = 'all';
  let questFilter = 'all';
  let institutionFilter = 'all';
  let institutionSearch = '';
  let communityFilter = 'people';
  let achievementSearch = '';
  let achievementSort = 'recommended';
  let calendarFilter = 'all';
  let selectedCalendarMonth = null;
  let selectedCalendarDay = null;
  let calendarView = 'month';
  const WEEKDAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const clampUi=(v,min,max)=>Math.max(min,Math.min(max,v));

  const style = document.createElement('style');
  style.textContent = `
    .avatar-setup{display:flex;align-items:center;gap:16px;margin-top:14px;padding:14px;background:#faf7f0;border:1px solid var(--line);border-radius:13px}
    .avatar-preview{width:92px;height:92px;flex:0 0 92px}.avatar-preview svg,.avatar-inline svg{display:block;width:100%;height:100%}
    .avatar-controls{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}
    .avatar-inline{width:42px;height:42px;flex:0 0 42px;border-radius:50%;overflow:hidden}
    .avatar-card{display:flex;align-items:center;gap:16px;padding:16px;border:1px solid var(--line);border-radius:13px;background:#faf7f0;margin-bottom:16px}
    .avatar-card .avatar-large{width:112px;height:112px;flex:0 0 112px;border-radius:16px;overflow:hidden}.avatar-card .avatar-large svg{width:100%;height:100%}
    .achievement-summary{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:14px}
    .achievement-stat{padding:13px;border:1px solid var(--line);border-radius:11px;background:var(--panel)}.achievement-stat b{display:block;font-size:23px;letter-spacing:-.04em}.achievement-stat small{color:var(--muted)}
    .achievement-card{border:1px solid var(--line);border-radius:12px;padding:13px;background:var(--panel);display:flex;gap:12px;align-items:flex-start;min-height:112px}
    .achievement-card.locked{opacity:.72;background:#faf8f3}.achievement-icon{width:42px;height:42px;border-radius:11px;display:grid;place-items:center;flex:0 0 42px}.achievement-card h4{margin:0 0 4px;font-size:13px}.achievement-card p{margin:0;color:var(--muted);font-size:11px}.achievement-meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:7px}
    .achievement-grid,.quest-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    .quest-card{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--panel)}.quest-card.active{border-color:#b9c9b8;background:#f5f8f2}.quest-card.completed{background:#f6f3ea;border-color:#d9d0bb}
    .quest-card h4{margin:0 0 5px}.quest-card p{font-size:12px;color:var(--muted);margin:5px 0}.quest-progress{height:7px;background:#e9e6dc;border-radius:99px;overflow:hidden;margin:9px 0}.quest-progress i{display:block;height:100%;background:var(--green);border-radius:99px}
    .campaign-stage{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:12px}.campaign-stage:last-child{border-bottom:0}.stage-dot{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:#efeee7;color:#687772;font-size:10px;flex:0 0 20px}.stage-dot.done{background:#dfe9df;color:#355b4a}
    .avatar-picker{display:flex;gap:7px;flex-wrap:wrap}.avatar-frame-option{border:1px solid var(--line);background:var(--panel);padding:6px 9px;border-radius:8px;font-size:11px}.avatar-frame-option.active{border-color:var(--green);background:var(--green2);color:var(--green)}
    .navbtn[data-tab="calendar"],.navbtn[data-tab="quests"],.navbtn[data-tab="achievements"]{border-top:1px solid var(--line);margin-top:7px;padding-top:13px}
    .msim-icon{width:20px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
    .campus-summary{margin:10px 0 2px}.campus-preview{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:#faf7f0}
    .campus-mark{width:44px;height:44px;flex:0 0 44px;display:grid;place-items:center;border-radius:11px;background:#e8eee7;color:#355b4a}.campus-mark svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
    .campus-card{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--panel);display:flex;gap:12px;align-items:flex-start}.campus-card .campus-mark{width:48px;height:48px;flex-basis:48px}.campus-card h4{margin:0 0 4px;font-size:13px}.campus-card p{margin:4px 0;color:var(--muted);font-size:11px}.campus-card .campus-actions{margin-top:9px;display:flex;gap:6px;flex-wrap:wrap}
    .cohort-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}.cohort-person{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--line);border-radius:13px;padding:13px;background:var(--panel)}.cohort-person .avatar-inline{width:58px;height:58px;flex-basis:58px;border-radius:13px}.cohort-person h4{margin:0 0 3px}.cohort-person p{margin:4px 0;font-size:11px;color:var(--muted)}.cohort-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}.relation-bars{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.relation-bars small{display:block;color:var(--muted);font-size:9px}.relation-bars .bar{height:5px;margin-top:3px}.cohort-event{border:1px solid var(--line);border-radius:12px;padding:13px;background:var(--panel)}.cohort-event p{font-size:11px;color:var(--muted);margin:5px 0}.cohort-feed{border-left:2px solid #d7e2d9;padding:4px 0 4px 12px;margin-left:5px;font-size:11px}.cohort-feed small{color:var(--muted);display:block}.club-card{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--panel)}.club-card p{font-size:11px;color:var(--muted)}.cohort-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-bottom:12px}.cohort-stat{border:1px solid var(--line);border-radius:11px;background:var(--panel);padding:11px}.cohort-stat b{font-size:22px;display:block}.cohort-stat small{color:var(--muted)}
    /* Campus Calendar base layout: keep the seven-day grid intact on every viewport. */
    .calendar-stat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
    .calendar-stat{min-width:0;padding:11px 12px;border:1px solid var(--line);border-radius:11px;background:var(--panel)}
    .calendar-stat b{display:block;font-size:21px;line-height:1.2;letter-spacing:-.03em}
    .calendar-stat small{display:block;margin-top:3px;color:var(--muted);font-size:10px}
    .calendar-toolbar{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:10px 0}
    .calendar-toolbar select{min-width:170px;max-width:100%;padding:7px 9px;border:1px solid var(--line);border-radius:9px;background:var(--panel);color:var(--ink)}
    .calendar-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(260px,.85fr);gap:12px;align-items:start}
    .calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;width:100%;min-width:0}
    .calendar-weekday{text-align:center;padding:6px 1px;color:var(--muted);font-size:10px;font-weight:800;letter-spacing:.02em}
    .calendar-day{min-width:0;min-height:88px;padding:6px;display:flex;flex-direction:column;align-items:stretch;gap:5px;text-align:left;overflow:hidden;border:1px solid var(--line);border-radius:9px;background:var(--panel);color:var(--ink)}
    .calendar-day:hover{border-color:#9eae9f;background:#faf8f2}
    .calendar-day.selected{border-color:var(--green);box-shadow:inset 0 0 0 1px var(--green);background:#f4f7f1}
    .calendar-day.today{background:#f7f3e9}
    .calendar-day.empty{min-height:0;padding:0;border:0;background:transparent;box-shadow:none}
    .day-number{font-size:11px;font-weight:800;line-height:1.2}
    .day-events{display:flex;flex-direction:column;gap:3px;min-width:0;overflow:hidden}
    .calendar-chip{display:block;max-width:100%;padding:2px 4px;border-radius:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:8px;line-height:1.3;background:var(--bluebg);color:#536c7a}
    .calendar-chip.academic{background:#e8eee7;color:#355b4a}.calendar-chip.research{background:#eaf0f2;color:#536c7a}.calendar-chip.teaching{background:#f3eddf;color:#826337}.calendar-chip.career{background:#f5eee3;color:#8a6938}.calendar-chip.campus{background:#eeeaf4;color:#695c82}.calendar-chip.personal{background:#efeee7;color:#59665c}.calendar-chip.finance{background:#f8eae6;color:#96584d}.calendar-chip.missed{background:#f8eae6;color:#a55349;text-decoration:line-through}
    .calendar-event{min-width:0;margin:7px 0;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
    .calendar-event h4{min-width:0;overflow-wrap:anywhere}
    .calendar-event p{margin:5px 0 8px;color:var(--muted);font-size:11px;line-height:1.45}
    .event-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .calendar-add-form{display:grid;grid-template-columns:minmax(0,2fr) minmax(120px,1fr) minmax(150px,1.2fr) 84px;gap:8px;align-items:center}
    .calendar-add-form input,.calendar-add-form select,.calendar-add-form textarea{width:100%;min-width:0;padding:9px 10px;border:1px solid var(--line);border-radius:9px;background:var(--panel);color:var(--ink)}
    .calendar-add-form textarea{grid-column:1/-1;min-height:66px;resize:vertical}
    .calendar-add-form .form-actions{grid-column:1/-1;display:flex;justify-content:flex-end}
    @media(max-width:700px){.achievement-summary{grid-template-columns:repeat(2,1fr)}.achievement-grid,.quest-grid,.cohort-grid{grid-template-columns:1fr}.cohort-summary{grid-template-columns:repeat(2,1fr)}.avatar-card{align-items:flex-start}.avatar-card .avatar-large{width:84px;height:84px;flex-basis:84px}.campus-preview{align-items:flex-start}.calendar-layout{grid-template-columns:minmax(0,1fr)}.calendar-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.calendar-grid{grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.calendar-weekday{font-size:9px;padding:4px 0}.calendar-day{min-height:66px;padding:4px 3px;gap:4px}.calendar-chip{font-size:7px;white-space:normal;overflow-wrap:anywhere;line-height:1.15;max-height:2.3em}.calendar-add-form{grid-template-columns:1fr}.calendar-add-form textarea,.calendar-add-form .form-actions{grid-column:1}}
  `;
  document.head.appendChild(style);

  const ICONS = {
    academic:'<path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z"/><path d="M6 10v5.5c3.5 2.8 8.5 2.8 12 0V10M21 8v7"/>',
    research:'<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M8 15h8M10 18h4"/>',
    teaching:'<path d="M4 4h16v12H4zM8 20h8M12 16v4M7 8h10M7 11h7"/>',
    pathways:'<circle cx="12" cy="12" r="8.5"/><path d="m14.8 9.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/>',
    career:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2"/>',
    wellbeing:'<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z"/><path d="M8 12h2l1.2-2.2L13 15l1.2-3H16"/>',
    campus:'<path d="M3 20h18M5 20V8l7-4 7 4v12M9 20v-5h6v5M8 10h.01M12 10h.01M16 10h.01"/>',
    cross_disciplinary:'<path d="M4 5h6v6H4zM14 13h6v6h-6zM10 8h4v8M8 11v2h6"/>',
    meta:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 17h3"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',
    dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
    building:'<path d="M3 20h18M5 20V6h10v14M15 10h4v10M8 9h4M8 12h4M8 15h4"/>',
    book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8"/>',
    people:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 5.5a3 3 0 0 1 0 5.8M17 14.5c2.4.4 4 2.2 4 4.5"/>',
    briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>'
  };
  function lineIcon(name,size=20){return `<svg class="msim-icon" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${ICONS[name]||ICONS.meta}</svg>`;}
  function campusIcon(c){const p=c?.profile||'';if(/technology|quantitative/.test(p))return 'research';if(/business/.test(p))return 'career';if(/policy|economics/.test(p))return 'book';if(/behavioral/.test(p))return 'people';if(/interdisciplinary/.test(p))return 'cross_disciplinary';return 'building';}
  function campusById(id){return (root.MSIM_INSTITUTION_CATALOG||[]).find(x=>x.id===id)||null;}
  function campusPrograms(campus){const families=campus?.msimProfile?.programFamilies||[];return PROGRAMS.filter(p=>families.includes(p.family));}
  function campusDisplayName(campus){return campus?.name||'';}
  function renderCampusPreview(id){const campus=campusById(id);const target=document.getElementById('campusSummary');if(!target||!campus)return;const m=campus.msimProfile||{};target.innerHTML=`<div class="campus-preview"><div class="campus-mark">${lineIcon(campusIcon(campus),25)}</div><div style="min-width:0"><b>${esc(campusDisplayName(campus))}</b><div class="muted" style="font-size:11px">${esc(m.tagline||campus.profile||'BSIM legacy campus')}</div><div class="campus-metrics"><span class="campus-metric">Research ${m.researchAccess||0}</span><span class="campus-metric">Industry ${m.industryAccess||0}</span><span class="campus-metric">Tuition ×${Number(m.tuitionIndex||1).toFixed(2)}</span><span class="campus-metric">Living $${Number(m.livingCostMonthly||0).toLocaleString()}/mo</span></div></div></div>`;}
  function syncProgramsForCampus(id){const campus=campusById(id);const select=document.getElementById('programSelect');if(!select||!campus)return;const current=select.value;const list=campusPrograms(campus);if(!list.length){select.innerHTML='<option value="">该校园暂未配置硕士项目</option>';select.disabled=true;setCampusStatus(false,`${campusDisplayName(campus)} 暂未配置可选硕士项目，请检查校园项目数据。`);return;}select.disabled=false;select.innerHTML=list.map(p=>`<option value="${p.id}">${esc(p.name)} · ${p.credits} credits</option>`).join('');select.value=list.some(p=>p.id===current)?current:list[0].id;root.updateDurations?.();renderCampusPreview(id);}
  function setCampusStatus(ok,message){const status=document.getElementById('campusLoadStatus');if(!status)return;status.hidden=false;status.className=ok?'note campus-ok':'note campus-error';status.textContent=message;}
  function populateCampusSelect(){const select=document.getElementById('universitySelect');if(!select)return false;const campuses=(root.MSIM_INSTITUTION_CATALOG||[]).filter(x=>x.kind==='legacy_playable_campus'&&x.selectableForEnrollment);if(campuses.length!==16){select.innerHTML='<option value="">BSIM 校园目录加载失败</option>';select.disabled=true;setCampusStatus(false,`校园目录应有16所可选大学，当前加载${campuses.length}所。请下载完整工程，或打开独立版 index.html。`);console.error('MSIM expected 16 BSIM campuses; got',campuses.length);return false;}select.disabled=false;select.innerHTML=campuses.map(c=>`<option value="${c.id}">${esc(campusDisplayName(c))}</option>`).join('');const preferred='bsim-campus-northbridge-institute-of-technology';select.value=campuses.some(c=>c.id===preferred)?preferred:campuses[0].id;syncProgramsForCampus(select.value);setCampusStatus(true,'已成功加载 BSIM 的全部16所校园。选择大学后，硕士项目列表会自动筛选。');return true;}
  const formGrid = document.querySelector('#setupScreen .form-grid');
  if (formGrid && !document.getElementById('achievementHuntSelect')) {
    formGrid.insertAdjacentHTML('afterend', `<div class="field" style="margin-top:12px"><label>长期挑战 / Achievement Hunt</label><select id="achievementHuntSelect"><option value="">自由探索 · No Hunt</option><option value="quant_to_academia">Quant-to-Academia</option><option value="cross_disciplinary">Cross-Disciplinary Scholar</option><option value="teaching_scholar">Teaching Scholar</option><option value="industry_launch">Industry Launch</option><option value="balanced_graduate">Balanced Graduate</option><option value="global_explorer">Global Explorer</option><option value="campus_connector">Campus Connector</option></select><small class="muted">挑战只追踪目标，不会提高 GPA、招聘或录取概率。</small></div>`);
  }

  const sidebar = document.querySelector('#gameScreen .sidebar');
  if (sidebar && !sidebar.querySelector('[data-tab="quests"]')) {
    sidebar.insertAdjacentHTML('beforeend', `<button class="navbtn" data-tab="quests" onclick="showTab('quests')"><span class="navicon">${lineIcon('meta')}</span>Quest Board</button><button class="navbtn" data-tab="achievements" onclick="showTab('achievements')"><span class="navicon">${lineIcon('academic')}</span>Achievements</button><button class="navbtn" data-tab="institutions" onclick="showTab('institutions')"><span class="navicon">${lineIcon('building')}</span>Universities</button><button class="navbtn" data-tab="community" onclick="showTab('community')"><span class="navicon">${lineIcon('community')}</span>Campus & Cohort</button>`);
  }
  const main = document.querySelector('#gameScreen .main');
  if (main && !document.getElementById('tab-quests')) {
    main.insertAdjacentHTML('beforeend', `<section class="panel" id="tab-calendar"></section><section class="panel" id="tab-quests"></section><section class="panel" id="tab-achievements"></section><section class="panel" id="tab-institutions"></section><section class="panel" id="tab-community"></section>`);
  }
  populateCampusSelect();
  // Simplified experience: no generated avatar picker or preview.
  style.textContent += '.avatar-setup,.avatar-card,.avatar-inline{display:none!important}.navbtn[data-tab="calendar"],#tab-calendar{display:none!important}';

  function syncCalendar(state){if(!state)return null;const terms=typeof termPlan==='function'?termPlan(state.duration):[];const courses=typeof COURSES!=='undefined'?COURSES:[];return Calendar.sync(state,terms,courses);}
  function ensureState() {
    if (!S) return null;
    Awards.ensureRun(S);
    S.avatar = Avatar.ensure(S.avatar,S.seed);
    const legacyDefault=campusById('bsim-campus-northbridge-institute-of-technology')||(root.MSIM_INSTITUTION_CATALOG||[])[0];
    if(!S.institutionId&&legacyDefault){S.institutionId=legacyDefault.id;S.institutionName=legacyDefault.name;S.campusProfile={...(legacyDefault.msimProfile||{})};}
    const currentCampus=campusById(S.institutionId);if(currentCampus){S.institutionName=currentCampus.name;S.campusProfile={...(currentCampus.msimProfile||S.campusProfile||{})};}
    S.meta.events ||= {};
    S.questState ||= {active:[],completed:[],campaign:null};
    Cohort.ensure(S,PROGRAMS);
    Calendar.ensure(S);
    syncCalendar(S);
    S.achievementHunt ||= document.getElementById('achievementHuntSelect')?.value || '';
    return S;
  }
  function countAccepted(type) {
    const s=S; if(!s)return 0;
    const app=(s.applications||[]).filter(x=>x.type===type&&x.accepted).length;
    const jobs=(s.jobs||[]).filter(x=>x.type===type).length;
    return Math.max(app,jobs);
  }
  function metricsFor(s) {
    if(!s)return {};
    const earned=new Set((s.completed||[]).filter(x=>x.earned).map(x=>x.courseId));
    const bridgeCourses=(s.completed||[]).filter(x=>x.earned&&x.degreeCategory==='bridge');
    const bridgeCredits=bridgeCourses.reduce((sum,x)=>sum+(getCourse(x.courseId)?.credits||0),0);
    const outreach=s.outreach||[];
    const contacted=outreach.filter(x=>x.contacted||['Contacted','Responded'].includes(x.stage));
    const uniqueFacultyContacts=new Set(contacted.map(x=>x.prof).filter(Boolean)).size;
    const applications=s.applications||[];
    const jobs=s.jobs||[];
    const refs=s.references||[];
    const outputs=s.outputs||[];
    const financeApps=applications.filter(x=>/finance/i.test(x.title||''));
    const financePredocApps=financeApps.filter(x=>x.type==='Predoc');
    const financePredocOffers=financePredocApps.filter(x=>x.status==='Offer'||x.accepted);
    const financePhdApps=financeApps.filter(x=>x.type==='PhD');
    const raApps=applications.filter(x=>x.type==='RA'&&x.accepted).length;
    const taApps=applications.filter(x=>x.type==='TA'&&x.accepted).length;
    const graderApps=applications.filter(x=>x.type==='Grader'&&x.accepted).length;
    const raAppointments=Math.max(raApps,jobs.filter(x=>x.type==='RA').length);
    const taAppointments=Math.max(taApps,jobs.filter(x=>x.type==='TA').length);
    const graderAppointments=Math.max(graderApps,jobs.filter(x=>x.type==='Grader').length);
    const g=gpa();
    const audit=degreeAudit();
    const financeCourseIds=['FIN510','FIN520','FIN530','FIN540','FIN550','FIN560','FIN570','ECON560','BUS520'];
    const quantCourseIds=['QNT510','MATH510','STAT530','MATH520'];
    const financeBridge=financeCourseIds.some(id=>earned.has(id))&&quantCourseIds.some(id=>earned.has(id))&&(outputs.length>0||s.researchMonths>=2);
    const isFinanceRA=jobs.some(x=>x.type==='RA'&&/finance|corporate|asset pricing/i.test(`${x.title||''} ${x.id||''}`));
    const industryTypes=new Set(applications.filter(x=>x.type==='Industry').map(x=>x.title?.split(' ')[0]||'industry'));
    const meta=s.meta||{}, events=meta.events||{};
    const ledger=Awards.getLedger();
    const cohortMetrics=Cohort.metrics(s);
    const calendarStats=Calendar.stats(s);
    const financePredocOffer=financePredocOffers.length>0;
    const predocOffers=Math.max(Number(s.predocOffers)||0,applications.filter(x=>x.type==='Predoc'&&(x.status==='Offer'||x.accepted)).length);
    const phdOffers=Math.max(Number(s.phdOffers)||0,applications.filter(x=>x.type==='PhD'&&(x.status==='Offer'||x.accepted)).length);
    const industryOffers=Math.max(Number(s.industryOffers)||0,applications.filter(x=>x.type==='Industry'&&(x.status==='Offer'||x.accepted)).length);
    const stress=Number(s.stress)||0, cash=Number(s.cash)||0, debt=Number(s.debt)||0;
    const metrics={
      coursesCompleted:earned.size,creditsEarned:creditsEarned(),gpa100:Math.round(g*100),coreComplete:audit.coreComplete?1:0,capstoneComplete:audit.capstoneComplete?1:0,
      graduated:s.graduated?1:0,graduatedOnTime:s.graduated&&Number(s.graduationMonth||s.month)<=Number(s.duration)?1:0,
      paperReads:outreach.reduce((sum,x)=>sum+(Number(x.read)||0),0),uniqueContacts:uniqueFacultyContacts,facultyDiscovery:(outreach.some(x=>(Number(x.read)||0)>0)&&contacted.length>0)?1:0,projectsStarted:(s.projects||[]).length,
      raAppointments,researchMonths:Number(s.researchMonths)||0,outputs:outputs.length,strongReferences:refs.filter(x=>/strong|excellent|outstanding/i.test(x.strength||'')).length,
      graderAppointments,taAppointments,teachingMonths:Number(s.teachingMonths)||0,communication:Number(s.skills?.communication)||0,leadership:Number(s.skills?.leadership)||0,
      teacherResearcher:raAppointments>0&&taAppointments>0?1:0,teachingDistinction:g>=3.5&&taAppointments>0?1:0,
      predocApplications:applications.filter(x=>x.type==='Predoc').length,predocOffers,phdApplications:applications.filter(x=>x.type==='PhD').length,phdOffers,
      references:refs.length,writingSample:s.writingSample?1:0,financeBridge:financeBridge?1:0,financeBridgeEvidence:financeBridge?1:0,
      industryApplications:applications.filter(x=>x.type==='Industry').length,industryOffers,network:Number(s.network)||0,experienceMonths:Number(s.experienceMonths)||0,
      careerSectors:industryTypes.size,applications:applications.length,preparation:Number(s.preparation)||0,
      restActions:Number(events.restActions)||0,lowStress:stress<=30&&Number(events.restActions||0)>=3?1:0,lowStress45:stress<=45?1:0,energy:Number(s.energy)||0,cashReserveMonths:Number(events.cashReserveMonths)||0,
      cash,debt,debtFreeGraduate:s.graduated&&debt<=0?1:0,financialResilience:Number(events.positiveCashMonths)>=3&&debt<=0?1:0,stressAtMost40:stress<=40?1:0,
      balancedGraduate:s.graduated&&g>=3&&stress<=45&&cash>=0?1:0,positiveCash:cash>0?1:0,positiveCashMonths:Number(events.positiveCashMonths)||0,
      seminars:Number(s.seminars)||0,socialActions:Number(events.socialActions)||0,monthsAdvanced:Math.max(0,(Number(s.month)||1)-1),
      bridgeCredits,financeBridgeCourses:financeCourseIds.filter(id=>earned.has(id)).length,
      mfeFinancePredoc:s.programId==='MFE'&&financePredocOffer?1:0,mengFinanceRA:s.programId==='MENG'&&isFinanceRA?1:0,
      mfeFinanceRA:s.programId==='MFE'&&isFinanceRA?1:0,mimResearchOutput:s.programId==='MIM'&&outputs.length>0?1:0,
      econFinancePredoc:s.programId==='MSECON'&&financePredocOffer?1:0,crossFieldOutput:(typeof isCrossDisciplinary==='function'&&isCrossDisciplinary()&&outputs.length>0)?1:0,
      openPathway:financeBridge&&(predocOffers>0||industryOffers>0)?1:0,
      firstRun:ledger.runs.some(x=>x.graduated)?1:0,completedRuns:ledger.runs.filter(x=>x.graduated).length,
      distinctPrograms:new Set(ledger.runs.map(x=>x.programId).concat([s.programId])).size,
      distinctGoals:new Set(ledger.runs.map(x=>x.goal).concat([s.goal])).size,
      questsCompleted:ledger.quests.length,unlockedAchievements:ledger.unlocked.length,
      avatarRerolls:Number(events.avatarRerolls)||0,
      quantFoundation:s.programId==='MFE'&&(Number(s.skills?.quantitative)||0)>=68&&(Number(s.skills?.programming)||0)>=50&&(earned.has('QNT510')||earned.has('MATH510'))?1:0,
      economicsCourses:['ECON510','ECON520','ECON530','ECON540','ECON560'].filter(id=>earned.has(id)).length,
      financePredocApplications:financePredocApps.length,financePredocOffer:financePredocOffer?1:0,financePhdApplication:financePhdApps.length?1:0,
      managementPhdApplications:applications.filter(x=>x.type==='PhD'&&/management/i.test(x.title||'')).length,
      predocReadiness:(Number(s.researchMonths)>=2&&refs.length>=1)?1:0,
      crossPredoc:(financeBridge&&predocOffers>0)?1:0,
      balancedMonths:Number(events.balancedMonths)||0,
      experienceEvidence:Number(s.experienceMonths)||0,
      peerContacts:cohortMetrics.peerContacts||0, friends:cohortMetrics.friends||0, peerFriends:cohortMetrics.peerFriends||0, studyGroups:cohortMetrics.studyGroups||0,
      clubsJoined:cohortMetrics.clubsJoined||0, clubLeadership:cohortMetrics.clubLeadership||0, alumniContacts:cohortMetrics.alumniContacts||0,
      uniqueConnections:cohortMetrics.uniqueConnections||0, collaborationOutputs:cohortMetrics.collaborationOutputs||0,
      campusEvents:cohortMetrics.campusEvents||0, alumniReferrals:(s.cohort?.referrals||[]).length,
      calendarEventsAttended:(calendarStats.eventsAttended||0)+(calendarStats.personalEventsAttended||0),calendarTasksCreated:calendarStats.tasksCreated||0,calendarTasksCompleted:calendarStats.tasksCompleted||0,calendarOnTimeCompletions:calendarStats.onTimeCompletions||0,calendarMissedTasks:calendarStats.missedTasks||0,calendarPersonalEventsCreated:calendarStats.personalEventsCreated||0,calendarSeminarsAttended:calendarStats.seminarsAttended||0,calendarActiveMonths:calendarStats.activeMonths||0,calendarPerfectMonths:calendarStats.perfectMonths||0,calendarRecovery:(calendarStats.missedTasks>0&&(calendarStats.tasksCompleted||0)>=5)?1:0,calendarCleanGraduate:s.graduated&&(calendarStats.tasksCreated||0)>=3&&(calendarStats.missedTasks||0)===0?1:0
    };
    return metrics;
  }
  function renderAvatarCard() {
    ensureState(); const a=S.avatar; const frames=Awards.availableFrames();
    const frameOptions=frames.map(f=>`<button class="avatar-frame-option ${a.frame===f?'active':''}" onclick="MSIM_UI.setFrame('${f}')">${f==='none'?'Default':f}</button>`).join('');
    return `<div class="avatar-card"><div class="avatar-large">${Avatar.svg(a,{size:112,id:'profile'})}</div><div style="flex:1;min-width:0"><div class="eyebrow">Your identity</div><h3 style="margin:3px 0">${esc(S.name)}</h3><p class="muted" style="font-size:11px;margin:0">头像由本地程序生成；相同种子在不同设备和周目中可复现。</p><div class="avatar-controls"><button class="btn small" onclick="MSIM_UI.rerollPlayer('all')">Randomize</button><button class="btn small" onclick="MSIM_UI.rerollPlayer('hair')">Hair</button><button class="btn small" onclick="MSIM_UI.rerollPlayer('outfit')">Outfit</button><button class="btn small" onclick="MSIM_UI.rerollPlayer('accessory')">Accessory</button><button class="btn small" onclick="MSIM_UI.rerollPlayer('face')">Face</button><button class="btn small" onclick="MSIM_UI.rerollPlayer('background')">Background</button></div><div class="avatar-picker" style="margin-top:8px">${frameOptions}</div></div></div>`;
  }
  function achievementIcon(def) { return lineIcon(def.category||'meta',23); }
  function renderAchievements() {
    const metrics=metricsFor(S), items=Awards.progress(S,metrics), ledger=Awards.getLedger(), summary=Awards.summary(S);
    const categories=[['all','全部'],['unlocked','永久收藏'],['this_run','本周目'],['academic','学业'],['research','研究'],['teaching','教学'],['pathways','学术发展'],['career','职业'],['wellbeing','生活'],['campus','校园'],['cross_disciplinary','跨专业'],['meta','收藏']];
    let filtered=items.filter(x=>achievementFilter==='all'||(achievementFilter==='unlocked'?x.everUnlocked:achievementFilter==='this_run'?x.unlocked:x.category===achievementFilter));
    const q=achievementSearch.trim().toLowerCase();
    if(q)filtered=filtered.filter(x=>`${x.title} ${x.description} ${x.category} ${x.tier}`.toLowerCase().includes(q));
    if(achievementSort==='near')filtered.sort((a,b)=>b.percent-a.percent||a.points-b.points);
    else if(achievementSort==='points')filtered.sort((a,b)=>b.points-a.points||b.percent-a.percent);
    else if(achievementSort==='name')filtered.sort((a,b)=>a.title.localeCompare(b.title));
    else filtered.sort((a,b)=>(Number(b.everUnlocked)-Number(a.everUnlocked))||(Number(b.unlocked)-Number(a.unlocked))||b.percent-a.percent||a.points-b.points);
    const visible=filtered.filter(x=>!x.hidden||x.everUnlocked);
    const hunt=S.achievementHunt||'';
    const huntNames={quant_to_academia:'Quant-to-Academia',cross_disciplinary:'Cross-Disciplinary Scholar',teaching_scholar:'Teaching Scholar',industry_launch:'Industry Launch',balanced_graduate:'Balanced Graduate',global_explorer:'Global Explorer',campus_connector:'Campus Connector'};
    const unlockedRecent=[...(ledger.runUnlocks||[]).filter(x=>x.runId===S.meta.runId),...ledger.unlocked.filter(x=>x.scope==='account')].sort((a,b)=>(b.unlockedAt||0)-(a.unlockedAt||0)).slice(0,6);
    const tierCounts=['Bronze','Silver','Gold','Platinum'].map(t=>({tier:t,count:ledger.unlocked.filter(x=>x.tier===t).length}));
    const categoryProgress=[...new Set(items.map(x=>x.category))].map(category=>{const group=items.filter(x=>x.category===category),done=group.filter(x=>x.everUnlocked).length;return {category,done,total:group.length,pct:Math.round(done/Math.max(1,group.length)*100)}}).sort((a,b)=>b.pct-a.pct||a.category.localeCompare(b.category));
    return `<div class="section-head"><div><div class="eyebrow">Persistent Achievement Hall</div><h2>成就收藏</h2><p>本周目成就可在不同周目重复记录；永久收藏与成就点数只按首次解锁计算。</p></div><span class="pill gold">${summary.points} Achievement Points</span></div>
      <div class="achievement-summary"><div class="achievement-stat"><b>${summary.unlocked}/${summary.total}</b><small>永久收藏</small></div><div class="achievement-stat"><b>${summary.runUnlocked}</b><small>本周目解锁</small></div><div class="achievement-stat"><b>${summary.points}</b><small>累计点数</small></div><div class="achievement-stat"><b>${summary.completedRuns}</b><small>完成学位周目</small></div><div class="achievement-stat"><b>${summary.quests}</b><small>累计Quest</small></div></div>
      <div class="card"><div class="row"><div><h3 style="margin:0">Achievement Collection</h3><p class="muted" style="font-size:11px;margin:4px 0">首次解锁获得收藏点数；再次完成单局成就会记录新的周目徽章，但不会重复刷点数。</p></div><span class="pill blue">${Math.round(summary.unlocked/Math.max(1,summary.total)*100)}% collected</span></div><div class="achievement-summary" style="grid-template-columns:repeat(4,minmax(0,1fr));margin:12px 0 0">${tierCounts.map(x=>`<div class="achievement-stat"><b>${x.count}</b><small>${x.tier}</small></div>`).join('')}</div></div><div class="achievement-category-progress" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px">${categoryProgress.map(x=>`<div><div class="row"><small>${esc(x.category.replaceAll('_',' '))}</small><small>${x.done}/${x.total}</small></div><div class="quest-progress"><i style="width:${x.pct}%"></i></div></div>`).join('')}</div>
      <div class="card"><div class="row"><div><h3 style="margin:0">Achievement Hunt</h3><p class="muted" style="font-size:11px;margin:4px 0">${hunt?`当前挑战：${huntNames[hunt]||hunt}`:'当前未选择长期挑战。'}</p></div><span class="pill blue">Meta Goals</span></div><p class="muted" style="font-size:11px">Hunt 追踪长期目标，不提供 GPA、招聘或录取概率加成。</p>${hunt?huntMarkup(hunt,metrics):'<div class="empty">下一局可以在角色创建时选择 Achievement Hunt。</div>'}</div>
      <div class="tabs">${categories.map(([id,label])=>`<button class="tab ${achievementFilter===id?'active':''}" onclick="MSIM_UI.filterAchievements('${id}')">${label}</button>`).join('')}</div>
      <div class="achievement-tools"><input id="achievementSearchInput" value="${esc(achievementSearch)}" placeholder="搜索成就名称、说明或类别" onkeydown="if(event.key==='Enter')MSIM_UI.searchAchievements(this.value)"><button class="btn small" onclick="MSIM_UI.searchAchievements(document.getElementById('achievementSearchInput').value)">Search</button><select onchange="MSIM_UI.sortAchievements(this.value)"><option value="recommended" ${achievementSort==='recommended'?'selected':''}>推荐排序</option><option value="near" ${achievementSort==='near'?'selected':''}>最接近完成</option><option value="points" ${achievementSort==='points'?'selected':''}>点数最高</option><option value="name" ${achievementSort==='name'?'selected':''}>名称 A–Z</option></select></div>
      <div class="achievement-grid">${visible.map(x=>{const scope=x.scope==='account'?'永久成就':'单局成就';const stateLabel=x.unlocked?'本周目已解锁':x.everUnlocked?'曾在其他周目解锁':'尚未解锁';const title=x.hidden&&!x.unlocked?'Hidden Achievement':x.title;const desc=x.hidden&&!x.unlocked?'完成特殊条件以揭晓。':x.description;const progressText=x.unlocked?'Completed':`${Math.min(x.value,x.target)} / ${x.target}`;return `<article class="achievement-card ${x.unlocked?'unlocked':'locked'}"><div class="achievement-icon">${x.unlocked?achievementIcon(x):lineIcon('lock',23)}</div><div style="min-width:0;flex:1"><div class="row"><h4>${esc(title)}</h4><span class="achievement-tier">${esc(x.tier)}</span></div><p>${esc(desc)}</p><div class="achievement-meta"><span class="pill ${x.unlocked?'gold':''}">${x.points} pts</span><span class="pill">${scope}</span>${x.reward?`<span class="pill">Cosmetic</span>`:''}</div><div class="quest-progress"><i style="width:${x.percent}%"></i></div><div class="achievement-progress-text"><span>${progressText}</span><span>${x.runCount?`本成就累计 ${x.runCount} 局`:stateLabel}</span></div>${x.everUnlocked&&!x.unlocked?'<div class="achievement-detail"><small>已永久收藏 · 本周目可再次挑战</small></div>':''}</div></article>`}).join('')||'<div class="empty">当前筛选下没有成就。</div>'}</div>
      <div class="section-head"><div><h2>最近解锁</h2><p>显示本周目和永久成就记录。</p></div><div class="top-actions"><button class="btn small" onclick="MSIM_UI.exportHall()">Export Hall</button><button class="btn small" onclick="document.getElementById('achievementImport').click()">Import Hall</button><input id="achievementImport" type="file" accept="application/json" hidden onchange="MSIM_UI.importHall(this)"></div></div><div class="card">${unlockedRecent.length?unlockedRecent.map(x=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line)"><div><b>${esc(x.title)}</b><small class="muted" style="display:block">${x.scope==='account'?'永久成就':'本周目'} · ${x.runId===S.meta.runId?'当前周目':'历史记录'}</small></div><span class="pill gold">+${x.pointsAwarded===0?'0':x.points} pts</span></div>`).join(''):'<div class="empty">还没有解锁成就，开始你的第一局吧。</div>'}</div>`;
  }
  function huntMarkup(id,m) {
    const groups={
      quant_to_academia:[['quantFoundation','数量基础'],['researchMonths','研究经历'],['financePredocOffer','Finance Predoc Offer'],['financePhdApplication','Finance PhD申请']],
      cross_disciplinary:[['bridgeCredits','桥接学分'],['crossFieldOutput','跨领域研究成果'],['openPathway','跨领域机会']],
      teaching_scholar:[['taAppointments','TA聘用'],['teachingMonths','教学月份'],['teachingDistinction','教学表现']],
      industry_launch:[['industryApplications','行业申请'],['experienceMonths','行业经历'],['industryOffers','行业Offer']],
      balanced_graduate:[['gpa100','GPA（目标300）'],['lowStress45','压力控制'],['positiveCash','正现金余额'],['graduated','完成毕业']],
      global_explorer:[['seminars','学术研讨会'],['uniqueContacts','教授联系'],['socialActions','校园社交']],
      campus_connector:[['peerContacts','同学联系'],['clubsJoined','加入社团'],['alumniReferrals','校友引荐'],['friends','稳定友谊']]
    };
    return `<div class="list">${(groups[id]||[]).map(([key,label])=>{const v=Number(m[key]||0),t=key==='gpa100'?300:key==='bridgeCredits'?6:key==='researchMonths'?3:key==='seminars'?5:key==='uniqueContacts'?3:key==='socialActions'?5:key==='peerContacts'?3:key==='friends'?3:key==='campusEvents'?3:1;return `<div><div class="row"><span>${label}</span><b>${Math.min(v,t)} / ${t}</b></div><div class="bar"><i style="width:${Math.min(100,v/t*100)}%"></i></div></div>`}).join('')}</div>`;
  }
  function eventCategoryLabel(category){return ({academic:'学业',research:'研究',career:'职业',campus:'校园',personal:'个人',finance:'财务',teaching:'教学'})[category]||category;}
  function eventStatusLabel(status){return ({upcoming:'待进行',completed:'已完成',missed:'已错过',past:'已过期',cancelled:'已取消'})[status]||status;}
  function renderCalendarEvent(event){
    const action=event.status==='upcoming'&&(Number(event.month)===Number(S.month)||(event.kind==='task'&&Number(event.month)>Number(S.month)));
    const personalEventAction=action&&event.kind==='personal_event'&&Number(event.month)===Number(S.month);
    let button='';
    if(action&&event.actionType==='academics')button=`<button class="btn small" onclick="showTab('academics')">Open Academics</button>`;
    else if(action&&event.actionType)button=`<button class="btn small primary" onclick="MSIM_UI.calendarAttend('${event.id}')">${esc(event.actionLabel||'Attend')}</button>`;
    else if(action&&event.kind==='task')button=`<button class="btn small primary" onclick="MSIM_UI.calendarComplete('${event.id}')">Complete · 1 AP</button>`;
    else if(personalEventAction)button=`<button class="btn small" onclick="MSIM_UI.calendarComplete('${event.id}')">Mark attended · 1 AP</button>`;
    return `<article class="calendar-event"><div class="row"><h4>${esc(event.title)}</h4><span class="pill ${event.status==='completed'?'green':event.status==='missed'?'red':''}">${globalThis.MSIM_I18N?.formatDay?.(event.day)||`Day ${event.day}`} · ${eventStatusLabel(event.status)}</span></div><p>${esc(event.description||'')}</p><div class="event-meta"><span class="pill">${eventCategoryLabel(event.category)}</span><span class="pill">${event.kind==='task'?'个人待办':event.kind==='activity'?'校园活动':event.kind==='personal_event'?'个人活动':'提醒'}</span>${event.priority==='high'?'<span class="pill gold">重要</span>':''}${button}</div></article>`;
  }
  function renderCampusCalendar(){
    ensureState();syncCalendar(S);
    const maxMonth=(Number(S.duration)||12)+(Number(S.extensionMonths)||0);
    if(!selectedCalendarMonth)selectedCalendarMonth=Number(S.month)||1;
    selectedCalendarMonth=clampUi(selectedCalendarMonth,1,maxMonth);
    const grid=Calendar.monthGrid(S,selectedCalendarMonth),all=Calendar.list(S,selectedCalendarMonth,'all');
    const filtered=all.filter(x=>calendarFilter==='all'||x.category===calendarFilter);
    const stats=Calendar.stats(S),selectedDay=clampUi(selectedCalendarDay||((selectedCalendarMonth===S.month)?Math.min(15,grid.days):1),1,grid.days);
    const dayEvents=filtered.filter(x=>x.day===selectedDay);
    const dayCells=[...Array(grid.offset).fill(null),...Array.from({length:grid.days},(_,i)=>i+1)];
    const cells=dayCells.map(day=>{if(day===null)return '<div class="calendar-day empty"></div>';const items=filtered.filter(x=>x.day===day);const current=selectedCalendarMonth===S.month&&day===1;return `<button class="calendar-day ${selectedDay===day?'selected':''} ${current?'today':''}" onclick="MSIM_UI.selectCalendarDay(${day})"><span class="day-number">${day}</span><div class="day-events">${items.slice(0,3).map(x=>`<span class="calendar-chip ${esc(x.category)} ${x.status==='missed'?'missed':''}">${esc(x.title)}</span>`).join('')}${items.length>3?`<small class="muted">+${items.length-3}</small>`:''}</div></button>`}).join('');
    const monthOptions=Array.from({length:maxMonth},(_,i)=>i+1).map(m=>`<option value="${m}" ${m===selectedCalendarMonth?'selected':''}>M${m} · ${Calendar.monthLabel(S,m)}</option>`).join('');
    const categories=[['all','全部'],['academic','学业'],['research','研究'],['teaching','教学'],['career','职业'],['campus','校园'],['personal','个人'],['finance','财务']];
    const upcoming=Calendar.all(S).filter(x=>x.status==='upcoming'&&x.month>=S.month&&(calendarFilter==='all'||x.category===calendarFilter)).sort((a,b)=>a.month-b.month||a.day-b.day).slice(0,5);
    return `<div class="section-head"><div><div class="eyebrow">Campus Calendar</div><h2>校园日历与个人安排</h2><p>${esc(S.institutionName||'BSIM Campus')} · ${esc(getProgram().name)} · 当前 M${S.month}/${S.duration}</p></div><span class="pill green">${stats.upcoming} upcoming</span></div>
      <div class="calendar-stat-grid"><div class="calendar-stat"><b>${all.length}</b><small>本月事件</small></div><div class="calendar-stat"><b>${all.filter(x=>x.status==='upcoming').length}</b><small>待进行</small></div><div class="calendar-stat"><b>${stats.tasksCompleted||0}</b><small>已完成待办</small></div><div class="calendar-stat"><b>${stats.missedTasks||0}</b><small>错过待办</small></div></div>
      <div class="calendar-toolbar"><button class="btn small" onclick="MSIM_UI.shiftCalendarMonth(-1)" ${selectedCalendarMonth<=1?'disabled':''}>←</button><select onchange="MSIM_UI.setCalendarMonth(Number(this.value))">${monthOptions}</select><button class="btn small" onclick="MSIM_UI.shiftCalendarMonth(1)" ${selectedCalendarMonth>=maxMonth?'disabled':''}>→</button><button class="btn small soft" onclick="MSIM_UI.calendarToday()">回到当前月</button><span class="spacer"></span><span class="pill">${grid.monthName} ${grid.year}</span></div>
      <div class="tabs">${categories.map(([id,label])=>`<button class="tab ${calendarFilter===id?'active':''}" onclick="MSIM_UI.filterCalendar('${id}')">${label}</button>`).join('')}</div>
      <div class="calendar-layout"><div class="card"><div class="calendar-grid">${WEEKDAYS.map(x=>`<div class="calendar-weekday">${x}</div>`).join('')}${cells}</div><p class="muted" style="font-size:10px;margin:10px 0 0">点击日期查看当天安排。颜色区分学业、研究、职业、校园、个人和财务事件。日历仅用于游戏内规划。</p></div><div class="card"><div class="section-head" style="margin:0 0 8px"><div><h3 style="margin:0">${grid.monthName} ${selectedDay}</h3><p>当日安排 · ${dayEvents.length} 项</p></div></div>${dayEvents.map(renderCalendarEvent).join('')||'<div class="empty">这一天没有安排。可以在下方添加个人日程。</div>'}</div></div>
      <div class="section-head"><div><h2>Upcoming · 接下来</h2><p>未来最接近的五项日程。</p></div></div><div class="grid two">${upcoming.map(x=>`<div class="calendar-event"><div class="row"><h4>${esc(x.title)}</h4><span class="pill">M${x.month} · ${x.day}日</span></div><p>${esc(x.description||'')}</p><small class="muted">${eventCategoryLabel(x.category)}</small></div>`).join('')||'<div class="empty">没有待处理的日程。</div>'}</div>
      <div class="section-head"><div><h2>添加个人日程</h2><p>把自己的作业、申请截止日、Coffee Chat、旅行或生活安排加入日历。</p></div></div><div class="card calendar-add-form"><input id="calendarNewTitle" maxlength="80" placeholder="标题，例如：Finance Predoc application deadline"><select id="calendarNewKind"><option value="task">待办任务</option><option value="personal_event">个人活动 / 预约</option></select><select id="calendarNewMonth">${monthOptions}</select><input id="calendarNewDay" type="number" min="1" max="31" value="20" aria-label="日期"><select id="calendarNewCategory"><option value="personal">个人</option><option value="academic">学业</option><option value="research">研究</option><option value="teaching">教学</option><option value="career">职业</option><option value="campus">校园</option><option value="finance">财务</option></select><textarea id="calendarNewDescription" maxlength="240" placeholder="备注（可选）"></textarea><div class="form-actions"><button class="btn primary" onclick="MSIM_UI.addCalendarItem()">Add to Calendar</button></div></div>`;
  }
  function renderQuests() {
    const metrics=metricsFor(S), list=Quests.list(S,metrics), active=list.filter(x=>x.active), completed=list.filter(x=>x.completed);
    const summary=Quests.summary(S);
    const cats=[['all','全部'],['academic','学业'],['research','研究'],['teaching','教学'],['career','职业'],['transition','学术转型'],['campus','校园'],['life','生活']];
    const available=list.filter(x=>!x.active&&!x.completed&&(questFilter==='all'||x.category===questFilter));
    const campaign=Quests.campaignProgress(S,metrics),campaigns=Quests.campaigns();
    const campaignCards=campaigns.map(c=>{const archived=(S.questState?.campaignArchive||[]).filter(x=>x.id===c.id&&x.completed).length;const current=campaign?.id===c.id;return `<article class="quest-card ${current?'active':''}"><div class="row"><b>${esc(c.title)}</b><span class="pill blue">Campaign</span></div><p>${esc(c.description)}</p><div class="row"><small>${c.stages.length} stages</small><small>${archived?`本周目完成 ${archived} 次`:'尚未完成'}</small></div><button class="btn small ${current?'soft':'primary'}" onclick="MSIM_UI.startCampaign('${c.id}')" ${current||campaign&&!campaign.completed?'disabled':''}>${current?'当前进行中':campaign&&!campaign.completed?'先完成当前Campaign':'Start Campaign'}</button></article>`;}).join('');
    const activeCards=active.map(q=>{const r=q.activeRecord||{};const remaining=r.deadlineMonth?Math.max(0,r.deadlineMonth-Number(S.month)+1):null;return `<article class="quest-card active"><div class="row"><b>${esc(q.title)}</b><span class="pill">${esc(q.category)}</span></div><p>${esc(q.description)}</p><div class="row"><small>${Math.round(q.percent)}% · ${q.conditions?.map(x=>`${x.value}/${x.target}`).join(' · ')||`${q.value}/${q.target}`}</small><small>${remaining===null?'无期限':remaining>0?`剩余 ${remaining} 月`:'即将过期'}</small></div><div class="quest-progress"><i style="width:${q.percent}%"></i></div><div class="row"><small>接受于 M${r.acceptedAt||1}</small><button class="btn small" onclick="MSIM_UI.abandonQuest('${q.id}')">放弃任务</button></div></article>`;}).join('');
    const completedCards=completed.slice().reverse().slice(0,12).map(q=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>✓ ${esc(q.title)} <small class="muted">M${q.completedAt||'—'}</small></span><span class="pill green">+${q.points} pts</span></div>`).join('');
    const availableCards=available.map(q=>`<article class="quest-card"><div class="row"><b>${esc(q.title)}</b><span class="pill">${esc(q.difficulty)}</span></div><p>${esc(q.description)}</p><div class="row"><small>${q.suggestedMonths||'—'}个月建议时长</small><small>+${q.points} Quest Points</small></div>${q.prerequisites?.length?`<small class="muted">前置任务：${q.prerequisites.map(esc).join('、')}</small>`:''}<button class="btn small primary" onclick="MSIM_UI.acceptQuest('${q.id}')" ${!q.eligible||active.length>=Quests.MAX_ACTIVE?'disabled':''}>${q.eligible?'接受任务':esc(q.lockedReason||'暂不可接受')}</button></article>`).join('');
    const campaignPanel=campaign?`<div class="callout success"><div class="row"><b>${esc(campaign.title)}</b><button class="btn small" onclick="MSIM_UI.abandonCampaign()">放弃 Campaign</button></div><div class="quest-progress"><i style="width:${campaign.stages.length?campaign.stageIndex/campaign.stages.length*100:0}%"></i></div><small>阶段 ${campaign.stageIndex}/${campaign.stages.length}</small></div>${campaign.stages.map((st,i)=>`<div class="campaign-stage"><span class="stage-dot ${st.done?'done':''}">${st.done?'✓':i+1}</span><div><b>${esc(st.title)}</b><div class="muted">${esc(st.description)}</div>${!st.done?`<small class="muted">${st.checks.map(x=>`${x.complete?'✓':'○'} ${esc(x.metric)} ${x.value}/${x.target}`).join(' · ')}</small>`:''}</div></div>`).join('')}`:'<div class="empty">选择一条长期路线。每次只推进一个 Campaign，阶段会根据真实行动自动结算。</div>';
    return `<div class="section-head"><div><div class="eyebrow">Quest Board · Version 1.0</div><h2>任务中心</h2><p>短期目标、长期 Campaign 和跨专业挑战。任务进度由游戏行为自动记录。</p></div><span class="pill green">${summary.completed} completed</span></div>
      <div class="achievement-summary"><div class="achievement-stat"><b>${summary.active}/${Quests.MAX_ACTIVE}</b><small>进行中</small></div><div class="achievement-stat"><b>${summary.completed}</b><small>本周目完成</small></div><div class="achievement-stat"><b>${summary.expired}</b><small>过期</small></div><div class="achievement-stat"><b>${summary.points}</b><small>Quest Points</small></div><div class="achievement-stat"><b>${summary.campaignsCompleted}</b><small>Campaign 完成</small></div></div>
      <div class="grid two"><div class="card"><h3>Active Quests · ${active.length}/${Quests.MAX_ACTIVE}</h3>${activeCards||'<div class="empty">目前没有进行中的任务。可以从任务库选择，或抽取随机挑战。</div>'}</div><div class="card"><h3>Current Campaign</h3>${campaignPanel}</div></div>
      <div class="section-head"><div><h2>Campaign Library</h2><p>长期挑战支持不同的研究、教学、职业和跨专业路径。</p></div></div><div class="quest-grid">${campaignCards}</div>
      <div class="section-head"><div><h2>Quest Library</h2><p>最多同时进行3个任务。建议时长是挑战期限；过期任务会归档，不会抹除已获得的其他进度。</p></div><button class="btn primary" onclick="MSIM_UI.drawRandomQuest()" ${active.length>=Quests.MAX_ACTIVE||available.length===0?'disabled':''}>${lineIcon('dice')} 随机挑战</button></div><div class="tabs">${cats.map(([id,label])=>`<button class="tab ${questFilter===id?'active':''}" onclick="MSIM_UI.filterQuests('${id}')">${label}</button>`).join('')}</div><div class="quest-grid">${availableCards||'<div class="empty">当前分类没有可接受的任务，或尚未满足前置条件。</div>'}</div>
      <div class="section-head"><div><h2>Completed Quests</h2><p>最近完成的任务；完整记录保存在本周目档案。</p></div></div><div class="card">${completedCards||'<div class="empty">尚未完成 Quest。</div>'}</div>`;
  }
  function renderInstitutions() {
    const all=(root.MSIM_INSTITUTION_CATALOG||[]).filter(x=>x.kind==='legacy_playable_campus'&&x.selectableForEnrollment);
    const shortlist=S.institutionShortlist||[];
    const query=institutionSearch.trim().toLowerCase();
    const filtered=all.filter(x=>{
      const typeOk=institutionFilter==='all'||institutionFilter==='campus'||(institutionFilter==='shortlist'&&shortlist.includes(x.id));
      const m=x.msimProfile||{};
      const hay=[x.name,x.profile,m.tagline,(x.tags||[]).join(' '),m.programFamilies?.join(' ')].join(' ').toLowerCase();
      return typeOk&&(!query||hay.includes(query));
    });
    const current=S.institutionId||'bsim-campus-northbridge-institute-of-technology';
    return `<div class="section-head"><div><div class="eyebrow">BSIM Campus Network</div><h2>大学与校园</h2><p>完整继承 BSIM 1.6.0 的16所可玩虚构校园。硕士项目、学费、生活成本和研究资源采用 MSIM 独立规则。</p></div><span class="pill green">${all.length} campuses</span></div>
      <div class="achievement-summary"><div class="achievement-stat"><b>${all.length}</b><small>可选校园</small></div><div class="achievement-stat"><b>${shortlist.length}</b><small>我的关注</small></div><div class="achievement-stat"><b>${all.filter(x=>(x.msimProfile?.researchAccess||0)>=90).length}</b><small>高研究资源</small></div><div class="achievement-stat"><b>${all.filter(x=>(x.msimProfile?.industryAccess||0)>=90).length}</b><small>强行业网络</small></div><div class="achievement-stat"><b>${filtered.length}</b><small>当前结果</small></div></div>
      <div class="card"><div class="row" style="gap:8px;flex-wrap:wrap"><input id="institutionSearch" value="${esc(institutionSearch)}" placeholder="搜索大学、校园特色或专业方向" style="flex:1;min-width:180px;border:1px solid var(--line);border-radius:9px;padding:9px" onkeydown="if(event.key==='Enter')MSIM_UI.searchInstitutions(this.value)"><button class="btn primary" onclick="MSIM_UI.searchInstitutions(document.getElementById('institutionSearch').value)">Search</button></div><div class="tabs" style="margin-top:10px">${[['all','全部校园'],['shortlist','我的关注']].map(([id,label])=>`<button class="tab ${institutionFilter===id?'active':''}" onclick="MSIM_UI.filterInstitutions('${id}')">${label}</button>`).join('')}</div><p class="muted" style="font-size:11px">BSIM 的92所真实大学名称属于模拟教职招聘市场，不是可玩校园，因此不加入入学目录。外部 Predoc 雇主将放在独立的 Research Employer 数据库中。</p></div>
      <div class="quest-grid">${filtered.map(x=>{const m=x.msimProfile||{},saved=shortlist.includes(x.id),selected=current===x.id;const tags=(x.tags||[]).slice(0,4).map(t=>`<span class="pill">${esc(t.replaceAll('_',' '))}</span>`).join('');return `<article class="campus-card"><div class="campus-mark">${lineIcon(campusIcon(x),27)}</div><div style="min-width:0;flex:1"><div class="row"><h4>${esc(x.name)}</h4><span class="pill ${selected?'green':'blue'}">${selected?'当前就读':'BSIM Campus'}</span></div><p>${esc(m.tagline||x.profile||'')}</p><div class="campus-metrics"><span class="campus-metric">Research ${m.researchAccess||0}</span><span class="campus-metric">Industry ${m.industryAccess||0}</span><span class="campus-metric">Teaching ${m.teachingAccess||0}</span><span class="campus-metric">Tuition ×${Number(m.tuitionIndex||1).toFixed(2)}</span><span class="campus-metric">Living $${Number(m.livingCostMonthly||0).toLocaleString()}/mo</span></div><div class="item-meta">${tags}</div><div class="campus-actions"><button class="btn small ${saved?'soft':''}" onclick="MSIM_UI.toggleInstitution('${x.id}')">${saved?'★ 已关注':'☆ 关注'}</button>${selected?'<span class="pill green">当前校园</span>':''}</div></div></article>`}).join('')||'<div class="empty">没有匹配的校园。尝试其他筛选条件。</div>'}</div>`;
  }
  function renderCommunity() {
    ensureState();
    const c=Cohort.ensure(S,PROGRAMS),m=Cohort.metrics(S),campus=campusById(S.institutionId),enrolled=(S.enrolled||[]).filter(x=>x.status==='in_progress');
    const tabs=[['people','同学 / Cohort'],['clubs','社团 / Clubs'],['events','活动 / Events'],['alumni','校友 / Alumni']];
    const tabbar=`<div class="tabs">${tabs.map(([id,label])=>`<button class="tab ${communityFilter===id?'active':''}" onclick="MSIM_UI.setCommunityFilter('${id}')">${label}</button>`).join('')}</div>`;
    const peerCard=p=>{const r=p.relationship||{},avatar=Avatar.svg(p.avatar,{size:58,id:p.id});const courses=enrolled.map(e=>{const course=getCourse(e.courseId);return `<option value="${esc(e.courseId)}">${esc(course?.id||e.courseId)} · ${esc(course?.name||'Course')}</option>`}).join('');return `<article class="cohort-person"><div class="avatar-inline">${avatar}</div><div style="min-width:0;flex:1"><div class="row"><h4>${esc(p.name)}</h4><span class="pill">${esc(p.status||'Student')}</span></div><p>${esc(p.programName||p.goal||'Graduate Student')} · Year ${p.cohortYear||1}</p><p>${esc(p.bio||'同项目的研究生。')}</p><div class="item-meta"><span class="pill">${esc(p.goal||'Exploring')}</span>${(p.interests||[]).slice(0,2).map(x=>`<span class="pill">${esc(x.replaceAll('_',' '))}</span>`).join('')}</div><div class="relation-bars"><div><small>熟悉 ${Math.round(r.familiarity||0)}</small><div class="bar"><i style="width:${r.familiarity||0}%"></i></div></div><div><small>信任 ${Math.round(r.trust||0)}</small><div class="bar"><i style="width:${r.trust||0}%"></i></div></div><div><small>友谊 ${Math.round(r.friendship||0)}</small><div class="bar"><i style="width:${r.friendship||0}%"></i></div></div></div><div class="cohort-actions"><button class="btn small" onclick="MSIM_UI.cohortAction('${p.id}','coffee')">Coffee Chat · 1 AP</button><button class="btn small" onclick="MSIM_UI.cohortAction('${p.id}','help')">Offer Help · 1 AP</button><button class="btn small soft" onclick="MSIM_UI.cohortAction('${p.id}','collaborate')">Collaborate · 2 AP</button><select id="peer-course-${p.id}" style="max-width:155px;border:1px solid var(--line);border-radius:8px;padding:5px" ${enrolled.length?'':'disabled'}>${courses||'<option value="">无在修课程</option>'}</select><button class="btn small" ${enrolled.length?'':'disabled'} onclick="MSIM_UI.cohortAction('${p.id}','study',document.getElementById('peer-course-${p.id}').value)">Study Group · 1 AP</button></div></div></article>`};
    const alumniCard=p=>{const r=p.relationship||{};return `<article class="cohort-person"><div class="avatar-inline">${Avatar.svg(p.avatar,{size:58,id:p.id})}</div><div style="min-width:0;flex:1"><div class="row"><h4>${esc(p.name)}</h4><span class="pill blue">Alumni</span></div><p>${esc(p.role)} · ${esc(p.sector)} · ${p.yearsOut} years after graduation</p><p>${esc(p.advice)}</p><div class="relation-bars"><div><small>熟悉 ${Math.round(r.familiarity||0)}</small><div class="bar"><i style="width:${r.familiarity||0}%"></i></div></div><div><small>信任 ${Math.round(r.trust||0)}</small><div class="bar"><i style="width:${r.trust||0}%"></i></div></div><div><small>尊重 ${Math.round(r.respect||0)}</small><div class="bar"><i style="width:${r.respect||0}%"></i></div></div></div><div class="cohort-actions"><button class="btn small" onclick="MSIM_UI.cohortAction('${p.id}','coffee')">Coffee Chat · 1 AP</button><button class="btn small primary" onclick="MSIM_UI.askAlumniReferral('${p.id}')" ${r.familiarity>=18&&r.trust>=8?'':'disabled'}>Ask for Referral · 1 AP</button></div></div></article>`};
    let body='';
    if(communityFilter==='people') body=`<div class="section-head"><div><h3>你的同届同学</h3><p>同学有自己的目标、兴趣和职业进展；关系通过持续互动建立。</p></div><span class="pill">${c.peers.length} peers</span></div><div class="cohort-grid">${c.peers.map(peerCard).join('')}</div>`;
    if(communityFilter==='alumni') body=`<div class="section-head"><div><h3>校友网络</h3><p>校友可以分享行业经验；关系建立后可以请求职业引荐。</p></div><span class="pill">${c.alumni.length} alumni</span></div><div class="cohort-grid">${c.alumni.map(alumniCard).join('')}</div>`;
    if(communityFilter==='clubs') body=`<div class="section-head"><div><h3>校园社团</h3><p>最多同时加入两个社团。持续参与后可以竞选干部。</p></div><span class="pill">${m.clubsJoined}/2 joined</span></div><div class="cohort-grid">${c.clubs.map(cl=>`<article class="club-card"><div class="row"><h4>${esc(cl.name)}</h4><span class="pill">${esc(cl.category)}</span></div><p>${esc(cl.description)}</p><div class="item-meta">${(cl.skills||[]).map(x=>`<span class="pill">${esc(x)}</span>`).join('')}<span class="pill">Contribution ${cl.contribution||0}</span>${cl.joined?`<span class="pill green">${esc(cl.role||'Member')}</span>`:''}</div><div class="cohort-actions">${cl.joined?`<button class="btn small" onclick="MSIM_UI.attendClub('${cl.id}')">Attend Event · 1 AP</button><button class="btn small soft" onclick="MSIM_UI.promoteClub('${cl.id}')" ${(cl.contribution||0)>=3&&cl.role!=='Officer'?'':'disabled'}>Run for Officer · 1 AP</button>`:`<button class="btn small primary" onclick="MSIM_UI.joinClub('${cl.id}')" ${m.clubsJoined>=2?'disabled':''}>Join Club · 1 AP</button>`}</div></article>`).join('')}</div>`;
    if(communityFilter==='events') body=`<div class="section-head"><div><h3>校园活动日历</h3><p>活动由校园环境和月份动态生成；参加活动会认识同学、校友并影响状态。</p></div><span class="pill">${m.availableEvents} upcoming</span></div><div class="cohort-grid">${c.events.filter(e=>e.status==='available').map(e=>`<article class="cohort-event"><div class="row"><b>${esc(e.title)}</b><span class="pill">M${e.month} · ${esc(e.category)}</span></div><p>${esc(e.description)}</p><button class="btn small primary" onclick="MSIM_UI.attendCampusEvent('${e.id}')">Attend · 1 AP</button></article>`).join('')||'<div class="empty">目前没有开放活动。下个月会有新的校园活动。</div>'}</div>`;
    const feed=c.feed.slice(0,8).map(x=>`<div class="cohort-feed"><small>Month ${x.month}</small>${esc(x.text)}</div>`).join('');
    return `<div class="section-head"><div><div class="eyebrow">Campus & Cohort</div><h2>校园生活与人际网络</h2><p>${esc(campus?.name||S.institutionName)} · 你的同学、校友和社团会随时间独立发展。</p></div><span class="pill green">${m.uniqueConnections} connections</span></div><div class="cohort-summary"><div class="cohort-stat"><b>${c.peers.length}</b><small>同届同学</small></div><div class="cohort-stat"><b>${m.friends}</b><small>稳定友谊</small></div><div class="cohort-stat"><b>${m.clubsJoined}/2</b><small>社团成员</small></div><div class="cohort-stat"><b>${m.alumniContacts}</b><small>校友交流</small></div></div><div class="grid two"><div class="card"><h3>Campus Resources</h3><div class="row"><span>Research Access</span><b>${S.campusProfile?.researchAccess||0}/100</b></div><div class="bar"><i style="width:${S.campusProfile?.researchAccess||0}%"></i></div><div class="row" style="margin-top:8px"><span>Industry Access</span><b>${S.campusProfile?.industryAccess||0}/100</b></div><div class="bar"><i style="width:${S.campusProfile?.industryAccess||0}%"></i></div><div class="row" style="margin-top:8px"><span>Teaching Access</span><b>${S.campusProfile?.teachingAccess||0}/100</b></div><div class="bar"><i style="width:${S.campusProfile?.teachingAccess||0}%"></i></div><p class="muted" style="font-size:11px">社交行动消耗 AP；关系、信任和合作会影响后续研究与职业机会，但不会直接保证 Offer。</p></div><div class="card"><h3>Campus Feed</h3>${feed||'<div class="empty">校园生活刚刚开始。</div>'}</div></div>${tabbar}${body}`;
  }

  function saveAndRefresh(tab) { saveState(); if(tab)showTab(tab); else if(['calendar','quests','achievements','institutions','community'].includes(activeTab))renderTab(activeTab); }

  root.MSIM_UI = {
    metricsFor,
    changeCampus(id) { const campus=campusById(id);if(!campus){setCampusStatus(false,'找不到所选 BSIM 校园。请重新选择大学。');return;}syncProgramsForCampus(id); },
    rerollSetup(part) { draftAvatar=Avatar.reroll(draftAvatar,part); const el=document.getElementById('avatarSetupPreview');if(el)el.innerHTML=Avatar.svg(draftAvatar,{size:92,id:'setup'}); },
    rerollPlayer(part) { if(!S)return;S.avatar=Avatar.reroll(S.avatar,part);S.meta.events.avatarRerolls=(S.meta.events.avatarRerolls||0)+1;saveAndRefresh('profile'); },
    setFrame(frame) { if(!S||!Awards.availableFrames().includes(frame))return;S.avatar.frame=frame;saveAndRefresh('profile'); },
    filterAchievements(filter) { achievementFilter=filter;renderTab('achievements'); },
    filterQuests(filter) { questFilter=filter;renderTab('quests'); },
    filterInstitutions(filter) { institutionFilter=filter;renderTab('institutions'); },
    searchInstitutions(value) { institutionSearch=String(value||'');renderTab('institutions'); },
    toggleInstitution(id) { if(!S)return;const a=S.institutionShortlist||(S.institutionShortlist=[]);const i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);saveAndRefresh('institutions'); },
    setCommunityFilter(filter) { communityFilter=['people','clubs','events','alumni'].includes(filter)?filter:'people';renderTab('community'); },
    cohortAction(id,action,courseId) { if(!S)return;const cost=action==='collaborate'?2:1;if(!canAct(cost))return;consume(cost);const r=Cohort.interact(S,id,action,courseId);if(!r.ok){S.apSpent=Math.max(0,(S.apSpent||0)-cost);S.ap=currentAP()-(S.apSpent||0);toast(r.reason);return;}log(r.message);saveAndRefresh('community');toast(r.message); },
    joinClub(id) { if(!S||!canAct(1))return;consume(1);const r=Cohort.joinClub(S,id);if(!r.ok){S.apSpent=Math.max(0,(S.apSpent||0)-1);S.ap=currentAP()-(S.apSpent||0);toast(r.reason);return;}log('加入社团：'+r.club.name);saveAndRefresh('community'); },
    attendClub(id) { if(!S||!canAct(1))return;consume(1);const r=Cohort.attendClub(S,id);if(!r.ok){S.apSpent=Math.max(0,(S.apSpent||0)-1);S.ap=currentAP()-(S.apSpent||0);toast(r.reason);return;}saveAndRefresh('community'); },
    promoteClub(id) { if(!S||!canAct(1))return;consume(1);const r=Cohort.promoteClub(S,id);if(!r.ok){S.apSpent=Math.max(0,(S.apSpent||0)-1);S.ap=currentAP()-(S.apSpent||0);toast(r.reason);return;}saveAndRefresh('community');toast('恭喜成为社团干部！'); },
    attendCampusEvent(id) { if(!S||!canAct(1))return;consume(1);const r=Cohort.attendEvent(S,id);if(!r.ok){S.apSpent=Math.max(0,(S.apSpent||0)-1);S.ap=currentAP()-(S.apSpent||0);toast(r.reason);return;}saveAndRefresh('community'); },
    askAlumniReferral(id) { if(!S||!canAct(1))return;consume(1);const r=Cohort.askReferral(S,id);if(!r.ok){S.apSpent=Math.max(0,(S.apSpent||0)-1);S.ap=currentAP()-(S.apSpent||0);toast(r.reason);return;}log('获得校友引荐：'+r.alumni.name+' · '+r.alumni.sector);saveAndRefresh('community');toast('校友同意提供职业引荐。'); },
    searchAchievements(value){achievementSearch=String(value||'');renderTab('achievements');},
    sortAchievements(value){achievementSort=['recommended','near','points','name'].includes(value)?value:'recommended';renderTab('achievements');},
    setCalendarMonth(month){selectedCalendarMonth=Number(month)||S.month;selectedCalendarDay=1;renderTab('calendar');},
    shiftCalendarMonth(delta){selectedCalendarMonth=clampUi((selectedCalendarMonth||S.month)+(Number(delta)||0),1,(S.duration||12)+(S.extensionMonths||0));selectedCalendarDay=1;renderTab('calendar');},
    calendarToday(){selectedCalendarMonth=S.month;selectedCalendarDay=1;renderTab('calendar');},
    selectCalendarDay(day){selectedCalendarDay=Number(day)||1;renderTab('calendar');},
    filterCalendar(filter){calendarFilter=['all','academic','research','teaching','career','campus','personal','finance'].includes(filter)?filter:'all';renderTab('calendar');},
    addCalendarItem(){if(!S)return;const title=document.getElementById('calendarNewTitle')?.value||'';const r=Calendar.addPersonal(S,{title,kind:document.getElementById('calendarNewKind')?.value,month:Number(document.getElementById('calendarNewMonth')?.value),day:Number(document.getElementById('calendarNewDay')?.value),category:document.getElementById('calendarNewCategory')?.value,description:document.getElementById('calendarNewDescription')?.value});if(!r.ok){toast(r.reason);return;}log(`添加日历安排：${r.event.title}`);selectedCalendarMonth=r.event.month;selectedCalendarDay=r.event.day;calendarFilter='all';saveAndRefresh('calendar');toast('已添加到 Campus Calendar。');},
    calendarComplete(id){if(!S)return;const event=Calendar.all(S).find(x=>x.id===id);if(!event)return;if(!canAct(1))return;consume(1);const r=Calendar.complete(S,id);if(!r.ok){S.apSpent=Math.max(0,S.apSpent-1);S.ap=currentAP()-S.apSpent;toast(r.reason);return;}log(`完成日历${event.kind==='task'?'待办':'活动'}：${event.title}`);saveAndRefresh('calendar');toast('日历记录已更新。');},
    calendarAttend(id){if(!S)return;const event=Calendar.all(S).find(x=>x.id===id);if(!event)return;if(!canAct(1))return;const before=S.apSpent||0;let result={ok:true};if(event.actionType==='cohort_event'){consume(1);result=Cohort.attendEvent(S,event.sourceId);if(!result.ok){S.apSpent=Math.max(0,S.apSpent-1);S.ap=currentAP()-S.apSpent;toast(result.reason);return;}}else if(event.actionType==='club_meeting'){consume(1);result=Cohort.attendClub(S,event.sourceId);if(!result.ok){S.apSpent=Math.max(0,S.apSpent-1);S.ap=currentAP()-S.apSpent;toast(result.reason);return;}}else if(event.actionType==='seminar'){root.doAction('seminar');if((S.apSpent||0)===before){toast('未能参加 Seminar。');return;}}else if(event.actionType==='career_fair'&&typeof root.attendCareerFair==='function'){root.attendCareerFair(event.month);if(!(S.careerRecruiting?.fairs||[]).includes(Number(event.month)))return;const alreadyDone=Calendar.all(S).find(x=>x.id===id)?.status==='completed';const done=alreadyDone?{ok:true}:Calendar.complete(S,id);if(!done.ok){toast(done.reason);return;}saveAndRefresh('calendar');return;}else if(event.actionType==='career_recruiting'){root.showTab?.('pathways');return;}else{consume(1);if(event.actionType==='career_fair'){S.network=Math.min(100,(S.network||0)+4);S.preparation=(S.preparation||0)+3;S.meta.events.careerFairsAttended=(S.meta.events.careerFairsAttended||0)+1;}else if(event.actionType==='alumni_night'){S.network=Math.min(100,(S.network||0)+3);Cohort.socialPulse(S,root.seedRand);S.meta.events.alumniNights=(S.meta.events.alumniNights||0)+1;}else if(event.actionType==='research_showcase'){S.skills.research=Math.min(100,(S.skills.research||0)+1);S.skills.writing=Math.min(100,(S.skills.writing||0)+1);S.network=Math.min(100,(S.network||0)+2);S.meta.events.researchShowcases=(S.meta.events.researchShowcases||0)+1;}}const alreadyDone=Calendar.all(S).find(x=>x.id===id)?.status==='completed';const done=alreadyDone?{ok:true}:Calendar.complete(S,id);if(!done.ok){toast(done.reason);return;}log(`参加校园日历活动：${event.title}`);saveAndRefresh('calendar');toast('已记录参加活动。');},
    acceptQuest(id) { const r=Quests.accept(S,id);if(!r.ok){toast(r.reason);return}saveAndRefresh('quests');toast('Quest accepted: '+r.quest.title); },
    drawRandomQuest() { const r=Quests.draw(S,metricsFor(S),seedRand);if(!r.ok){toast(r.reason);return}saveAndRefresh('quests');toast('Random Quest: '+r.quest.title); },
    abandonQuest(id) { if(!confirm('放弃这个Quest？已获得的成就不会受影响。'))return;Quests.abandon(S,id);saveAndRefresh('quests'); },
    startCampaign(id) { const r=Quests.startCampaign(S,id);if(!r.ok){toast(r.reason);return}saveAndRefresh('quests');toast('Campaign started: '+r.campaign.title); },
    abandonCampaign() { if(!confirm('放弃当前Campaign？已完成的阶段会保留在本局记录中。'))return;Quests.abandonCampaign(S);saveAndRefresh('quests'); },
    exportHall() { const blob=new Blob([Awards.exportLedger()],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='MSIM-achievement-hall.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000); },
    importHall(input) { const file=input.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{const r=Awards.importLedger(reader.result);if(r.ok){toast('Achievement Hall imported.');renderTab('achievements')}else toast(r.reason)};reader.readAsText(file);input.value=''; },
    renderAchievements,renderQuests,renderInstitutions,renderCommunity,renderCampusCalendar,renderAvatarCard,metricsFor,
    getDraftAvatar:()=>({...draftAvatar})
  };

  // The existing prototype remains the simulation engine; these modules add persistent meta systems.
  const oldStartGame=root.startGame;
  root.startGame=function(){oldStartGame();if(S){S.avatar=Avatar.ensure(draftAvatar,S.seed);S.achievementHunt=document.getElementById('achievementHuntSelect')?.value||'';Awards.ensureRun(S);Cohort.ensure(S,PROGRAMS);Calendar.ensure(S);syncCalendar(S);saveState();renderAll();}};
  const oldSaveState=root.saveState;
  root.saveState=function(){
    if(S){
      ensureState();
      syncCalendar(S);
      const metrics=metricsFor(S);
      const questCompletions=Quests.evaluate(S,metrics);
      questCompletions.forEach(q=>toast('Quest completed: '+q.title));
      const refreshedMetrics=metricsFor(S);
      const unlocked=Awards.evaluate(S,refreshedMetrics);
      unlocked.forEach(a=>toast('Achievement unlocked: '+a.title+' · +'+a.points));
    }
    return oldSaveState();
  };
  const oldRenderTab=root.renderTab;
  root.renderTab=function(tab){
    if(tab==='calendar'){if(S)document.getElementById('tab-calendar').innerHTML='';return;}
    if(tab==='quests'){if(S)document.getElementById('tab-quests').innerHTML=renderQuests();return;}
    if(tab==='achievements'){if(S)document.getElementById('tab-achievements').innerHTML=renderAchievements();return;}
    if(tab==='institutions'){if(S)document.getElementById('tab-institutions').innerHTML=renderInstitutions();return;}
    if(tab==='community'){if(S)document.getElementById('tab-community').innerHTML=renderCommunity();return;}
    return oldRenderTab(tab);
  };
  const oldRenderAll=root.renderAll;
  root.renderAll=function(){const result=oldRenderAll();if(S){renderTab('calendar');renderTab('quests');renderTab('achievements');renderTab('institutions');renderTab('community');}return result;};
  const oldRenderProfile=root.renderProfile;
  root.renderProfile=function(){return oldRenderProfile();};
  const oldRenderOverview=root.renderOverview;
  root.renderCalendar=function(){return '';};
  root.renderOverview=function(){const m=metricsFor(S),summary=Awards.summary(),co=Cohort.ensure(S,PROGRAMS),top=co.peers.slice().sort((a,b)=>(b.relationship.friendship||0)-(a.relationship.friendship||0)).slice(0,3);return `<div class="card" style="margin-bottom:12px"><div class="row"><div style="display:flex;align-items:center;gap:12px"><div class="avatar-inline" style="width:54px;height:54px;flex-basis:54px">${Avatar.svg(S.avatar,{size:54,id:'overview'})}</div><div><b>${esc(S.name)}</b><div class="muted" style="font-size:11px">${esc(getProgram().name)} · ${summary.unlocked} achievements</div></div></div><button class="btn small" onclick="showTab('achievements')">Achievement Hall</button></div></div><div class="card" style="margin-bottom:12px"><div class="row"><div><b>Campus & Cohort</b><p class="muted" style="font-size:11px;margin:3px 0">${m.friends} friends · ${m.peerContacts} peer contacts · ${m.clubsJoined} clubs</p></div><button class="btn small soft" onclick="showTab('community')">Open Community</button></div><div class="row" style="justify-content:flex-start;gap:8px">${top.map(p=>`<div style="display:flex;align-items:center;gap:6px"><div class="avatar-inline">${Avatar.svg(p.avatar,{size:36,id:'overview-'+p.id})}</div><small>${esc(p.name)}</small></div>`).join('')}</div></div>`+oldRenderOverview();};
  const oldRenderResearch=root.renderResearch;
  root.renderResearch=function(){let html=oldRenderResearch();for(const p of PROFESSORS){const before=`<div class="row"><b>${esc(p.name)}</b><span class="pill">${esc(p.dept)}</span></div>`;const after=`<div class="row"><div style="display:flex;align-items:center;gap:9px"><div class="avatar-inline">${Avatar.svg(Avatar.forId(p.id),{size:42,id:'faculty-'+p.id})}</div><b>${esc(p.name)}</b></div><span class="pill">${esc(p.dept)}</span></div>`;html=html.replace(before,after);}return html;};
  const oldGraduate=root.graduate;
  root.graduate=function(){oldGraduate();if(S&&(S.graduated||(S.extensionMonths||0)>=3)){Awards.archiveRun(S);saveState();Awards.archiveRun(S);}};
  const oldFinish=root.finishWithoutDegree;
  root.finishWithoutDegree=function(){oldFinish();if(S){Awards.archiveRun(S);saveState();Awards.archiveRun(S);}};
  const oldAdvance=root.advanceMonth;
  root.advanceMonth=function(){
    const before=S?.month;
    if(S)Calendar.closeMonth(S,before);
    oldAdvance();
    if(!S)return;
    const e=S.meta.events;
    if(S.month!==before||S.graduated){
      e.cashReserveMonthsChecked=Array.isArray(e.cashReserveMonthsChecked)?e.cashReserveMonthsChecked:[];
      const settledMonth=Number(before)||Number(S.month)||1;
      if(!e.cashReserveMonthsChecked.includes(settledMonth)){
        e.cashReserveMonthsChecked.push(settledMonth);
        e.cashReserveMonths=S.cash>=5000?(Number(e.cashReserveMonths)||0)+1:0;
      }
    }
    if(S.month!==before){
      e.monthsAdvanced=(e.monthsAdvanced||0)+1;
      if(S.cash>0)e.positiveCashMonths=(e.positiveCashMonths||0)+1;else e.positiveCashMonths=0;
      if(S.stress<=45&&S.energy>=60)e.balancedMonths=(e.balancedMonths||0)+1;else e.balancedMonths=0;
      if(Number(selectedCalendarMonth)===Number(before)){selectedCalendarMonth=Number(S.month);selectedCalendarDay=1;}
      Cohort.advanceMonth(S,root.seedRand);
      renderTab('community');
    }
    syncCalendar(S);saveState();renderTab('calendar');
  };
  const oldDoAction=root.doAction;
  root.doAction=function(type){const before=S?.apSpent||0;oldDoAction(type);if(S){const e=S.meta.events;if(type==='social'){e.socialActions=(e.socialActions||0)+1;Cohort.socialPulse(S,root.seedRand);}if(type==='rest')e.restActions=(e.restActions||0)+1;if(type==='seminar'&&(S.apSpent||0)>before){const seminar=Calendar.list(S,S.month).find(x=>x.actionType==='seminar'&&x.status==='upcoming');if(seminar)Calendar.complete(S,seminar.id);}syncCalendar(S);saveState();if(type==='seminar'){renderTab('calendar');renderTab('overview');}}};
  const oldAcceptOffer=root.acceptOffer;
  root.acceptOffer=function(id){oldAcceptOffer(id);if(S){const a=S.applications.find(x=>x.id===id);if(a?.accepted){const e=S.meta.events;if(a.type==='RA')e.raAccepted=(e.raAccepted||0)+1;if(a.type==='TA')e.taAccepted=(e.taAccepted||0)+1;if(a.type==='Grader')e.graderAccepted=(e.graderAccepted||0)+1;}saveState();}};
  const oldImportSave=root.importSave;
  root.importSave=function(input){oldImportSave(input);};
  // Migrate an already-loaded save and evaluate any evidence earned in the current run.
  if(S){ensureState();saveState();}
})(window);
