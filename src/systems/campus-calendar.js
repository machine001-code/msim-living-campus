(function(root){
  'use strict';
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  const hash=value=>{let h=2166136261;for(const ch of String(value)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
  const pad=n=>String(n).padStart(2,'0');
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const WEEKDAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  function defaultCalendar(){return {version:1,startYear:2027,startMonth:8,events:[],sequence:0,stats:{tasksCreated:0,tasksCompleted:0,onTimeCompletions:0,missedTasks:0,eventsAttended:0,personalEventsCreated:0,personalEventsAttended:0,seminarsAttended:0,activeMonths:[],perfectMonths:0,closedMonths:[]}};}
  function ensure(state){
    if(!state)return null;
    if(!state.campusCalendar||state.campusCalendar.version!==1)state.campusCalendar=defaultCalendar();
    const cal=state.campusCalendar;
    cal.events=Array.isArray(cal.events)?cal.events:[];
    cal.sequence=Number.isInteger(cal.sequence)?cal.sequence:cal.events.filter(x=>x.source==='player').length;
    cal.stats={...defaultCalendar().stats,...(cal.stats||{})};
    cal.stats.activeMonths=Array.isArray(cal.stats.activeMonths)?cal.stats.activeMonths:[];
    cal.stats.closedMonths=Array.isArray(cal.stats.closedMonths)?cal.stats.closedMonths:[];
    if(!Number.isInteger(cal.startYear))cal.startYear=2027;
    if(!Number.isInteger(cal.startMonth)||cal.startMonth<1||cal.startMonth>12)cal.startMonth=8;
    return cal;
  }
  function dateFor(state,academicMonth,day=1){
    const cal=ensure(state),base=new Date(Date.UTC(cal.startYear,cal.startMonth-1+(Number(academicMonth)||1)-1,1));
    const max=new Date(Date.UTC(base.getUTCFullYear(),base.getUTCMonth()+1,0)).getUTCDate();
    const date=new Date(Date.UTC(base.getUTCFullYear(),base.getUTCMonth(),clamp(Number(day)||1,1,max)));
    return {year:date.getUTCFullYear(),month:date.getUTCMonth()+1,day:date.getUTCDate(),iso:`${date.getUTCFullYear()}-${pad(date.getUTCMonth()+1)}-${pad(date.getUTCDate())}`,monthName:MONTHS[date.getUTCMonth()],weekday:WEEKDAYS[date.getUTCDay()],daysInMonth:max};
  }
  function monthLabel(state,academicMonth){const d=dateFor(state,academicMonth,1);return `${d.monthName} ${d.year}`;}
  function addEvent(state,event){
    const cal=ensure(state);if(!event||!event.id)return null;
    const old=cal.events.find(x=>x.id===event.id);
    if(old){
      const status=old.status;
      Object.assign(old,event);
      if(['completed','missed','cancelled','past'].includes(status))old.status=status;
      return old;
    }
    const record={status:'upcoming',createdAt:Date.now(),...event};
    cal.events.push(record);return record;
  }
  function baseEvent(id,month,day,title,category,description,extra={}){
    return {id,month,day,title,category,description,kind:'reminder',source:'academic_calendar',priority:'normal',...extra};
  }
  function sync(state,terms,courses){
    const cal=ensure(state);if(!cal)return null;
    const duration=Math.max(1,Number(state.duration)||12)+(Number(state.extensionMonths)||0);
    for(let month=1;month<=duration;month++){
      addEvent(state,baseEvent(`finance-rent-${month}`,month,1,'Rent & living-cost review','finance','检查本月房租、生活费和现金流。',{priority:'normal'}));
      addEvent(state,baseEvent(`monthly-reflection-${month}`,month,27,'Monthly reflection','personal','回顾本月学业、研究、职业与生活安排。',{priority:'low'}));
      if(month===1)addEvent(state,baseEvent('campus-orientation',1,3,'Graduate orientation','campus','熟悉校园资源、院系服务和同届同学。',{priority:'high'}));
      
      if(month===3||month===9||month===15||month===21)addEvent(state,baseEvent(`alumni-night-${month}`,month,19,'Alumni networking evening','career','与校友交流行业经验和职业路径。',{kind:'activity',source:'generated',actionType:'alumni_night',actionLabel:'Attend · 1 AP',priority:'normal'}));
      if(month===2||month===5||month===8||month===11||month===14||month===17||month===20||month===23)addEvent(state,baseEvent(`research-seminar-${month}`,month,12,'Faculty research seminar','research','参加研究报告，了解教授研究方向并建立学术联系。',{kind:'activity',source:'generated',actionType:'seminar',actionLabel:'Attend · 1 AP',priority:'normal'}));
      if(month===Math.max(4,Math.ceil(duration/2))||month===duration-2)addEvent(state,baseEvent(`research-showcase-${month}`,month,23,'Graduate research showcase','research','展示研究进展，寻找跨专业合作者和导师反馈。',{kind:'activity',source:'generated',actionType:'research_showcase',actionLabel:'Present / Attend · 1 AP',priority:'high'}));
    }
    for(const term of (terms||[])){
      const fairMonth=Number(term.start)+1;
      if(fairMonth<=duration)addEvent(state,baseEvent(`career-fair-${fairMonth}`,fairMonth,16,`${term.season} Graduate Career Fair`,'career','参加研究生职业招聘会，与雇主招聘人员交流、了解岗位并建立招聘联系。',{kind:'activity',source:'generated',actionType:'career_fair',actionLabel:'Attend Career Fair · 1 AP',priority:'high'}));
      if(Number(term.start)>=1&&Number(term.start)<=duration)addEvent(state,baseEvent(`employer-info-${term.start}`,term.start,12,'Employer Information Sessions','career','参加下一场研究生职业招聘会前的雇主宣讲会。',{kind:'reminder',source:'generated',actionType:'career_recruiting',actionLabel:'Open Career Recruiting',priority:'normal'}));
      const interviewMonth=Number(term.start)+2;if(interviewMonth<=duration)addEvent(state,baseEvent(`on-campus-interviews-${term.start}`,interviewMonth,18,'On-campus Recruiting Interview Week','career','校园招聘面试周：安排招聘会后续面试、准备案例与行为面试。',{kind:'reminder',source:'generated',actionType:'career_recruiting',actionLabel:'Open Career Recruiting',priority:'high'}));
    }
    for(const term of (terms||[])){
      addEvent(state,baseEvent(`term-registration-${term.start}`,term.start,2,`${term.label} · Course registration`,'academic','检查选课、先修要求、课程冲突和学分负担。',{priority:'high',actionType:'academics',actionLabel:'Open Academics'}));
      addEvent(state,baseEvent(`term-adddrop-${term.start}`,term.start,9,'Add / Drop deadline','academic','确认本学期课程安排；检查工作量与毕业要求。',{priority:'high'}));
      const mid=term.start+2;
      if(mid<=term.end)addEvent(state,baseEvent(`term-midterm-${term.start}`,mid,14,`${term.label} · Midterm period`,'academic','期中考试和阶段性课程评估。',{priority:'high'}));
      const projectMonth=Math.max(term.start,term.end-1);
      addEvent(state,baseEvent(`term-project-${term.start}`,projectMonth,21,`${term.label} · Project checkpoint`,'academic','检查小组项目、Capstone 或课程报告进度。',{priority:'high'}));
      addEvent(state,baseEvent(`term-final-${term.start}`,term.end,24,`${term.label} · Final examinations`,'academic','期末考试、最终项目提交和课程结算。',{priority:'high'}));
      addEvent(state,baseEvent(`term-grades-${term.start}`,term.end,28,`${term.label} · Grades released`,'academic','查看成绩、GPA、学分和重修要求。',{priority:'normal'}));
    }
    for(const entry of (state.enrolled||[])){
      if(entry.status!=='in_progress')continue;
      const course=(courses||[]).find(x=>x.id===entry.courseId);
      const name=course?.name||entry.courseId;
      const start=Number(entry.termStart)||1,end=Number(entry.termEnd)||start+4;
      const assignmentMonth=Math.min(end,start+1);
      addEvent(state,baseEvent(`course-assignment-${entry.courseId}-${start}`,assignmentMonth,18,`${entry.courseId} · Assignment checkpoint`,'academic',`${name}：检查作业与课程进度。`,{source:'course',sourceId:entry.courseId,priority:'normal'}));
      if(end-start>=3){const projectMonth=end-1;addEvent(state,baseEvent(`course-project-${entry.courseId}-${start}`,projectMonth,20,`${entry.courseId} · Project milestone`,'academic',`${name}：检查课程项目或展示准备。`,{source:'course',sourceId:entry.courseId,priority:'high'}));}
      addEvent(state,baseEvent(`course-final-${entry.courseId}-${start}`,end,25,`${entry.courseId} · Final assessment`,'academic',`${name}：期末考核或最终提交。`,{source:'course',sourceId:entry.courseId,priority:'high'}));
    }
    for(const job of (state.jobs||[]).filter(x=>x.status==='active')){
      const remaining=Math.max(1,Number(job.remaining)||1);
      for(let month=Number(state.month)||1;month<=(Number(state.month)||1)+remaining-1;month++){
        if(month>duration)break;
        const cat=job.type==='RA'?'research':job.type==='TA'||job.type==='Grader'?'teaching':'career';
        addEvent(state,baseEvent(`job-checkin-${job.id}-${month}`,month,22,`${job.type} · Monthly progress check` ,cat,`${job.title||job.type}：记录本月工作进展、反馈和待办事项。`,{source:'job',sourceId:job.id,priority:'normal'}));
      }
    }
    const cohort=state.cohort;
    for(const event of (cohort?.events||[])){
      const day=7+(hash(event.id)%17);
      const id=`cohort-${event.id}`;
      const existing=cal.events.find(x=>x.id===id);
      addEvent(state,baseEvent(id,Number(event.month)||1,day,event.title,'campus',event.description||'校园活动。',{kind:'activity',source:'cohort',sourceId:event.id,actionType:'cohort_event',actionLabel:'Attend · 1 AP',priority:'normal',status:event.status==='attended'?'completed':'upcoming'}));
      if(event.status==='attended'&&(!existing||existing.status!=='completed')){cal.stats.eventsAttended++;if(!cal.stats.activeMonths.includes(Number(event.month)||1))cal.stats.activeMonths.push(Number(event.month)||1);}
    }
    for(const club of (cohort?.clubs||[]).filter(x=>x.joined)){
      const month=Number(state.month)||1,id=`club-meeting-${club.id}-${month}`;
      const existing=cal.events.find(x=>x.id===id);
      addEvent(state,baseEvent(id,month,17,`${club.name} · Monthly meetup`,'campus','参加社团例会或本月活动。',{kind:'activity',source:'club',sourceId:club.id,actionType:'club_meeting',actionLabel:'Attend · 1 AP',priority:'low',status:club.lastEventMonth===month?'completed':'upcoming'}));
      if(club.lastEventMonth===month&&(!existing||existing.status!=='completed')){cal.stats.eventsAttended++;if(!cal.stats.activeMonths.includes(month))cal.stats.activeMonths.push(month);}
    }
    return cal;
  }
  function list(state,month,filter='all'){
    const cal=ensure(state);const m=Number(month)||Number(state.month)||1;
    return cal.events.filter(e=>Number(e.month)===m&&(filter==='all'||e.category===filter)).sort((a,b)=>(a.day-b.day)||priorityRank(a.priority)-priorityRank(b.priority)||a.title.localeCompare(b.title));
  }
  function priorityRank(value){return value==='high'?0:value==='normal'?1:2;}
  function all(state){return ensure(state).events.slice().sort((a,b)=>(a.month-b.month)||(a.day-b.day));}
  function complete(state,id){
    const cal=ensure(state),event=cal.events.find(x=>x.id===id);if(!event)return {ok:false,reason:'找不到这个日历事件。'};
    if(event.status==='completed')return {ok:false,reason:'这个事件已经完成。'};
    if(event.status==='missed'||event.status==='past'||event.status==='cancelled')return {ok:false,reason:'这个事件已经过期。'};
    if(Number(state.month)>Number(event.month))return {ok:false,reason:'这个事件已经过期。'};
    if(Number(event.month)>Number(state.month)&&event.kind!=='task')return {ok:false,reason:'个人活动请在活动当月标记参加。'};
    event.status='completed';event.completedAtMonth=state.month;event.completedAtDay=event.day;
    const onTime=Number(state.month)<=Number(event.month);event.onTime=onTime;
    if(event.kind==='task'){
      cal.stats.tasksCompleted++;
      if(onTime)cal.stats.onTimeCompletions++;
    }else if(event.kind==='personal_event')cal.stats.personalEventsAttended++;
    else if(event.kind==='activity')cal.stats.eventsAttended++;
    if(event.actionType==='seminar')cal.stats.seminarsAttended++;
    if(!cal.stats.activeMonths.includes(state.month))cal.stats.activeMonths.push(state.month);
    return {ok:true,event,onTime};
  }
  function addPersonal(state,payload={}){
    const cal=ensure(state);const title=String(payload.title||'').trim().slice(0,80);
    if(!title)return {ok:false,reason:'请填写事件标题。'};
    const month=Number(payload.month)||Number(state.month)||1,day=Number(payload.day)||1;
    const maxMonth=(Number(state.duration)||12)+(Number(state.extensionMonths)||0);
    if(month<Number(state.month)||month>maxMonth)return {ok:false,reason:'请选择当前月至项目结束之间的日期。'};
    const maxDay=dayCount(state,month);if(!Number.isInteger(day)||day<1||day>maxDay)return {ok:false,reason:`该月份日期必须在1至${maxDay}日之间。`};
    const date=dateFor(state,month,day);
    const isTask=payload.kind==='task';
    cal.sequence++;
    const id=`personal-${state.meta?.runId||state.seed}-${cal.sequence}-${hash(`${title}:${month}:${day}`).toString(36)}`;
    const event={id,month,day:date.day,title,category:['academic','research','teaching','career','campus','personal','finance'].includes(payload.category)?payload.category:'personal',description:String(payload.description||'').trim().slice(0,240),kind:isTask?'task':'personal_event',source:'player',priority:payload.priority==='high'?'high':'normal',status:'upcoming',createdAt:Date.now()};
    cal.events.push(event);
    if(isTask)cal.stats.tasksCreated++;else cal.stats.personalEventsCreated++;
    return {ok:true,event};
  }
  function closeMonth(state,month){
    const cal=ensure(state),m=Number(month)||Number(state.month)||1;
    let missed=0;
    for(const event of cal.events){
      if(Number(event.month)>m||event.status!=='upcoming')continue;
      if(event.kind==='task'){event.status='missed';event.missedAtMonth=m;cal.stats.missedTasks++;missed++;}
      else event.status='past';
    }
    const dueTasks=cal.events.filter(x=>x.kind==='task'&&Number(x.month)===m);
    if(!cal.stats.closedMonths.includes(m)){
      cal.stats.closedMonths.push(m);
      if(dueTasks.length&&dueTasks.every(x=>x.status==='completed'))cal.stats.perfectMonths++;
    }
    return {missed,perfect:dueTasks.length>0&&dueTasks.every(x=>x.status==='completed')};
  }
  function stats(state){const cal=ensure(state);return {...cal.stats,activeMonths:cal.stats.activeMonths.length,upcoming:cal.events.filter(x=>x.status==='upcoming').length,missed:cal.events.filter(x=>x.status==='missed').length};}
  // Campus Calendar is an in-game planner. External calendar export is intentionally not supported.
  function dayCount(state,month){return dateFor(state,month,1).daysInMonth;}
  function monthGrid(state,month){
    const first=dateFor(state,month,1),offset=new Date(Date.UTC(first.year,first.month-1,1)).getUTCDay(),days=first.daysInMonth;
    return {year:first.year,month:first.month,monthName:first.monthName,offset,days,cells:[...Array(offset).fill(null),...Array.from({length:days},(_,i)=>i+1)]};
  }
  root.MSIMCampusCalendar=Object.freeze({ensure,sync,dateFor,monthLabel,list,all,complete,addPersonal,closeMonth,stats,dayCount,monthGrid});
})(window);
