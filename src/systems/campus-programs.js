/* Campus Programs v1. No DOM dependencies. All records use stable IDs, never translated labels. */
(function (root) {
  'use strict';
  const TYPES = [
    {id:'library-study', place:'university-library', space:{en:'Study room',zh:'学习室'}, title:{en:'Graduate study room',zh:'研究生学习室'}, category:'study',
      summary:{en:'Reserve a room for a current course and choose how to use your study session.',zh:'围绕一门在修课程预约学习空间，选择习题练习或同伴讲解。'},
      result:{en:'Course mastery and progress; a private study record.',zh:'提升对应课程掌握度与进度，保留个人学习记录。'},
      options:[{id:'problem-solving',en:'Problem-solving practice',zh:'习题与推导练习'},{id:'peer-explanation',en:'Explain concepts to a study partner',zh:'向学习伙伴讲解概念'}], requireCourse:true, requirePreparation:false, fee:0},
    {id:'mock-interview', place:'career-center', space:{en:'Advising room',zh:'咨询室'}, title:{en:'Mock interview',zh:'模拟面试'}, category:'career',
      summary:{en:'Practice an interview with an adviser and receive a rubric. Preparing first is optional and costs 1 AP.',zh:'与职业顾问练习面试并获得评分反馈。可额外花费 1 行动点进行准备。'},
      result:{en:'A completed session can support one matching industry interview within three game months; it never guarantees an offer.',zh:'完成后可为三个游戏月内的一次匹配行业面试提供加成，不保证获得录用。'},
      options:[{id:'behavioral',en:'Behavioral interview',zh:'行为面试'},{id:'technical',en:'Technical interview',zh:'技术面试'},{id:'case',en:'Case interview',zh:'案例面试'}], requireCourse:false, requirePreparation:false, fee:0},
    {id:'case-challenge', place:'harrison-hall', space:{en:'Case classroom',zh:'案例教室'}, title:{en:'Cross-school case challenge',zh:'跨学院案例挑战'}, category:'project',
      summary:{en:'Prepare a recommendation for a business or public-service case, then present it. Open across schools.',zh:'围绕商业或公共服务案例准备建议方案，再进行展示。向各学院硕士学生开放。'},
      result:{en:'A completed case memo and presentation appear under Campus Projects on the CV; no degree credits.',zh:'完成的案例备忘录与展示计入简历“校园项目”，不产生学位学分。'},
      options:[{id:'market-entry',en:'Market-entry strategy',zh:'市场进入战略'},{id:'investment-case',en:'Investment decision case',zh:'投资决策案例'},{id:'public-service',en:'Public-service improvement',zh:'公共服务改进'}], requireCourse:false, requirePreparation:true, fee:0},
    {id:'hospitality-practicum', place:'whitmore-hotel-center', space:{en:'Conference classroom',zh:'会议教学室'}, title:{en:'Hospitality operations workshop',zh:'酒店运营实务工作坊'}, category:'project',
      summary:{en:'Develop a guest-experience or room-revenue plan, then review it with a facilitator. Open across schools.',zh:'围绕宾客体验或客房收益管理准备运营方案，与指导者进行复盘。向各学院硕士学生开放。'},
      result:{en:'A completed operations brief appears under Campus Projects on the CV; no internship or academic credit is awarded.',zh:'完成的运营简报计入简历“校园项目”；不作为实习，也不授予课程学分。'},
      options:[{id:'guest-experience',en:'Guest-experience design',zh:'宾客体验设计'},{id:'revenue-plan',en:'Room-pricing and revenue plan',zh:'客房定价与收益方案'}], requireCourse:false, requirePreparation:true, fee:0}
  ];
  // A slot represents a recurring campus-activity window in the game's monthly timetable.
  const WINDOWS = [
    {id:'a', day:'Mon', start:1080, end:1140, room:'201', capacity:6, baseAvailable:4},
    {id:'b', day:'Tue', start:1080, end:1140, room:'204', capacity:4, baseAvailable:2},
    {id:'c', day:'Fri', start:960, end:1020, room:'207', capacity:3, baseAvailable:1},
    {id:'d', day:'Sat', start:600, end:660, room:'210', capacity:4, baseAvailable:3}
  ];
  const active = x => x && (x.status==='booked'||x.status==='prepared');
  const finite = (x,d=0) => Number.isFinite(Number(x))?Number(x):d;
  const clamp = (x,a,b) => Math.max(a,Math.min(b,finite(x)));
  const get = id => TYPES.find(t=>t.id===id);
  function ensure(s) {
    if(!s || typeof s!=='object') return null;
    if(!s.campusPrograms || typeof s.campusPrograms!=='object' || Array.isArray(s.campusPrograms))
      s.campusPrograms={version:1,nextId:1,bookings:[],portfolio:[],practice:[]};
    const p=s.campusPrograms;
    for(const k of ['bookings','portfolio','practice'])if(!Array.isArray(p[k]))p[k]=[];
    const high=Math.max(0,...p.bookings.map(b=>finite(String(b.id||'').split('-').pop())));
    p.nextId=Math.max(1,Math.trunc(finite(p.nextId,1)),high+1);p.version=1;
    return p;
  }
  function tick(s) {
    const p=ensure(s);if(!p)return;
    for(const b of p.bookings)if(active(b)&&(b.month<finite(s.month)||s.graduated)){
      b.status='expired';b.closedMonth=finite(s.month);
    }
  }
  function validStudent(s){return !!s&&!s.graduated&&finite(s.month)>0&&finite(s.month)<=finite(s.duration);}
  function courseActive(s,id,month=s.month){return (s.enrolled||[]).some(e=>e.courseId===id&&e.status==='in_progress'&&finite(e.termStart,month)<=month&&finite(e.termEnd,month)>=month);}
  function overlap(a,b){return a.day===b.day&&a.start<b.end&&b.start<a.end;}
  function conflict(s,month,window,ignoreId) {
    const p=ensure(s);
    if(p.bookings.some(b=>b.id!==ignoreId&&b.month===month&&(active(b)||b.status==='completed')&&overlap(window,b.window)))return 'bookingConflict';
    for(const e of s.enrolled||[]){
      if(e.status!=='in_progress'||finite(e.termStart,month)>month||finite(e.termEnd,month)<month)continue;
      const q=e.sectionSchedule;
      if(q&&(q.days||[]).includes(window.day)&&window.start<q.end&&q.start<window.end)return 'classConflict';
    }
    return null;
  }
  function slots(s,typeId,month) {
    const t=get(typeId),p=ensure(s);if(!t||!p)return [];
    return WINDOWS.map(w=>{
      // Availability is simulated and local, not a live booking system.
      const used=p.bookings.filter(b=>b.typeId===typeId&&b.month===month&&b.window.id===w.id&&(active(b)||b.status==='completed')).length;
      const left=Math.max(0,w.baseAvailable-used);
      return {...w,available:left,reason:conflict(s,month,w)||(left===0?'full':null)};
    });
  }
  const fail=code=>({ok:false,code});
  function book(s,typeId,{month,slotId,optionId,courseId}={}){
    const p=ensure(s),t=get(typeId);tick(s);
    if(!validStudent(s))return fail('notEnrolled');
    month=Number(month);
    if(!t)return fail('unknown');
    if(!Number.isInteger(month)||month<s.month||month>s.month+1||month>s.duration)return fail('badMonth');
    if(!t.options.some(o=>o.id===optionId))return fail('badOption');
    if(p.bookings.some(b=>b.typeId===typeId&&b.month===month&&(active(b)||b.status==='completed')))return fail('duplicate');
    if(p.bookings.filter(active).length>=2)return fail('bookingLimit');
    const slot=slots(s,typeId,month).find(w=>w.id===slotId);
    if(!slot)return fail('badSlot');if(slot.reason)return fail(slot.reason);
    if(t.requireCourse&&!courseActive(s,courseId,month))return fail('needCourse');
    const b={id:'campus-booking-'+p.nextId++,typeId,place:t.place,month,window:{id:slot.id,day:slot.day,start:slot.start,end:slot.end,room:slot.room},optionId,courseId:t.requireCourse?courseId:null,status:'booked',bookedMonth:s.month};
    p.bookings.push(b);return {ok:true,code:'booked',booking:b};
  }
  function cancel(s,id){const p=ensure(s);tick(s);const b=p.bookings.find(b=>b.id===id);if(!active(b))return fail('notActive');b.status='cancelled';b.closedMonth=s.month;return {ok:true,code:'cancelled',booking:b};}
  function useAP(s,n){if(finite(s.ap)<n)return false;s.apSpent=finite(s.apSpent)+n;s.ap=finite(s.ap)-n;return true;}
  function prepare(s,id){
    const p=ensure(s);tick(s);if(!validStudent(s))return fail('notEnrolled');
    const b=p.bookings.find(b=>b.id===id);if(!active(b))return fail('notActive');
    if(b.month!==s.month)return fail('notDue');if(b.status==='prepared')return fail('alreadyPrepared');
    if(b.typeId==='library-study')return fail('noPreparation');
    if(!useAP(s,1))return fail('noAP');b.status='prepared';b.preparedMonth=s.month;
    return {ok:true,code:'prepared',booking:b};
  }
  function skill(s,k){return clamp(s.skills?.[k]||0,0,100);}
  function add(s,k,n){s.skills=s.skills||{};s.skills[k]=clamp(skill(s,k)+n,0,100);}
  function rubric(s,b){
    const prepared=b.status==='prepared',boost=prepared?8:0;
    const technical=b.optionId==='technical',caseType=b.optionId==='case'||b.typeId==='case-challenge';
    const evidence=technical?(skill(s,'quantitative')+skill(s,'programming'))/2:caseType?(skill(s,'analytical')+skill(s,'finance'))/2:(skill(s,'writing')+skill(s,'research'))/2;
    const structure=Math.round(clamp(38+skill(s,'analytical')*.38+boost,40,96));
    const support=Math.round(clamp(36+evidence*.4+boost,40,96));
    const delivery=Math.round(clamp(38+skill(s,'communication')*.38+boost,40,96));
    const score=Math.round(structure*.35+support*.4+delivery*.25);
    return {structure,evidence:support,delivery,score,prepared,feedback:score>=80?'strong':score>=65?'developing':'needsWork'};
  }
  function complete(s,id){
    const p=ensure(s);tick(s);if(!validStudent(s))return fail('notEnrolled');
    const b=p.bookings.find(b=>b.id===id);if(!active(b))return fail('notActive');
    if(b.month!==s.month)return fail('notDue');
    const t=get(b.typeId);if(!t)return fail('unknown');
    if(t.requirePreparation&&b.status!=='prepared')return fail('needPreparation');
    const clash=conflict(s,b.month,b.window,b.id);if(clash)return fail(clash);
    if(t.requireCourse&&!courseActive(s,b.courseId))return fail('needCourse');
    if(finite(s.cash)<t.fee)return fail('noCash');if(!useAP(s,1))return fail('noAP');
    const result=rubric(s,b);s.cash=finite(s.cash)-t.fee;
    if(b.typeId==='library-study'){
      const e=s.enrolled.find(e=>e.courseId===b.courseId&&e.status==='in_progress');
      const gain=b.optionId==='problem-solving'?8:6;const before=finite(e.mastery);
      e.mastery=clamp(before+gain,0,100);e.progress=clamp(finite(e.progress)+6,0,100);
      add(s,b.optionId==='peer-explanation'?'communication':'analytical',1);
      result.masteryGain=e.mastery-before;result.courseId=e.courseId;
    }else if(b.typeId==='mock-interview'){
      add(s,'communication',1);const bonus=result.score>=80?5:result.score>=65?3:1;
      p.practice.push({id:b.id,track:b.optionId,bonus,month:s.month,expiresMonth:s.month+2,usedBy:null});result.bonus=bonus;result.expiresMonth=s.month+2;
    }else{
      add(s,'analytical',2);add(s,'communication',1);if(b.typeId==='case-challenge')add(s,'leadership',1);
      p.portfolio.push({id:b.id,typeId:b.typeId,optionId:b.optionId,month:s.month,score:result.score,place:b.place,deliverable:b.typeId==='case-challenge'?'caseMemo':'operationsBrief',recordType:'campus-project',credits:0});
    }
    if(b.typeId==='library-study'||b.typeId==='mock-interview'){s.campusVisits=s.campusVisits||{};s.campusVisits[`${s.month}:${b.place}`]=true;}
    s.stress=clamp(finite(s.stress)+(b.typeId==='library-study'?-2:1),0,100);
    b.status='completed';b.completedMonth=s.month;b.result=result;return {ok:true,code:'completed',booking:b};
  }
  function mockCredit(s,opportunity){
    if(!opportunity||opportunity.type!=='Industry')return null;
    const sector=String(opportunity.sector||'').toLowerCase();
    return ensure(s).practice.filter(x=>!x.usedBy&&x.month<=s.month&&x.expiresMonth>=s.month&&
      (x.track==='behavioral'||x.track==='technical'&&/technology|engineering|data/.test(sector)||x.track==='case'&&/consulting|finance|marketing|hospitality|entrepreneur/.test(sector)))
      .sort((a,b)=>b.bonus-a.bonus||a.month-b.month)[0]||null;
  }
  function useMockCredit(s,opportunity,appId){const a=mockCredit(s,opportunity);if(!a)return 0;a.usedBy=appId;a.usedMonth=s.month;return a.bonus;}
  root.MSIM_CAMPUS_PROGRAMS={TYPES,WINDOWS,ensure,tick,get,slots,book,cancel,prepare,complete,conflict,mockCredit,useMockCredit};
  if(typeof module==='object'&&module.exports)module.exports=root.MSIM_CAMPUS_PROGRAMS;
})(typeof window!=='undefined'?window:globalThis);
