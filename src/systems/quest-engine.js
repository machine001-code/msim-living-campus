(function (root) {
  'use strict';
  const catalog = () => root.MSIM_QUEST_CATALOG || [];
  const campaigns = () => root.MSIM_CAMPAIGN_CATALOG || [];
  const MAX_ACTIVE = 3;
  function ensure(state) {
    if (!state) return null;
    state.questState ||= {version:2,active:[],completed:[],abandoned:[],expired:[],campaign:null,campaignArchive:[],lastRandomQuest:null};
    const st=state.questState;
    st.version=2;
    for (const key of ['active','completed','abandoned','expired','campaignArchive']) if(!Array.isArray(st[key]))st[key]=[];
    if(!Object.prototype.hasOwnProperty.call(st,'campaign'))st.campaign=null;
    return st;
  }
  function conditionValue(condition,metrics){return Number(metrics?.[condition.metric]||0);}
  function evaluateConditions(conditions,logic,metrics){
    const checks=(conditions||[]).map(c=>({metric:c.metric,target:Number(c.target||1),value:conditionValue(c,metrics),complete:conditionValue(c,metrics)>=Number(c.target||1)}));
    const complete=logic==='any'?checks.some(x=>x.complete):checks.every(x=>x.complete);
    const percent=checks.length?checks.reduce((n,x)=>n+(x.complete?1:Math.min(1,x.value/Math.max(1,x.target))),0)/checks.length*100:0;
    return {checks,complete,percent};
  }
  function questProgress(quest,metrics){
    const conditions=quest.conditions?.length?quest.conditions:[{metric:quest.metric,target:quest.target}];
    const result=evaluateConditions(conditions,quest.logic||'all',metrics);
    const first=result.checks[0]||{value:0,target:1};
    return {...result,value:first.value,target:first.target,percent:Math.round(result.percent)};
  }
  function canAccept(state,quest){
    const st=ensure(state);if(!st||!quest)return {ok:false,reason:'任务不存在。'};
    if(st.active.some(x=>x.id===quest.id))return {ok:false,reason:'该任务已经在进行中。'};
    if(st.completed.some(x=>x.id===quest.id)&&!quest.repeatable)return {ok:false,reason:'该任务已经完成。'};
    if(st.active.length>=MAX_ACTIVE)return {ok:false,reason:`同时最多进行${MAX_ACTIVE}个Quest。`};
    const completedIds=new Set(st.completed.map(x=>x.id));
    const missing=(quest.prerequisites||[]).filter(id=>!completedIds.has(id));
    if(missing.length)return {ok:false,reason:`需要先完成前置任务：${missing.join('、')}`};
    const minMonth=Number(quest.availableFromMonth||1),maxMonth=Number(quest.availableUntilMonth||state.duration||24);
    if(Number(state.month||1)<minMonth||Number(state.month||1)>maxMonth)return {ok:false,reason:'当前月份不在该任务开放期间。'};
    if(quest.programs?.length&&!quest.programs.includes(state.programId))return {ok:false,reason:'该任务不适用于当前硕士项目。'};
    return {ok:true};
  }
  function accept(state,id){
    const quest=catalog().find(x=>x.id===id);const check=canAccept(state,quest);if(!check.ok)return check;
    const st=ensure(state),month=Number(state.month)||1,duration=Number(quest.suggestedMonths)||3;
    const record={id,acceptedAt:month,acceptedAtMs:Date.now(),deadlineMonth:quest.noDeadline?null:month+duration-1,status:'active',progress:0};
    st.active.push(record);return {ok:true,quest,record};
  }
  function abandon(state,id){const st=ensure(state),i=st.active.findIndex(x=>x.id===id);if(i<0)return false;const [record]=st.active.splice(i,1);st.abandoned.push({...record,status:'abandoned',closedAt:Number(state.month)||1});return true;}
  function evaluate(state,metrics){
    if(!state)return [];const st=ensure(state),completed=[];
    for(const active of [...st.active]){
      const q=catalog().find(x=>x.id===active.id);if(!q)continue;
      const p=questProgress(q,metrics);active.progress=p.percent;active.current=p.value;active.target=p.target;active.conditions=p.checks;
      if(p.complete){
        const record={id:q.id,title:q.title,category:q.category,acceptedAt:active.acceptedAt,completedAt:Number(state.month)||active.acceptedAt,points:Number(q.points)||0,difficulty:q.difficulty||'standard',runId:state.meta?.runId||null};
        st.completed.push(record);st.active=st.active.filter(x=>x.id!==q.id);completed.push(record);
        root.MSIMAchievementEngine?.recordQuest(state,record);
      }else if(active.deadlineMonth&&Number(state.month)>Number(active.deadlineMonth)){
        st.expired.push({...active,status:'expired',closedAt:Number(state.month)||1});st.active=st.active.filter(x=>x.id!==q.id);
      }
    }
    if(st.campaign){
      const c=campaigns().find(x=>x.id===st.campaign.id);
      if(c){
        while(st.campaign.stage<c.stages.length){
          const stage=c.stages[st.campaign.stage],result=evaluateConditions(stage.conditions,stage.logic||'all',metrics);
          if(!result.complete)break;
          st.campaign.history.push({stage:stage.id,completedAt:Number(state.month)||1});st.campaign.stage++;
        }
        st.campaign.completed=st.campaign.stage>=c.stages.length;
        if(st.campaign.completed&&!st.campaign.completedAt){st.campaign.completedAt=Number(state.month)||1;st.campaignArchive.push({...st.campaign});}
      }
    }
    return completed;
  }
  function startCampaign(state,id){
    const c=campaigns().find(x=>x.id===id);if(!state||!c)return {ok:false,reason:'Campaign 不存在。'};
    const st=ensure(state);if(st.campaign&&!st.campaign.completed)return {ok:false,reason:'请先完成或放弃当前 Campaign。'};
    if(c.oncePerRun&&st.campaignArchive.some(x=>x.id===id))return {ok:false,reason:'本周目已经完成过该 Campaign。'};
    st.campaign={id,stage:0,history:[],startedAt:Number(state.month)||1,completed:false};return {ok:true,campaign:c};
  }
  function abandonCampaign(state){const st=ensure(state);if(!st.campaign||st.campaign.completed)return false;st.campaignArchive.push({...st.campaign,abandoned:true,closedAt:Number(state.month)||1});st.campaign=null;return true;}
  function campaignProgress(state,metrics){
    const st=ensure(state);if(!st.campaign)return null;const c=campaigns().find(x=>x.id===st.campaign.id);if(!c)return null;
    return {...c,stageIndex:st.campaign.stage,completed:!!st.campaign.completed,stages:c.stages.map((stage,i)=>{const result=evaluateConditions(stage.conditions,stage.logic||'all',metrics);return {...stage,done:i<st.campaign.stage,checks:result.checks,percent:i<st.campaign.stage?100:Math.round(result.percent)};})};
  }
  function list(state,metrics){
    const st=ensure(state);return catalog().map(q=>{const p=questProgress(q,metrics),active=st.active.find(x=>x.id===q.id),completed=st.completed.some(x=>x.id===q.id);const eligibility=canAccept(state,q);return {...q,...p,active:!!active,completed,activeRecord:active||null,eligible:eligibility.ok,lockedReason:eligibility.ok?'':eligibility.reason,attempts:st.completed.filter(x=>x.id===q.id).length};});
  }
  function summary(state){const st=ensure(state);return {active:st.active.length,completed:st.completed.length,abandoned:st.abandoned.length,expired:st.expired.length,campaignsCompleted:st.campaignArchive.filter(x=>x.completed).length,points:st.completed.reduce((n,x)=>n+(Number(x.points)||0),0)};}
  function draw(state,metrics,random=Math.random){const st=ensure(state);const available=list(state,metrics).filter(q=>q.eligible&&!q.active&&!q.completed);if(!available.length)return {ok:false,reason:'目前没有符合条件的可抽取任务。'};const previous=st.lastRandomQuest;const pool=available.length>1?available.filter(q=>q.id!==previous):available;const q=pool[Math.floor(Math.max(0,Math.min(.999999,random()))*pool.length)];const result=accept(state,q.id);if(result.ok)st.lastRandomQuest=q.id;return result;}
  root.MSIMQuestEngine=Object.freeze({catalog,campaigns,ensure,canAccept,accept,abandon,evaluate,startCampaign,abandonCampaign,campaignProgress,list,progressFor:questProgress,summary,draw,MAX_ACTIVE});
})(window);
