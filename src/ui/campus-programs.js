/* Campus Activities UI. Render complete bilingual strings; do not substring-translate this subtree. */
(function (root) {
  'use strict';
  const Engine=root.MSIM_CAMPUS_PROGRAMS;
  if(!Engine)return;
  const state=()=>typeof S==='undefined'?null:S;
  const english=()=>root.MSIM_I18N?.language==='en';
  const txt=(en,zh)=>english()?en:zh;
  const name=x=>english()?x.en:x.zh;
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const time=n=>`${Math.floor(n/60).toString().padStart(2,'0')}:${(n%60).toString().padStart(2,'0')}`;
  const day=d=>english()?({Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday',Sun:'Sunday'}[d]||d):({Mon:'周一',Tue:'周二',Wed:'周三',Thu:'周四',Fri:'周五',Sat:'周六',Sun:'周日'}[d]||d);
  const building=id=>(typeof CAMPUS_BUILDINGS!=='undefined'?CAMPUS_BUILDINGS.find(b=>b.id===id):null)?.name||id;
  const course=id=>(typeof getCourse==='function'?getCourse(id):null);
  const courseName=id=>{const c=course(id);return c?(english()?c.name:(c.nameZh||root.MSIM_I18N?.translate(c.name)||c.name)):id;};
  const MSG={
    booked:['Reservation confirmed. No Action Points spent.','预约成功，未消耗行动点。'],cancelled:['Reservation cancelled. Completed preparation is not refunded.','预约已取消；已完成准备所用的行动点不退还。'],
    prepared:['Preparation completed. The activity is ready.','准备已完成，可以参加活动。'],completed:['Campus activity completed. Review your results.','校园活动已完成，请查看结果。'],
    notEnrolled:['Campus activities are available during the enrolled Master’s program.','校园活动仅在硕士在读期间开放。'],unknown:['This activity is unavailable.','该活动不可用。'],badMonth:['Choose this month or next month within your program.','请选择学制内的本月或下个月。'],badOption:['Choose a valid activity track.','请选择有效的活动方向。'],
    duplicate:['This activity is already reserved or completed for this month.','本月已预约或完成该活动。'],bookingLimit:['You may hold at most two active reservations.','最多可保留两项有效预约。'],badSlot:['Choose an available time slot.','请选择可用时段。'],full:['This session is full.','本场名额已满。'],
    classConflict:['This time overlaps with an enrolled class.','此时段与已选课程冲突。'],bookingConflict:['This time overlaps with another campus activity.','此时段与另一项校园活动冲突。'],needCourse:['Choose a course you will still be taking in the selected month.','请选择在活动月份仍然修读的课程。'],
    notActive:['This reservation is no longer active.','这项预约已结束或已取消。'],notDue:['Attend during the reserved month.','请在预约月份参加。'],alreadyPrepared:['This reservation is already prepared.','这项预约已完成准备。'],noPreparation:['This activity does not need a separate preparation step.','该活动无需单独准备。'],
    noAP:['Not enough Action Points for this activity.','行动点不足，无法完成这一步。'],needPreparation:['Complete the preparation step before presenting.','请先完成准备，再进行展示。'],noCash:['Not enough cash for this activity.','现金不足，无法参加活动。']
  };
  const statusLabels={booked:['Reserved','已预约'],prepared:['Prepared','已准备'],completed:['Completed','已完成'],cancelled:['Cancelled','已取消'],expired:['Expired','已过期']};
  let dialog=null, boardFilter='active',draft=null;
  function status(b){const x=statusLabels[b.status]||['Unknown','未知状态'];return txt(...x);}
  function notify(code){root.toast?.((MSG[code]||MSG.unknown)[0]);}
  function syncAP(){const s=state();if(s&&typeof currentAP==='function')s.ap=Math.max(0,currentAP()-(s.apSpent||0));}
  function showModal(title,body,owner){dialog=owner;root.openModal(title,`<div data-i18n-skip="true" class="campus-activities">${body}</div>`);document.getElementById('modalTitle')?.setAttribute('data-i18n-skip','true');}
  function after(result){if(result.ok){root.log?.((MSG[result.code]||MSG.completed)[0]);root.renderAll?.();}notify(result.code);return result;}
  function slotLabel(w,month){return `${txt('Month','第')}${english()?' ':''}${month}${txt('','月')} · ${day(w.day)} ${time(w.start)}–${time(w.end)}`;}
  function nextStep(b){
    const t=Engine.get(b.typeId),s=state();
    if(b.month>s.month)return txt('Opens in the reserved month.','在预约月份开放。');
    if(b.status==='prepared')return txt('Ready to present / attend.','已准备，可以展示或参加。');
    return t.requirePreparation?txt('Prepare, then present.','先准备，再展示。'):txt('Ready to attend.','可以直接参加。');
  }
  function renderBoard(){
    const s=state();if(!s)return '';Engine.tick(s);const p=Engine.ensure(s);
    const act=p.bookings.filter(b=>['booked','prepared'].includes(b.status));
    const past=p.bookings.filter(b=>!['booked','prepared'].includes(b.status));
    const shown=boardFilter==='active'?act:past.slice().reverse();
    const types=Engine.TYPES.map(t=>`<article class="ca-offering"><div class="ca-offering-meta">${esc(building(t.place))}</div><h3>${esc(name(t.title))}</h3><p>${esc(name(t.summary))}</p><div class="ca-rule">${esc(name(t.result))}</div><div class="ca-offering-foot"><span>${t.requirePreparation?txt('1 AP prepare + 1 AP present','准备 1 AP ＋ 展示 1 AP'):txt('1 AP to attend','参加 1 AP')}</span><button class="btn primary small" data-ca-book="${t.id}" onclick="MSIM_CAMPUS.openBook('${t.id}')" ${s.graduated?'disabled':''}>${txt('Reserve','预约')}</button></div></article>`).join('');
    const rows=shown.map(b=>{const t=Engine.get(b.typeId);if(!t)return '';const active=['booked','prepared'].includes(b.status),current=b.month===s.month;return `<article class="ca-booking" data-booking-id="${b.id}"><div class="ca-booking-main"><span class="ca-status ca-${b.status}">${status(b)}</span><h3>${esc(name(t.title))}</h3><p>${esc(slotLabel(b.window,b.month))} · ${esc(building(b.place))}</p><p>${esc(name(t.options.find(o=>o.id===b.optionId)||t.options[0]))}${b.courseId?` · ${esc(b.courseId)} ${esc(courseName(b.courseId))}`:''}</p>${active?`<small>${nextStep(b)}</small>`:''}</div><div class="ca-booking-actions">${active?`${t.id!=='library-study'&&b.status==='booked'?`<button class="btn small soft" onclick="MSIM_CAMPUS.prepare('${b.id}')" ${!current?'disabled':''}>${txt('Prepare · 1 AP','准备 · 1 AP')}</button>`:''}<button class="btn small primary" data-ca-complete="${b.id}" onclick="MSIM_CAMPUS.complete('${b.id}')" ${!current||t.requirePreparation&&b.status!=='prepared'?'disabled':''}>${t.requirePreparation?txt('Present · 1 AP','展示 · 1 AP'):txt('Attend · 1 AP','参加 · 1 AP')}</button><button class="btn small" onclick="MSIM_CAMPUS.cancel('${b.id}')">${txt('Cancel','取消')}</button>`:b.status==='completed'?`<button class="btn small soft" onclick="MSIM_CAMPUS.showResult('${b.id}')">${txt('View result','查看结果')}</button>`:''}</div></article>`;}).join('');
    return `<div data-i18n-skip="true" class="campus-activities"><div class="section-head"><div><div class="eyebrow">${txt('CAMPUS PROGRAMS','校园活动')}</div><h2>${txt('Reservations & projects','预约与校园项目')}</h2><p>${txt('Plan a study session, practise an interview or collaborate across schools.','预约学习空间、练习面试，或参与跨学院项目。')}</p></div><button class="btn small soft" onclick="showTab('campus')">${txt('Campus map','校园地图')}</button></div><div class="ca-summary"><div><b>${act.length} / 2</b><span>${txt('Active reservations','有效预约')}</span></div><div><b>${p.bookings.filter(b=>b.status==='completed').length}</b><span>${txt('Completed activities','已完成活动')}</span></div><div><b>${p.portfolio.length}</b><span>${txt('Finished projects','已完成项目')}</span></div></div><div class="ca-note">${txt('Reservations and cancellations are free. AP is used only for preparation and participation. Slots represent recurring weekly windows within the selected game month. Seat counts are simulated, not live.','预约、取消不消耗行动点；准备和参加时才消耗。时段表示所选游戏月份的每周活动窗口，名额为游戏模拟数据。')}</div><div class="ca-offerings">${types}</div><div class="ca-board-header"><h3>${txt('My reservations','我的预约')}</h3><div class="ca-tabs"><button class="btn small ${boardFilter==='active'?'primary':''}" onclick="MSIM_CAMPUS.filter('active')">${txt('Upcoming / active','待参加')}</button><button class="btn small ${boardFilter==='history'?'primary':''}" onclick="MSIM_CAMPUS.filter('history')">${txt('History & results','历史与结果')}</button></div></div><div class="ca-bookings">${rows||`<div class="empty">${boardFilter==='active'?txt('No active reservations. Choose an activity above.','暂无有效预约，请从上方选择活动。'):txt('No completed or closed reservations yet.','暂无已完成或已结束的预约。')}</div>`}</div></div>`;
  }
  function openBook(typeId,keep=false){
    const s=state(),t=Engine.get(typeId);if(!s||!t)return;
    Engine.tick(s);if(!keep||draft?.typeId!==typeId)draft={typeId,month:s.month,optionId:t.options[0].id,courseId:'',slotId:''};
    const month=Number(draft.month),ss=Engine.slots(s,typeId,month);
    if(!ss.some(w=>w.id===draft.slotId&&!w.reason))draft.slotId=ss.find(w=>!w.reason)?.id||'';
    const enrolled=(s.enrolled||[]).filter(e=>e.status==='in_progress'&&e.termStart<=month&&e.termEnd>=month);
    if(!enrolled.some(e=>e.courseId===draft.courseId))draft.courseId=enrolled[0]?.courseId||'';
    const months=[s.month,s.month+1].filter(m=>m<=s.duration);
    const options=ss.map(w=>`<option value="${w.id}" ${draft.slotId===w.id?'selected':''} ${w.reason?'disabled':''}>${esc(day(w.day))} ${time(w.start)}–${time(w.end)} · ${esc(name(t.space))} ${w.room} · ${w.reason?txt(...MSG[w.reason]):txt(`${w.available} simulated seats`,`${w.available} 个模拟名额`)}</option>`).join('');
    const noCourse=t.requireCourse&&!enrolled.length;
    showModal(name(t.title),`<div class="ca-location">${esc(building(t.place))}</div><p>${esc(name(t.summary))}</p><div class="ca-form"><label>${txt('Game month','游戏月份')}<select id="ca-month" onchange="MSIM_CAMPUS.changeDraft('month',this.value)">${months.map(m=>`<option value="${m}" ${month===m?'selected':''}>${txt('Month','第')}${english()?' ':''}${m}${txt('','月')}${m===s.month?txt(' · Current',' · 本月'):txt(' · Next',' · 下个月')}</option>`).join('')}</select></label><label>${txt('Activity track','活动方向')}<select id="ca-option" onchange="MSIM_CAMPUS.changeDraft('optionId',this.value)">${t.options.map(o=>`<option value="${o.id}" ${draft.optionId===o.id?'selected':''}>${esc(name(o))}</option>`).join('')}</select></label>${t.requireCourse?`<label class="ca-form-wide">${txt('Current course','在修课程')}<select id="ca-course" onchange="MSIM_CAMPUS.changeDraft('courseId',this.value)" ${noCourse?'disabled':''}>${enrolled.map(e=>`<option value="${e.courseId}" ${draft.courseId===e.courseId?'selected':''}>${esc(e.courseId)} · ${esc(courseName(e.courseId))}</option>`).join('')||`<option>${txt('No eligible enrolled course','没有符合条件的在修课程')}</option>`}</select></label>`:''}<label class="ca-form-wide">${txt('Weekly activity window','每周活动时段')}<select id="ca-slot" onchange="MSIM_CAMPUS.changeDraft('slotId',this.value)">${options}</select></label></div>${noCourse?`<div class="ca-note">${txt('Register for a course first. You will choose which course this session supports.','请先注册课程，然后选择本次学习支持的课程。')}</div>`:''}<div class="ca-step-strip"><span>1 · ${txt('Reserve (free)','预约（免费）')}</span>${t.id!=='library-study'?`<span>2 · ${t.requirePreparation?txt('Prepare · 1 AP','准备 · 1 AP'):txt('Optional preparation · 1 AP','可选准备 · 1 AP')}</span>`:''}<span>${t.id==='library-study'?'2':'3'} · ${txt('Attend · 1 AP','参加 · 1 AP')}</span></div><p class="muted">${esc(name(t.result))}</p><div class="ca-note">${txt('At most two active reservations. One completed activity of each type per month. Cancelling releases your seat, but spent preparation AP is not refunded.','最多保留两项有效预约，同类活动每月最多完成一次。取消会释放名额，但已经消耗的准备行动点不退还。')}</div><div class="ca-modal-foot"><button class="btn" onclick="MSIM_CAMPUS.close()">${txt('Back','返回')}</button><button class="btn primary" id="ca-confirm" onclick="MSIM_CAMPUS.book()" ${!draft.slotId||noCourse||s.graduated?'disabled':''}>${txt('Confirm reservation · 0 AP','确认预约 · 0 AP')}</button></div>`,{kind:'book',typeId});
  }
  function showResult(id){
    const b=Engine.ensure(state()).bookings.find(b=>b.id===id&&b.status==='completed');if(!b)return;
    const t=Engine.get(b.typeId),r=b.result;
    let body=`<div class="ca-location">${esc(building(b.place))} · ${esc(slotLabel(b.window,b.month))}</div><h2>${esc(name(t.title))}</h2>`;
    if(t.id==='library-study')body+=`<div class="ca-outcome"><strong>+${Math.round(r.masteryGain)}</strong><span>${txt('Course mastery','课程掌握度')}</span></div><p>${esc(courseName(r.courseId))}</p><p>${txt('The session supports your registered course. It does not create a separate grade, credit or CV entry.','本次学习支持对应在修课程，不产生独立成绩、额外学分或简历经历。')}</p>`;
    else{
      body+=`<div class="ca-outcome"><strong>${r.score}<small>/100</small></strong><span>${txt('Simulation feedback','模拟活动评分')}</span></div><div class="ca-rubric">${[['structure',txt('Structure','结构')],['evidence',txt('Evidence / method','证据／方法')],['delivery',txt('Delivery','表达')]].map(([k,label])=>`<div><span>${label}</span><b>${r[k]}</b><meter min="0" max="100" value="${r[k]}">${r[k]}</meter></div>`).join('')}</div><p>${r.feedback==='strong'?txt('Your argument is well structured. Keep the evidence specific and explain how it supports the conclusion.','论证结构清楚。继续使用具体证据，并说明证据如何支持结论。'):r.feedback==='developing'?txt('A solid start. Clarify your assumptions and connect each recommendation to a measurable result.','已经有一定基础。建议明确假设，并把每项建议与可衡量的结果联系起来。'):txt('Start with one clear claim, provide an example, and explain the result before adding more detail.','先提出一个清晰观点，给出例子并解释结果，再补充细节。')}</p>`;
      if(t.id==='mock-interview')body+=`<div class="ca-note">${txt(`+${r.bonus} preparation points for one matching industry interview through Month ${r.expiresMonth}. Highest valid practice credit only; not for Predoc or PhD admissions.`,`第 ${r.expiresMonth} 月及之前的一次匹配行业面试可获得 +${r.bonus} 准备分。只使用最高有效加成，不叠加，也不用于博士前研究或博士录取。`)}</div>`;
      else body+=`<div class="ca-note">${txt('Saved as a completed Campus Project on your CV. This is not employment, a publication, an internship or a credit-bearing course.','已作为完成的“校园项目”记录在简历中。它不属于就业、发表论文、实习或授课学分。')}</div>`;
    }
    body+=`<div class="ca-modal-foot"><button class="btn primary" onclick="MSIM_CAMPUS.close()">${txt('Done','完成')}</button></div>`;
    showModal(txt('Activity result','活动结果'),body,{kind:'result',id});
  }
  function renderPortfolio(){
    const s=state();if(!s)return '';const items=Engine.ensure(s).portfolio.filter(p=>Engine.ensure(s).bookings.some(b=>b.id===p.id&&b.status==='completed'));
    if(!items.length)return '';
    return `<section data-i18n-skip="true" class="ca-portfolio"><h3>${txt('Campus Projects','校园项目')}</h3>${items.map(p=>{const t=Engine.get(p.typeId);return `<p><b>${esc(name(t.title))}</b> · ${esc(name(t.options.find(o=>o.id===p.optionId)||t.options[0]))}<br>${txt(`Completed in Month ${p.month}`,`第 ${p.month} 月完成`)} · ${p.deliverable==='caseMemo'?txt('Case memo and presentation','案例备忘录与展示'):txt('Operations brief and review','运营简报与复盘')} · ${esc(building(p.place))}</p>`;}).join('')}</section>`;
  }
  function placeActions(id){
    const types=Engine.TYPES.filter(t=>t.place===id);if(!types.length)return '';
    return `<div data-i18n-skip="true" class="ca-place-actions"><h3>${txt('Activities at this location','在这里参加活动')}</h3>${types.map(t=>`<div class="item"><b>${esc(name(t.title))}</b><p>${esc(name(t.summary))}</p><button class="btn small primary" onclick="MSIM_CAMPUS.openBook('${t.id}')">${txt('Choose a session','选择场次')}</button></div>`).join('')}${id==='career-center'?`<button class="btn small soft" onclick="MSIM_CAMPUS.close();showTab('pathways')">${txt('Career fairs & applications','招聘会与岗位申请')}</button>`:''}<button class="btn small" onclick="MSIM_CAMPUS.close();showTab('activities')">${txt('All campus activities','全部校园活动')}</button></div>`;
  }
  function resumeCard(){
    const target=document.getElementById('resumeJourney');if(!target)return;
    const saved=typeof savedJourney==='function'?savedJourney():null;
    if(!saved){target.hidden=true;return;}
    target.hidden=false;target.innerHTML=`<div class="ca-resume" data-i18n-skip="true"><div><b>${txt('Your journey is saved','旅程进度已保存')}</b><p>${esc(saved.name)} · ${esc(saved.institutionName||'')} · ${txt(`Month ${saved.month}`,`第 ${saved.month} 月`)}</p></div><button class="btn primary" data-ca-resume onclick="MSIM_CAMPUS.resume()">${txt('Continue saved journey','继续上次旅程')}</button></div>`;
  }
  const api={renderBoard,renderPortfolio,openBook,showResult,
    resume(){root.resumeSavedJourney();},
    changeDraft(key,value){if(!draft)return;if(['month','optionId','courseId','slotId'].includes(key))draft[key]=key==='month'?Number(value):value;openBook(draft.typeId,true);},
    book(){if(!draft)return;syncAP();const r=after(Engine.book(state(),draft.typeId,draft));if(r.ok){boardFilter='active';dialog=null;root.closeModal();root.showTab('activities');}},
    prepare(id){syncAP();after(Engine.prepare(state(),id));},
    complete(id){syncAP();const r=after(Engine.complete(state(),id));if(r.ok)showResult(id);},
    cancel(id){const r=after(Engine.cancel(state(),id));if(r.ok)root.renderTab('activities');},
    filter(value){boardFilter=value==='history'?'history':'active';root.renderTab('activities');},
    close(){dialog=null;root.closeModal();},
    languageChanged(){resumeCard();if(document.getElementById('modalBackdrop')?.classList.contains('open')&&dialog){if(dialog.kind==='book')openBook(dialog.typeId,true);if(dialog.kind==='result')showResult(dialog.id);if(dialog.kind==='place')root.openCampusPlace(dialog.id);}}
  };
  root.MSIM_CAMPUS=api;
  const oldRenderTab=root.renderTab;
  root.renderTab=function(tab){if(tab==='activities'){const el=document.getElementById('tab-activities');if(el&&state())el.innerHTML=renderBoard();return;}return oldRenderTab(tab);};
  const oldRenderAll=root.renderAll;
  root.renderAll=function(){if(state()){Engine.ensure(state());Engine.tick(state());}const r=oldRenderAll();if(state())root.renderTab('activities');return r;};
  const oldAdvance=root.advanceMonth;
  root.advanceMonth=function(){const r=oldAdvance();if(state()){Engine.tick(state());root.saveState();root.renderTab('activities');}return r;};
  const oldCV=root.renderAcademicCV;
  root.renderAcademicCV=function(){const html=oldCV();const block=renderPortfolio();return block?html.replace(/<\/div>\s*$/,`${block}</div>`):html;};
  const oldPlace=root.openCampusPlace;
  root.openCampusPlace=function(id){oldPlace(id);dialog={kind:'place',id};const actions=placeActions(id);if(actions){const el=document.getElementById('modalBody');const old=el?.querySelector('.campus-place-actions');if(old)old.remove();if(el)el.insertAdjacentHTML('beforeend',actions);}};
  if(state())Engine.ensure(state());
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',resumeCard,{once:true});else resumeCard();
})(typeof window!=='undefined'?window:globalThis);
