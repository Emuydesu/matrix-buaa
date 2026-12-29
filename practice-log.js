'use strict';
// Read the existing per-mode stores. Only a new attempt archives the old grade.
const practiceLog = (() => {
  const get=id=>document.getElementById(id);
  const labels={daily:'日常练习',mixed:'综合刷题',paper:'历年试卷'};
  const read=key=>{
    try{return JSON.parse(localStorage.getItem(key))||{}}
    catch{return {}}
  };
  const graded=a=>Number.isFinite(a.score)||typeof a.ok==='boolean';
  function archive(a){
    if(graded(a)){
      const {time,score,ok}=a;
      const pick=/^[ABCD对错]{1,4}$/.test(a.text)?a.text:undefined;
      (a.past??=[]).push({time,score,ok,pick});
    }
    delete a.time;
    delete a.updated;
  }
  let mode='all',limit=30;
  function render(daily,db){
    const rows=[];
    const byId=new Map(db.map(q=>[q.i,q]));
    const paperItems=new Map();
    const picker=get('logPaper');
    const previous=picker.value;
    picker.replaceChildren(new Option('全部试卷',''));
    const append=(source,id,item,a)=>{
      if(!item||!a)return;
      const {q,exam}=item;
      const title=exam?exam.title+' · '+(q.sec==='解答题'?q.label+' · 解答题':q.sec+' · 第 '+q.label+' 题'):
        '日常第 '+q.num+' 题'+chapterLabel(q);
      const base={source,id,title,topic:q.topic,paper:exam?.id};
      const add=r=>{
        const score=Number.isFinite(r.score);
        const ok=score?r.score===q.pts:r.ok;
        const mark=score?r.score+' / '+q.pts+' 分':ok?'答对':'答错';
        const pick=r.pick??(!['填空','解答'].includes(q.type)?r.text:'');
        rows.push({...base,alt:r.alt,time:r.time,ok,mark,pick});
      };
      if(Array.isArray(a.past))a.past.filter(graded).forEach(add);
      if(graded(a))add(a);
      const draft=a.retry||a;
      if(!graded(draft)&&draft.text?.trim()){
        rows.push({...base,time:draft.updated,mark:draft.opened?'待自评':'草稿'});
      }
    };
    for(const a of daily.history){
      const q=byId.get(a.id);
      if(q)append('daily',a.id,{q},a);
    }
    for(const exam of matrixPapers){
      const answers=read('matrix-buaa.paper.v1.'+exam.id).answers||{};
      const before=rows.length;
      exam.items.forEach((q,i)=>{
        const id=exam.id+'/'+i;
        const item={exam,q};
        paperItems.set(id,item);
        append('paper',id,item,answers[i]);
      });
      if(rows.length>before)picker.add(new Option(exam.title,exam.id));
    }
    if([...picker.options].some(o=>o.value===previous))picker.value=previous;
    const mixed=read('matrix-buaa.mixed.v1').records||{};
    for(const [id,a] of Object.entries(mixed)){
      const q=id.startsWith('daily/')?byId.get(Number(id.slice(6))):null;
      append('mixed',id,q?{q}:paperItems.get(id),a);
    }
    rows.reverse().sort((a,b)=>(b.time||0)-(a.time||0));
    const tabs=document.querySelectorAll('#panel [data-log]');
    const list=get('history');
    function paint(){
      for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.log===mode));
      picker.hidden=mode!=='paper'||picker.options.length===1;
      const visible=rows.filter(r=>(mode==='all'||mode===r.source)&&(picker.hidden||!picker.value||r.paper===picker.value));
      const rated=visible.filter(r=>r.ok!=null);
      const pending=visible.length-rated.length;
      const stars=daily.favorites.length+(read('matrix-buaa.paper.v1.stars').length||0);
      get('summary').textContent='已评分 '+rated.length+' 次 · 草稿及待评 '+pending+' 题 · 共收藏 '+stars+' 题';
      list.replaceChildren();
      if(!visible.length)list.append(make('p','暂无记录。提交答案或保存草稿后，会显示在这里。','hint'));
      for(const row of visible.slice(0,limit)){
        const date=row.time?new Date(row.time).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'旧记录 · 时间未知';
        const entry=button('',()=>{
          get('panel').close();
          practiceLog.navigate(row.source,row.id,row.alt);
        },'log-entry');
        const line=make('span','','log-line');
        line.append(make('b',labels[row.source]),make('span',row.mark,row.ok==null?'pending':row.ok?'ok':'bad'));
        const name=make('span',row.title+(row.alt?' · 变式':''),'log-name');
        const meta=make('span',[row.topic,row.pick?'作答 '+row.pick:'',date].filter(Boolean).join(' · '),'log-meta');
        entry.append(line,name,meta);
        list.append(entry);
      }
      get('logMore').hidden=limit>=visible.length;
    }
    for(const tab of tabs)tab.onclick=()=>{mode=tab.dataset.log;limit=30;paint()};
    picker.onchange=()=>{limit=30;paint()};
    get('logMore').onclick=()=>{limit+=30;paint()};
    paint();
  }
  function open(daily,db){
    mode='all';limit=30;
    get('logPaper').value='';
    render(daily,db);
    get('panel').showModal();
    get('panel').scrollTop=0;
  }
  return {archive,open,render};
})();
