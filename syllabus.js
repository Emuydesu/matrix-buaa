'use strict';
// Only syllabus coverage is estimated here. These values do not affect grading.
const courseFit=(()=>{
  const bands={100:'直接覆盖',90:'直接应用',80:'紧密相关',65:'部分覆盖',45:'延伸方法',25:'仅概括提及',10:'未见明确要求'};
  const get=id=>courseCriteria[courseKeys[id]];
  function picker(id,after){
    const select=document.createElement('select');
    select.id=id;
    select.setAttribute('aria-label','按考试范围相关度筛选');
    for(const [v,t] of [['','全部相关度'],['100','100% · 直接覆盖'],['90','90% 及以上'],['80','80% 及以上'],['mid','65% – 80%'],['low','低于 65%']]){
      select.add(new Option(t,v));
    }
    after.after(select);
    return select;
  }
  function accepts(id,selection){
    if(!selection)return true;
    const n=get(id)?.[0];
    if(selection==='low')return n<65;
    if(selection==='mid')return n>=65&&n<=80;
    return n>=Number(selection);
  }
  function tile(button,id){
    const row=get(id);
    if(!row)return;
    const score=row[0]+'%';
    const label='考试范围相关度 '+score;
    button.dataset.fit=score;
    button.title=[button.title,label].filter(Boolean).join(' · ');
    button.setAttribute('aria-label',(button.getAttribute('aria-label')||button.textContent)+' · '+label);
  }
  function show(before,id,q){
    const old=before.previousElementSibling;
    if(old?.classList.contains('scope-fit'))old.remove();
    if(!q)return;
    const row=get(id);
    if(!row)return;
    const [n,area,item,reason]=row;
    const panel=document.createElement('details');
    panel.className='scope-fit';
    panel.dataset.tier=n>=90?'high':n>=65?'mid':'low';
    const summary=document.createElement('summary');
    const badge=document.createElement('strong');
    badge.textContent='考试范围相关度 '+n+'%';
    summary.append(badge,' '+bands[n]);
    const info=document.createElement('div');
    const topic=document.createElement('b');
    topic.textContent='本题考点 · '+q.topic;
    const target=document.createElement('p');
    target.textContent='大纲对照 · '+area+' / '+item;
    const note=document.createElement('p');
    note.textContent=reason;
    const ref=document.createElement('small');
    ref.textContent='依据《矩阵理论与应用 I》教学大纲第 2–3 页。百分比为考点与教学要求的匹配估计，不代表出题概率、题目难度或分值。综合题按整题的主要任务评估。';
    info.append(topic,target,note,ref);
    panel.append(summary,info);
    panel.addEventListener('keydown',event=>event.stopPropagation());
    before.before(panel);
  }
  return {picker,accepts,tile,show};
})();
