(function(root){
  'use strict';
  const data=()=>root.MSIM_COHORT_DATA||{students:[],alumni:[],clubs:[],events:[]};
  const clamp=(v,min=0,max=100)=>Math.max(min,Math.min(max,v));
  function hash(value){let h=2166136261;for(const c of String(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
  function rng(seed){let x=Number(seed)>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
  function pick(r,arr){return arr[Math.floor(r()*arr.length)]}
  function shuffle(r,arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function relation(){return {familiarity:2,trust:2,friendship:0,respect:0,collaboration:0,interactions:0,lastInteractionMonth:0}}
  function familyPrograms(programs,families){return programs.filter(p=>families.includes(p.family))}
  function ensure(state,programs){
    if(!state)return null;
    if(!state.cohort||state.cohort.version!==1){
      const d=data(),seed=hash(`${state.seed||1}:${state.institutionId||'campus'}:${state.programId||'program'}`),r=rng(seed);
      const campusFamilies=state.campusProfile?.programFamilies||[];
      const allPrograms=Array.isArray(programs)?programs:[];
      const current=allPrograms.find(p=>p.id===state.programId);
      const available=allPrograms.filter(p=>!campusFamilies.length||campusFamilies.includes(p.family));
      const candidates=shuffle(r,d.students||[]).slice(0,12);
      const peers=candidates.map((t,i)=>{
        const options=familyPrograms(available,t.families||[]);
        const same=options.filter(p=>p.family===current?.family);
        const chosen=pick(r,same.length?same:options.length?options:[current].filter(Boolean));
        const id=`${t.id}-${(seed+i).toString(36)}`;
        return {...JSON.parse(JSON.stringify(t)),id,kind:'student',programId:chosen?.id||state.programId,programName:chosen?.name||current?.name||'Graduate Program',cohortYear:1+Math.floor(r()*2),avatarSeed:hash(id),avatar:root.MSIMAvatar?.forId(id),relationship:relation(),status:'student',milestones:[],joinedMonth:1};
      });
      const alumni=shuffle(r,d.alumni||[]).slice(0,4).map((t,i)=>{const id=`${t.id}-${(seed+i+91).toString(36)}`;return {...JSON.parse(JSON.stringify(t)),kind:'alumni',id,avatarSeed:hash(id),avatar:root.MSIMAvatar?.forId(id),relationship:relation(),status:'alumni',contacted:false}});
      const clubs=(d.clubs||[]).filter(c=>(c.families||[]).includes('*')||(c.families||[]).some(f=>campusFamilies.includes(f)||f===current?.family)).map(c=>({...JSON.parse(JSON.stringify(c)),joined:false,contribution:0,role:'Member',lastEventMonth:0}));
      state.cohort={version:1,seed,peers,alumni,clubs,events:[],feed:[],collaborations:[],referrals:[],metrics:{peerContacts:0,studyGroups:0,clubEvents:0,alumniContacts:0,campusEvents:0,collaborationOutputs:0,clubLeadership:0},createdAtMonth:state.month||1};
      addFeed(state,'Welcome to campus. Your cohort and alumni network are ready.',state.month||1);
      const welcome=(d.events||[]).find(e=>e.id==='welcome-mixer');if(welcome)createEvent(state,welcome,r);
    }
    const c=state.cohort;
    c.peers=Array.isArray(c.peers)?c.peers:[];c.alumni=Array.isArray(c.alumni)?c.alumni:[];c.clubs=Array.isArray(c.clubs)?c.clubs:[];c.events=Array.isArray(c.events)?c.events:[];c.feed=Array.isArray(c.feed)?c.feed:[];c.collaborations=Array.isArray(c.collaborations)?c.collaborations:[];c.referrals=Array.isArray(c.referrals)?c.referrals:[];
    c.metrics={peerContacts:0,studyGroups:0,clubEvents:0,alumniContacts:0,campusEvents:0,collaborationOutputs:0,clubLeadership:0,...(c.metrics||{})};
    for(const p of [...c.peers,...c.alumni]){p.relationship={...relation(),...(p.relationship||{})};if(!p.avatar)p.avatar=root.MSIMAvatar?.forId(p.id);}
    return c;
  }
  function addFeed(state,text,month){const c=state.cohort;c.feed.unshift({id:`feed-${hash(`${month}:${text}:${c.feed.length}`)}`,month,text});c.feed=c.feed.slice(0,30)}
  function createEvent(state,template,r){const c=state.cohort;const invitees=shuffle(r,[...c.peers,...c.alumni]).slice(0,Math.min(3,c.peers.length));const event={id:`event-${hash(`${c.seed}:${state.month}:${template.id}:${c.events.length}`).toString(36)}`,templateId:template.id,title:template.title,category:template.category,description:template.description,month:state.month||1,status:'available',inviteeIds:invitees.map(x=>x.id),rewards:{network:template.network||0,stress:template.stress||0,research:template.research||0,leadership:template.leadership||0,preparation:template.preparation||0}};c.events.unshift(event);c.events=c.events.slice(0,18);return event}
  function person(state,id){const c=ensure(state);return [...c.peers,...c.alumni].find(x=>x.id===id)||null}
  function club(state,id){return ensure(state).clubs.find(x=>x.id===id)||null}
  function interact(state,id,action,courseId){const c=ensure(state),p=person(state,id);if(!p)return {ok:false,reason:'找不到这位校园联系人。'};const rel=p.relationship;const month=state.month||1;let message='';
    if(action==='coffee'){
      rel.familiarity=clamp(rel.familiarity+12);rel.trust=clamp(rel.trust+4);rel.friendship=clamp(rel.friendship+(p.kind==='alumni'?1:5));state.network=clamp((state.network||0)+2);if(p.kind==='alumni'){p.contacted=true;message=`与校友 ${p.name} 进行了 Coffee Chat。`;}else{c.metrics.peerContacts++;message=`与 ${p.name} 进行了 Coffee Chat。`}
    }else if(action==='study'){
      const e=(state.enrolled||[]).find(x=>x.courseId===courseId&&x.status==='in_progress');if(!e)return {ok:false,reason:'请先选择一门正在修读的课程。'};
      rel.familiarity=clamp(rel.familiarity+5);rel.trust=clamp(rel.trust+4);rel.collaboration=clamp(rel.collaboration+10);e.mastery=clamp((e.mastery||0)+8);e.progress=clamp((e.progress||0)+4);state.skills.teamwork=clamp((state.skills.teamwork||0)+1);c.metrics.studyGroups++;message=`与 ${p.name} 组成学习小组，推进了 ${courseId}。`;
    }else if(action==='help'){
      rel.familiarity=clamp(rel.familiarity+5);rel.trust=clamp(rel.trust+9);rel.friendship=clamp(rel.friendship+4);state.stress=clamp((state.stress||0)-1);message=`帮助 ${p.name} 解决了一个问题，信任有所提升。`;
    }else if(action==='collaborate'){
      if(p.kind==='alumni')return {ok:false,reason:'校友可以提供建议和引荐，但不能直接加入你的课程小组。'};
      rel.familiarity=clamp(rel.familiarity+6);rel.trust=clamp(rel.trust+5);rel.collaboration=clamp(rel.collaboration+12);let project=c.collaborations.find(x=>x.peerId===id&&x.status==='active');if(!project){project={id:`collab-${hash(`${c.seed}:${id}:${month}`).toString(36)}`,peerId:id,title:`${p.name} · Collaborative Project`,progress:0,sessions:0,status:'active',startedMonth:month};c.collaborations.push(project)}project.progress=clamp(project.progress+35,0,100);project.sessions++;message=`与 ${p.name} 推进合作项目（${project.progress}%）。`;if(project.progress>=100){project.status='completed';c.metrics.collaborationOutputs++;state.outputs||=[];state.outputs.push({title:project.title,type:'Collaborative Project',detail:`Completed with ${p.name}; ${project.sessions} collaboration sessions.`});state.skills.analytical=clamp((state.skills.analytical||0)+2);message+=` 已完成合作成果。`}
    }else if(action==='social'){
      rel.familiarity=clamp(rel.familiarity+8);rel.friendship=clamp(rel.friendship+10);rel.trust=clamp(rel.trust+2);state.network=clamp((state.network||0)+2);state.stress=clamp((state.stress||0)-3);message=`与 ${p.name} 参加校园活动，关系更加熟悉。`;
    }else return {ok:false,reason:'未知互动类型。'};
    rel.interactions++;rel.lastInteractionMonth=month;addFeed(state,message,month);return {ok:true,message,relationship:{...rel}};
  }
  function joinClub(state,id){const c=ensure(state),cl=c.clubs.find(x=>x.id===id);if(!cl)return {ok:false,reason:'社团不存在或当前校园没有开放该社团。'};if(cl.joined)return {ok:false,reason:'你已经加入该社团。'};if(c.clubs.filter(x=>x.joined).length>=2)return {ok:false,reason:'最多同时加入两个社团，避免固定承诺过多。'};cl.joined=true;cl.joinedMonth=state.month||1;cl.contribution=0;state.network=clamp((state.network||0)+2);addFeed(state,`加入了 ${cl.name}。`,state.month||1);return {ok:true,club:cl};}
  function attendClub(state,id){const c=ensure(state),cl=club(state,id);if(!cl||!cl.joined)return {ok:false,reason:'需要先加入该社团。'};if(cl.lastEventMonth===state.month)return {ok:false,reason:'本月已经参加过该社团活动。'};cl.lastEventMonth=state.month;cl.contribution=(cl.contribution||0)+1;state.network=clamp((state.network||0)+3);state.stress=clamp((state.stress||0)-1);for(const p of c.peers.filter(x=>(x.interests||[]).some(i=>(cl.skills||[]).includes(i))).slice(0,2)){p.relationship.familiarity=clamp(p.relationship.familiarity+3);p.relationship.friendship=clamp(p.relationship.friendship+2)}c.metrics.clubEvents++;addFeed(state,`参加了 ${cl.name} 的活动。`,state.month||1);return {ok:true,club:cl};}
  function promoteClub(state,id){const cl=club(state,id);if(!cl||!cl.joined)return {ok:false,reason:'需要先加入该社团。'};if(cl.role==='Officer')return {ok:false,reason:'你已经是社团干部。'};if((cl.contribution||0)<3)return {ok:false,reason:'至少参加三次社团活动后才能竞选干部。'};cl.role='Officer';ensure(state).metrics.clubLeadership++;state.skills.leadership=clamp((state.skills.leadership||0)+2);addFeed(state,`成为 ${cl.name} 的社团干部。`,state.month||1);return {ok:true,club:cl};}
  function attendEvent(state,id){const c=ensure(state),e=c.events.find(x=>x.id===id);if(!e||e.status!=='available')return {ok:false,reason:'活动不存在或已经结束。'};e.status='attended';const r=e.rewards||{};state.network=clamp((state.network||0)+Number(r.network||0));state.stress=clamp((state.stress||0)+Number(r.stress||0));state.skills.research=clamp((state.skills.research||0)+Number(r.research||0));state.skills.leadership=clamp((state.skills.leadership||0)+Number(r.leadership||0));state.preparation=(state.preparation||0)+Number(r.preparation||0);for(const id of e.inviteeIds||[]){const p=person(state,id);if(p){p.relationship.familiarity=clamp(p.relationship.familiarity+5);p.relationship.friendship=clamp(p.relationship.friendship+3);p.relationship.interactions++;p.relationship.lastInteractionMonth=state.month||1}}c.metrics.campusEvents++;addFeed(state,`参加了 ${e.title}。`,state.month||1);return {ok:true,event:e};}
  function askReferral(state,id){const c=ensure(state),p=person(state,id);if(!p||p.kind!=='alumni')return {ok:false,reason:'只有校友联系人可以提供行业引荐。'};const r=p.relationship;if(r.familiarity<18||r.trust<8)return {ok:false,reason:'先通过 Coffee Chat 建立更充分的联系，再请求引荐。'};if(c.referrals.some(x=>x.alumniId===id))return {ok:false,reason:'这位校友已经提供过一次引荐。'};c.referrals.push({alumniId:id,month:state.month||1,sector:p.sector,used:false});p.contacted=true;state.preparation=(state.preparation||0)+5;state.network=clamp((state.network||0)+4);addFeed(state,`${p.name} 同意提供 ${p.sector} 方向的职业引荐。`,state.month||1);return {ok:true,alumni:p};}
  function socialPulse(state,r){const c=ensure(state),available=c.peers.filter(p=>p.relationship.familiarity<55);if(!available.length)return null;const p=pick(r||Math.random,available);p.relationship.familiarity=clamp(p.relationship.familiarity+3);p.relationship.friendship=clamp(p.relationship.friendship+2);p.relationship.interactions++;p.relationship.lastInteractionMonth=state.month||1;addFeed(state,`在日常校园生活中与 ${p.name} 打了招呼。`,state.month||1);return p;}
  function advanceMonth(state,rngFn){const c=ensure(state),r=rngFn||Math.random,month=state.month||1;for(const p of c.peers){if(p.status==='student'&&r()<.055){const options=p.goal.toLowerCase().includes('phd')||p.goal.toLowerCase().includes('research')?['RA','Research Project']:['Internship','Club Officer','Job Interview'];p.status=pick(r,options);p.milestones.push({month,status:p.status});addFeed(state,`${p.name} 的近况：获得了 ${p.status==='RA'?'RA机会':p.status==='Internship'?'暑期实习':'新的校园发展机会'}。`,month)}const rel=p.relationship;if(month-(rel.lastInteractionMonth||0)>=5&&rel.familiarity>0)rel.familiarity=clamp(rel.familiarity-1);}
    const active=c.events.filter(e=>e.status==='available'&&e.month>=month-2);if(active.length<2){const templates=data().events||[];const recent=new Set(c.events.slice(0,3).map(e=>e.templateId));let pool=templates.filter(e=>!recent.has(e.id));if(!pool.length)pool=templates;createEvent(state,pick(r,pool),r)}c.events=c.events.filter(e=>e.status==='available'?e.month>=month-3:true).slice(0,18);addFeed(state,`进入 Month ${month}：校园社群和校友网络继续活动。`,month);}
  function metrics(state){const c=ensure(state);const people=[...c.peers,...c.alumni];const friends=people.filter(p=>p.relationship.friendship>=35).length;const peerFriends=c.peers.filter(p=>p.relationship.friendship>=35).length;const peerContacts=c.peers.filter(p=>p.relationship.interactions>0).length;const uniqueConnections=people.filter(p=>p.relationship.familiarity>=12).length;return {...c.metrics,peerContacts,friends,peerFriends,uniqueConnections,alumniContacts:c.alumni.filter(p=>p.contacted).length,clubsJoined:c.clubs.filter(x=>x.joined).length,clubLeadership:c.metrics.clubLeadership,availableEvents:c.events.filter(x=>x.status==='available').length,activeClubs:c.clubs.filter(x=>x.joined).length};}
  root.MSIMCohort=Object.freeze({data,ensure,metrics,person,club,interact,joinClub,attendClub,promoteClub,attendEvent,askReferral,socialPulse,advanceMonth,addFeed});
})(window);
