'use strict';
// A session has its own attempts. Only favorites are shared with the two sources.
function createMixed(view,{all,display,bookmarks,saveStars}){
  const local=location.protocol==='file:',storage='matrix-buaa.mixed.v1';
  const el=name=>document.getElementById('mx-'+name);
  view.innerHTML=`
    <div class="tools">
      <button id="mx-favs" aria-pressed="false">☆ 只看收藏</button>
      <select id="mx-topic" aria-label="综合知识点"><option value="">全部知识点</option></select>
      <select id="mx-from" aria-label="题目来源"><option value="">全部来源</option><option>日常练习</option><option>历年试卷</option></select>
      <select id="mx-type" aria-label="综合题型"><option value="">全部题型</option><option>单选</option><option>多选</option><option>判断</option><option>填空</option><option>解答</option></select>
      <select id="mx-state" aria-label="综合作答状态"><option value="">全部状态</option><option>未完成</option><option>错题</option><option>已答对</option></select>
      <input type="search" id="mx-search" aria-label="搜索综合题库" placeholder="题干、知识点或年份">
      <button id="mx-shuffle" aria-pressed="false">随机练习</button>
      <button id="mx-reset" class="reset">重置筛选</button>
    </div>
    <div class="line mx-meta"><b id="mx-count" aria-live="polite"></b><small id="mx-breakdown"></small><button id="mx-retry" class="end" hidden>重刷本组</button></div>
    <div id="mx-warning" role="status" class="warning"></div>
    <div id="mx-empty" hidden></div>
    <div class="split" id="mx-split">
      <div class="sheet">
        <div class="line"><b id="mx-kind"></b><small id="mx-pos"></small><button class="end" id="mx-star"></button></div>
        <small id="mx-source"></small>
        <div class="question" id="mx-question"></div>
        <div id="mx-work"></div>
        <div class="line controls"><button id="mx-prev">上一题</button><button class="solid" id="mx-submit"></button><button id="mx-next">下一题</button></div>
        <div class="line divider"><button id="mx-read">直接看解析</button><button id="mx-redo">重做本题</button><small class="end" id="mx-note"></small></div>
        <div id="mx-solution" aria-live="polite"></div>
      </div>
      <div class="side">
        <div class="line"><strong>综合进度</strong><small class="end" id="mx-progress"></small></div>
        <progress id="mx-bar"></progress><small id="mx-score"></small>
        <div id="mx-grid" class="tiles"></div>
        <button id="mx-gap">下一道未完成题</button>
        <div class="divider"><small>收藏与原题同步。综合作答单独保存在本浏览器，不影响日常进度和试卷分数。绿色为答对，红色为答错，黄色为草稿。</small></div>
        <button class="reset" id="mx-clear">清空综合作答，保留收藏</button>
      </div>
    </div>`;
  // Preserve the original categories, with overlapping topics across sources.
  const rules={
    '线性空间':/线性空间|子空间|直和|基与坐标|换基/,
    '线性变换':/像与核|线性映射|线性变换|正交变换|反射变换|坐标与换基/,
    '秩与方程组':/秩与方程组|解空间|零空间|矩阵方程|像与核|特征值与秩|最小二乘|满秩分解/,
    '内积与正定性':/内积|正定|正交化|Hermite|二次型/,
    '特征值与相似':/谱半径|谱分解|特征|Jordan|相似|多项式|初等因子|盖尔|谱定理|对角化/,
    '矩阵分解':/分解|广义逆|伪逆|奇异值|谱定理/,
    '矩阵范数':/矩阵范数|范数与奇异值|相容范数|谱范数|Frobenius 范数/,
    '矩阵级数':/Neumann|级数/,'矩阵序列':/幂收敛|幂序列|矩阵幂与级数/,
    '矩阵函数':/矩阵函数|矩阵指数|矩阵求导|微分方程|矩阵正弦|指数函数/,
    '盖尔圆盘':/盖尔|对角占优/,'谱半径':/谱半径/,'最小多项式':/最小多项式/,
    'Jordan 形与相似':/Jordan|相似|约旦/,'Smith 形与初等因子':/初等因子|不变因子|Smith|λ 矩阵|多项式矩阵/,
    '正规矩阵与谱定理':/正规|谱定理|酉对角化/,'可交换与正规矩阵':/可交换.*正规|正规.*交换/,
    '投影与幂等矩阵':/投影|幂等/,'广义逆与满秩分解':/满秩分解|伪逆|广义逆/,
    '奇异值分解':/奇异值|SVD/,'QR 分解':/QR/,'向量范数':/向量.*范数/,
    '酉矩阵与正交矩阵':/酉矩阵|正交矩阵|酉变换|正交变换/,'反射变换':/反射|Householder/,
    '像与核':/像与核|零空间|列空间|核与|求核/,'相容范数':/相容/,
    '坐标与换基':/坐标|换基/,'矩阵求导':/求导/,'Neumann 级数':/Neumann|几何级数/
  };
  function entry(q,p){
    const exam=p&&matrixPapers[p.n],cat=exam?q.cat:q.g,topic=cat+' '+q.topic;
    const from=exam?'历年试卷':'日常练习';
    const label=exam?exam.title+' · '+display(q):'雨X堂 · 日常第 '+q.num+' 题'+chapterLabel(q);
    const type=exam?(q.type==='选择'?'单选':q.type):q.t;
    const tags=new Set([cat==='线性空间与子空间'?'线性空间':cat]);
    if(!exam&&/奇异值|谱范数|Frobenius 范数/.test(q.topic))tags.add('范数与奇异值');
    if(!exam&&/内积|正交化|正交组|正交基|柯西/.test(q.topic))tags.add('内积与正交化');
    if(!exam&&/特征值|秩与|秩一/.test(q.topic))tags.add('特征值与秩');
    if(!exam&&/正交变换|保内积/.test(q.topic))tags.add('正交变换与基');
    if(!exam&&/矩阵方程/.test(q.topic))tags.add('矩阵方程');
    for(const [name,re] of Object.entries(rules))if(re.test(topic))tags.add(name);
    if([29,45,52,60,66,72].includes(q.ch4))tags.add('盖尔圆盘');
    const search=[label,...tags,q.topic,exam?q.q.replace(/<[^>]*>/g,''):q.q,...(q.o||[])].join(' ').toLowerCase();
    return {q,exam,id:exam?p.id:'daily/'+q.i,from,label,type,tags,search};
  }
  const pool=[];
  for(let j=0;j<Math.max(db.length,all.length);j++){
    if(db[j])pool.push(entry(db[j]));
    if(all[j])pool.push(entry(all[j].q,all[j]));
  }
  const topics=new Set(pool.flatMap(x=>[...x.tags]));
  for(const name of [...topics].sort((a,b)=>a.localeCompare(b,'zh-CN')))el('topic').add(new Option(name));
  courseFit.picker('mx-fit',el('topic'));
  const fields=['from','type','topic','state','search','fit'];
  let records={},last='',fav=false,order=[],queue=[],idx=0,peek=false;
  try{
    const s=JSON.parse(localStorage.getItem(storage));
    if(s && typeof s.records==='object' && s.records){
      records=s.records;last=s.last;fav=!!s.fav;
      if(Array.isArray(s.order))order=s.order;
      fields.forEach(k=>el(k).value=s.filters?.[k]||'');
    }
  }catch{}
  function persist(){
    const filters=Object.fromEntries(fields.map(k=>[k,el(k).value]));
    try{localStorage.setItem(storage,JSON.stringify({records,last,filters,fav,order}))}
    catch{el('warning').textContent='浏览器未能保存综合记录，请检查本地存储权限。'}
  }
  const marked=x=>x.exam?bookmarks.has(x.id):local?!!state.f[x.q.i]:state.favorites.includes(x.q.i);
  const result=x=>records[x.id]?.ok;
  const current=()=>queue[idx];
  function status(){
    el('favs').setAttribute('aria-pressed',fav);
    el('favs').textContent=(fav?'★':'☆')+' 只看收藏 · '+pool.filter(marked).length;
    el('shuffle').setAttribute('aria-pressed',!!order.length);
    el('shuffle').textContent=order.length?'恢复顺序':'随机练习';
    el('count').textContent='共 '+queue.length+' 题';
    const n=queue.filter(x=>!x.exam).length;
    el('breakdown').textContent='日常 '+n+' 题　历年卷 '+(queue.length-n)+' 题';
    el('retry').hidden=!queue.some(x=>result(x)!=null&&!records[x.id].retry);
    if(!current())return;
    el('star').textContent=marked(current())?'★ 已收藏':'☆ 收藏';
    el('star').setAttribute('aria-pressed',marked(current()));
    const graded=queue.filter(x=>result(x)!=null).length,correct=queue.filter(result).length;
    el('progress').textContent=graded+' / '+queue.length;
    el('score').textContent='答对 '+correct+'　答错 '+(graded-correct)+'　正确率 '+(graded?Math.round(100*correct/graded)+'%':'—');
    el('bar').max=queue.length;el('bar').value=graded;
    el('gap').disabled=graded===queue.length;
    for(const [i,b] of Array.from(el('grid').children).entries()){
      const x=queue[i],ok=result(x);
      b.className=ok!=null?(ok?'good':'miss'):records[x.id]?.text?'draft':'';
      b.classList.toggle('starred',marked(x));
      b.setAttribute('aria-current',String(i===idx));
    }
  }
  function refresh(target){
    const needle=el('search').value.trim().toLowerCase(),s=el('state').selectedIndex;
    queue=pool.filter(x=>courseFit.accepts(x.id,el('fit').value)&&(!fav||marked(x))&&(!el('topic').value||x.tags.has(el('topic').value))&&
      (!el('from').value||x.from===el('from').value)&&(!el('type').value||x.type===el('type').value)&&
      (!s||result(x)===[null,undefined,false,true][s])&&x.search.includes(needle));
    if(order.length){
      const rank=new Map(order.map((id,i)=>[id,i]));
      queue.sort((a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity));
    }
    el('empty').hidden=!!queue.length;el('split').hidden=!queue.length;
    el('empty').textContent=fav&&!pool.some(marked)?'还没有收藏。点击日常练习、历年试卷或综合刷题中的 ☆ 即可加入。':'没有匹配的题目，请调整条件或重置筛选。';
    el('grid').replaceChildren(...queue.map((x,i)=>{
      const b=document.createElement('button');b.textContent=i+1;b.title=x.label;
      b.setAttribute('aria-label',(i+1)+' · '+x.label);courseFit.tile(b,x.id);b.onclick=()=>go(i);return b;
    }));
    go(Math.max(0,queue.findIndex(x=>x.id===target)),false);
  }
  function go(i,scroll=true){
    idx=i;peek=false;
    if(!current()){status();persist();return}
    last=current().id;persist();draw();status();
    const grid=el('grid'),active=grid.children[i];
    grid.scrollTop+=active.getBoundingClientRect().top-grid.getBoundingClientRect().top-118;
    if(scroll)view.querySelector('.sheet').scrollIntoView({block:'start'});
  }
  function append(box,text){
    if(current().exam)box.innerHTML=text;
    else if(local)box.innerHTML=fmt(text);
    else box.replaceChildren(fmt(text));
  }
  function draw(){
    const {q,id,exam,from,label,type}=current(),saved=records[id]??={};
    const a=saved.retry||saved;
    const manual=type==='填空'||type==='解答',open=peek||a.opened;
    const work=el('work'),submit=el('submit'),solution=el('solution');
    el('kind').textContent=from+' · '+type;el('pos').textContent=(idx+1)+' / '+queue.length;
    el('source').textContent=label+(q.n?' · '+q.n:'')+(type==='多选'?' · 全部选对才计分':'');
    courseFit.show(el('question'),id,q);
    append(el('question'),q.q);
    el('prev').disabled=idx===0;el('next').disabled=idx===queue.length-1;
    el('read').hidden=!!open;el('redo').hidden=!open;
    el('redo').textContent=peek?'返回作答':'重做本题';
    el('note').textContent=peek?'自主复习 · 未计分':manual?'对照解析后自评':saved.retry?'重刷中 · 提交后更新成绩':'查看解析不计分';
    submit.hidden=!!open;submit.disabled=!a.text?.trim();submit.textContent=manual?'对照答案自评':'提交答案';
    work.replaceChildren();solution.replaceChildren();
    if(manual){
      const t=document.createElement('textarea');t.rows=type==='填空'?3:6;
      t.setAttribute('aria-label','综合作答');t.placeholder='输入答案或推导过程，草稿自动保存。';
      t.value=a.text||'';t.readOnly=!!open;
      t.oninput=()=>{const changed=!!a.text!==!!t.value;a.text=t.value;a.updated=Date.now();submit.disabled=!a.text.trim();persist();if(changed)status()};
      work.append(t);
    }else{
      const opts=document.createElement('div');opts.className='answers'+(!exam&&type!=='判断'?' mx-options':'');
      const keys=type==='判断'?'对错':exam?'AB':'ABCD';
      for(const [j,v] of [...keys].entries()){
        const b=document.createElement('button');b.textContent=v;b.disabled=!!open;
        if(!exam&&type!=='判断'){const body=document.createElement('span');append(body,q.o[j]);b.append(body)}
        const on=!!a.text?.includes(v);
        b.setAttribute('aria-pressed',on);
        b.className=open&&q.a.includes(v)?'good':on?(open?'miss':'chosen'):'';
        b.onclick=()=>{
          a.text=type==='多选'?(on?a.text.replace(v,''):[...(a.text||''),v].sort().join('')):v;
          a.updated=Date.now();persist();draw();status();work.firstChild.children[j].focus({preventScroll:true});
        };
        opts.append(b);
      }
      work.append(opts);
    }
    function grade(ok){
      if(saved.retry){
        if(!local)practiceLog.archive(saved);
        a.past=saved.past;
      }
      a.time=Date.now();a.ok=ok;a.opened=true;records[id]=a;
    }
    submit.onclick=()=>{a.updated=Date.now();a.opened=true;if(!manual)grade(a.text===q.a);persist();draw();status()};
    el('read').onclick=()=>{peek=true;draw()};
    el('redo').onclick=()=>{
      if(!peek){if(!local)practiceLog.archive(a);delete a.ok;delete a.opened;if(!manual)delete a.text}
      peek=false;persist();draw();status();
    };
    if(open){
      solution.innerHTML='<div class="why"><div class="result"></div><div class="line mx-rating"></div><div class="topic"></div><div class="theory"></div><div class="topic">解题过程</div><ol></ol></div>';
      const box=solution.querySelector('.result');
      box.classList.add(a.ok==null?'ungraded':a.ok?'good':'miss');
      box.textContent=(a.ok==null?'':(a.ok?'回答正确':'回答错误')+(manual?'':' · 你的答案 '+a.text)+'　')+'参考答案　';
      const ans=document.createElement('span');append(ans,q.a);box.append(ans);
      solution.querySelector('.topic').textContent='知识点 · '+q.topic;
      const theory=solution.querySelector('.theory');
      append(theory,q.summary);
      const refs=exam?[q.link,...(q.more||[])]:q.refs;
      if(exam&&!exam.src&&!q.link.startsWith('6-'))refs.push('6-'+q.review);
      knowledge.attach(theory,refs,local?sources:null);
      const steps=solution.querySelector('ol');
      for(const text of q.steps){const li=document.createElement('li');append(li,text);steps.append(li)}
      if(!exam)showChapterNotes(solution,q);
      if(manual){
        const rate=solution.querySelector('.mx-rating');
        rate.append('自评');
        for(const ok of [true,false]){
          const b=document.createElement('button');b.textContent=ok?'答对了':'加入错题';
          if(a.ok===ok)b.className='chosen';
          b.onclick=()=>{peek=false;grade(ok);persist();draw();status()};
          rate.append(b);
        }
      }
      if(exam&&local&&typeof attachOriginalPages==='function')attachOriginalPages(solution.querySelector('.why'),exam,exam.items.indexOf(q));
      const next=document.createElement('button');
      next.textContent=idx+1<queue.length?'下一题 →':'返回首题';next.className='solid';
      next.onclick=()=>go((idx+1)%queue.length);solution.append(next);
    }
    formulaLayout.format(el('question'),work,solution);formulaLayout.fit(view);
  }
  el('star').onclick=()=>{
    const x=current(),remove=marked(x);
    if(x.exam){
      if(remove)bookmarks.delete(x.id);else bookmarks.add(x.id);
      try{saveStars()}catch{el('warning').textContent='无法保存试卷收藏。'}
    }else{
      if(local)state.f[x.q.i]=!remove;
      else if(remove)state.favorites=state.favorites.filter(id=>id!==x.q.i);
      else state.favorites.push(x.q.i);
      save();
    }
    if(fav&&remove)refresh(queue[idx+1]?.id||queue[idx-1]?.id);
    else status();
  };
  el('prev').onclick=()=>go(idx-1);el('next').onclick=()=>go(idx+1);
  el('gap').onclick=()=>{
    for(let k=1;k<=queue.length;k++){
      const j=(idx+k)%queue.length;
      if(result(queue[j])==null){go(j);break}
    }
  };
  // Retain the previous grade until the new attempt is submitted or self-rated.
  el('retry').onclick=()=>{
    for(const x of queue)if(result(x)!=null)records[x.id].retry??={};
    go(0,false);
  };
  el('clear').onclick=()=>{
    if(confirm('清空全部综合作答和草稿？原题收藏、日常练习与试卷分数会保留。')){records={};refresh(last)}
  };
  el('shuffle').onclick=()=>{
    if(order.length)order=[];
    else{
      order=pool.map(x=>x.id);
      for(let i=order.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];
      }
    }
    refresh();
  };
  el('reset').onclick=()=>{fields.forEach(k=>el(k).value='');order=[];fav=false;refresh()};
  el('favs').onclick=()=>{fav=!fav;refresh()};
  for(const k of fields)el(k)[k==='search'?'oninput':'onchange']=()=>refresh();
  function shortcut(e){
    if(!current()||e.ctrlKey||e.altKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    const k=e.key.toLowerCase();
    if(k==='arrowleft')el('prev').click();
    if(k==='arrowright')el('next').click();
    if(k==='enter'&&!el('submit').hidden&&(e.target===document.body||el('work').contains(e.target))){
      e.preventDefault();el('submit').click();
    }
    if(/^[a-d1-4]$/.test(k))el('work').querySelectorAll('button')['abcd1234'.indexOf(k)%4]?.click();
  }
  function resume(id){
    if(!queue.some(x=>x.id===id)){
      fields.forEach(k=>el(k).value='');fav=false;
      refresh(id);
    }
    go(queue.findIndex(x=>x.id===id));
  }
  return {open:()=>refresh(last),shortcut,resume};
}
