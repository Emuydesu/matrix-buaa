'use strict';

/* ===== 练习记录 ===== */
// Read the existing per-mode stores. Only a new attempt archives the old grade.
const practiceLog = (() => {
  const get=id=>document.getElementById(id);
  const labels={daily:'日常练习',mixed:'综合刷题',paper:'历年试卷',mock:'模拟试卷'};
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
        append(exam.mock?'mock':'paper',id,item,answers[i]);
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
      for(const opt of picker.options){
        opt.hidden=!!opt.value && !!matrixPapers.find(p=>p.id===opt.value)?.mock!==(mode==='mock');
      }
      if(picker.selectedOptions[0]?.hidden)picker.value='';
      picker.hidden=!['paper','mock'].includes(mode)||![...picker.options].some(o=>o.value&&!o.hidden);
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

/* ===== 日常练习 ===== */
const $ = id => document.getElementById(id);
const key = 'matrix-buaa.practice.v1';
const empty = () => ({history:[], favorites:[], last:null});
let db, sources, state, results, list, pos, cur, pick, done, reading, alt, random=false;
const make = (tag,text,cls='') => {
  const el=document.createElement(tag);
  el.className=cls;
  el.textContent=text;
  return el;
};
function button(text,fn,cls=''){
  const b=make('button',text,cls);
  b.onclick=fn;
  return b;
}
function fmt(s){
  const part=document.createDocumentFragment();
  const blocks=s.split(/(\[[^\[\]]*;[^\[\]]*\])/g);
  blocks.forEach((text,i)=>{
    if(i%2===0){part.append(text);return}
    const rows=text.slice(1,-1).split(';').map(row=>row.split(','));
    const m=make('span','','matrix');
    m.style.gridTemplateColumns='repeat('+rows[0].length+', auto)';
    for(const cell of rows.flat())m.append(make('span',cell));
    part.append(m);
  });
  return part;
}
function warn(message){ $('msg').hidden=false; $('msg').textContent=message }
function valid(s){
  return s && Array.isArray(s.history) && Array.isArray(s.favorites) &&
    s.favorites.every(Number.isInteger) && (s.last===null || Number.isInteger(s.last)) &&
    s.history.every(x=>x && Number.isInteger(x.id) && typeof x.ok==='boolean' &&
      /^[ABCD对错]{1,4}$/.test(x.pick) && Number.isFinite(x.time) && typeof x.alt==='boolean');
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}
  catch{warn('浏览器未能保存记录，请导出备份并检查网站存储权限。')}
}
function rebuild(){
  results=new Map(state.history.map(x=>[x.id,x.ok]));
}
function filter(resume=false,target=null){
  const mode=$('mode').selectedIndex;
  const term=$('search').value.trim().toLowerCase();
  const fit=$('fit-filter').value;
  list=practiceScope().filter(x=>{
    if(!courseFit.accepts('daily/'+x.i,fit))return false;
    if(mode===1 && results.has(x.i))return false;
    if(mode===2 && results.get(x.i)!==false)return false;
    if(mode===3 && !state.favorites.includes(x.i))return false;
    if($('type').selectedIndex && x.t!==$('type').value)return false;
    if($('topic').selectedIndex && x.g!==$('topic').value)return false;
    if(!term)return true;
    if(/^\d+$/.test(term))return questionNumber(x)===Number(term);
    return [x.q,...x.o,x.topic,x.variant?.q,...(x.variant?.o||[])].join(' ').toLowerCase().includes(term);
  });
  if(random)for(let j=list.length-1;j>0;j--){
    const k=Math.floor(Math.random()*(j+1));
    [list[j],list[k]]=[list[k],list[j]];
  }
  const id=resume ? state.last : target;
  show(Math.max(0,list.findIndex(x=>x.i===id)));
}
function jump(id,alternate=false){
  setChapter(0);
  for(const name of ['mode','type','topic','fit-filter'])$(name).selectedIndex=0;
  $('search').value='';
  filter(false,id);
  if(alternate)show(pos,true);
  toTop();
}
function toTop(){document.querySelector('article').scrollIntoView({block:'start'})}
function goTo(j){show(j);toTop()}
function grid(){
  const scope=practiceScope();
  const answered=scope.filter(x=>results.has(x.i)).length;
  const right=scope.filter(x=>results.get(x.i)).length;
  $('count').textContent=answered+' / '+scope.length;
  $('bar').max=scope.length;
  $('bar').value=answered;
  const stats=[[right,'答对'],[answered-right,'答错'],[answered?Math.round(right/answered*100)+'%':'—','正确率']];
  $('stats').replaceChildren(...stats.map(([n,t])=>{
    const el=make('div',t,'hint');el.prepend(make('b',n));return el;
  }));
  $('range').textContent='共 '+list.length+' 题';
  $('position').textContent=list.length ? (pos+1)+' / '+list.length : '';
  $('grid').replaceChildren(...list.map((x,j)=>{
    const status=results.has(x.i)?results.get(x.i)?'ok':'bad':'';
    const b=button(questionNumber(x),()=>goTo(j),status+(j===pos?' here':''));
    b.title=x.q;
    b.setAttribute('aria-label','第 '+questionNumber(x)+' 题 '+({ok:'答对',bad:'答错'}[status]||'未做'));
    courseFit.tile(b,'daily/'+x.i);
    if(j===pos)b.setAttribute('aria-current','true');
    return b;
  }));
  const here=$('grid').querySelector('.here');
  if(here)$('grid').scrollTop+=here.getBoundingClientRect().top-$('grid').getBoundingClientRect().top-145;
}
function show(j,alternate=list[j]?.defaultAlt){
  pos=j;
  const x=list[pos];
  alt=!!(x?.variant&&alternate);
  cur=alt?{...x,...x.variant}:x;
  pick='';done=reading=false;
  grid();
  $('explain').hidden=true;
  $('explain').replaceChildren();
  $('prev').disabled=!pos;
  $('next').disabled=pos>=list.length-1;
  $('go').disabled=true;
  $('go').textContent='提交答案';
  $('again').hidden=true;
  $('version').hidden=!cur?.variant;
  $('opts').replaceChildren();
  $('fav').hidden=$('read').hidden=!cur;
  $('tag').textContent=$('note').textContent='';
  courseFit.show($('stem'),'daily/'+cur?.i,cur);
  knowledge.sourceLabel(cur);
  if(!cur){$('stem').textContent='没有符合条件的题目，请调整筛选条件。';return}
  state.last=cur.i;
  save();
  $('tag').textContent=(cur.slot?slotLabel(cur.slot):'第 '+cur.num+' 题')+' · '+cur.t+' · '+cur.g;
  $('stem').replaceChildren(fmt(cur.q));
  $('note').textContent=[cur.n,cur.t==='多选'?'多选题，全部选对才计为正确':''].filter(Boolean).join(' · ');
  $('version').textContent=alt?'切回原题':cur.variant?.q?'换个问法':'换选项顺序';
  star();paint();
}
function star(){
  const fav=state.favorites.includes(cur.i);
  $('fav').textContent=fav?'★ 已收藏':'☆ 收藏';
  $('fav').setAttribute('aria-pressed',fav);
}
function paint(){
  $('opts').className=cur.t==='多选'?'multi':'';
  $('opts').replaceChildren(...cur.o.map((v,j)=>{
    const k=(cur.t==='判断'?'对错':'ABCD')[j],sel=pick.includes(k);
    const b=button('',()=>{
      pick=cur.t==='多选'?(sel?pick.replace(k,''):[...pick,k].sort().join('')):k;
      paint();
      $('opts').children[j].focus({preventScroll:true});
    });
    const body=make('span','');
    body.append(fmt(v));
    b.append(make('i',k),body);
    b.setAttribute('aria-pressed',sel);
    b.disabled=done||reading;
    b.className=(done||reading)?(cur.a.includes(k)?'ok':sel?'bad':''):sel?'on':'';
    return b;
  }));
  formulaLayout.format($('stem'),$('opts'));
  $('go').disabled=reading||!pick;
}
function advance(){
  if(pos+1<list.length)goTo(pos+1);
  else {filter();toTop()}
}
function explain(){
  $('again').hidden=false;$('read').hidden=true;
  const box=$('explain');
  box.hidden=false;
  const ok=pick===cur.a;
  const note=reading?'自主复习 · 未计分':(ok?'回答正确':'回答错误')+'　你的答案 '+pick;
  box.append(make('div',note+'　参考答案 '+cur.a,'result '+(reading?'':ok?'ok':'bad')));
  const lesson=make('div','','lesson');
  const summary=make('p',''); summary.append(fmt(cur.summary));
  lesson.append(make('b','知识点 · '+cur.topic),summary);
  knowledge.attach(lesson,cur.refs);
  const steps=make('ol','');
  for(const step of cur.steps){
    const item=make('li','');item.append(fmt(step));steps.append(item);
  }
  const review=make('details','');
  review.append(make('summary','一句话复盘'),fmt(cur.e));
  box.append(lesson,make('h2','解题过程'),steps,review);
  showChapterNotes(box,cur);
  formulaLayout.format(box);
  const links=make('div','','row');
  for(const id of cur.related||[]){
    const x=db.find(it=>it.i===id);
    if(x)links.append(button('对照练习 · 第 '+x.num+' 题',()=>jump(id)));
  }
  if(links.childElementCount)box.append(links);
  const bottom=make('div','','row');
  bottom.append(button('重做本题',()=>{show(pos,alt);toTop()}),button(pos+1<list.length?'下一题 →':'重新练习',advance,'primary push'));
  box.append(bottom);
  if(box.getBoundingClientRect().top>innerHeight-175)box.scrollIntoView({block:'start'});
}
function records(){
  practiceLog.render(state,db);
}
function bind(){
  for(const id of ['mode','type','topic','fit-filter'])$(id).onchange=()=>filter();
  $('search').oninput=()=>filter();
  $('mix').onclick=()=>{random=!random;$('mix').textContent=random?'恢复顺序':'随机练习';filter()};
  $('prev').onclick=()=>goTo(pos-1);
  $('next').onclick=()=>goTo(pos+1);
  $('again').onclick=()=>show(pos,alt);
  $('version').onclick=()=>show(pos,!alt);
  $('fav').onclick=()=>{
    if(state.favorites.includes(cur.i))state.favorites=state.favorites.filter(i=>i!==cur.i);
    else state.favorites.push(cur.i);
    star();save();
  };
  $('go').onclick=()=>{
    if(done){advance();return}
    if(!pick||reading)return;
    done=true;
    const ok=pick===cur.a;
    state.history.push({time:Date.now(),id:cur.i,pick,ok,alt});
    results.set(cur.i,ok);save();grid();paint();
    $('go').textContent=pos+1<list.length?'继续 →':'重新练习';
    explain();
  };
  $('read').onclick=()=>{reading=true;pick='';paint();explain()};
  $('settings').onclick=()=>{practiceLog.open(state,db)};
  $('close').onclick=()=>$('panel').close();
  $('clear').onclick=()=>{
    if(!confirm('清空此浏览器的日常练习答题记录？收藏会保留。'))return;
    state.history=[];rebuild();save();records();filter(true);
  };
  $('backup').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));
    a.download='matrix-buaa-progress.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  };
  $('restore').onclick=()=>$('restoreFile').click();
  $('restoreFile').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    e.target.value='';
    try{
      const data=JSON.parse(await file.text());
      if(!valid(data))throw Error();
      if(!confirm('用备份替换本机的日常练习记录和日常收藏？'))return;
      state=data;rebuild();save();records();filter(true);
    }catch{alert('无法读取该备份，请选择从本站导出的记录。')}
  };
  document.onkeydown=e=>{
    if($('panel').open||/INPUT|SELECT/.test(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey||!cur)return;
    let j='abcd'.indexOf(e.key.toLowerCase());if(j<0)j='1234'.indexOf(e.key);
    if(j>=0)$('opts').children[j]?.click();
    if(e.key==='Enter' && (e.target===document.body || $('opts').contains(e.target))){e.preventDefault();$('go').click()}
    if(e.key==='ArrowLeft')$('prev').click();
    if(e.key==='ArrowRight')$('next').click();
  };
}
async function start(){
  const res=await fetch('./data/questions.json',{cache:'no-cache'});
  if(!res.ok)throw Error('题库载入失败');
  const data=await res.json();
  sources=data.sources;
  db=data.questions.map((x,j)=>({...x,num:j+1}));
  for(const g of new Set(db.map(x=>x.g)))$('topic').add(new Option(g));
  $('msg').hidden=true;
  state=empty();
  try{
    const old=JSON.parse(localStorage.getItem(key));
    if(valid(old))state=old;
  }catch{warn('无法读取本地记录，请检查浏览器设置。')}
  courseFit.picker('fit-filter',$('topic'));
  setupChapter(()=>filter());
  rebuild();bind();$('app').hidden=false;filter(!chapterOnly());
  window.dispatchEvent(new Event('practice-ready'));
}
start().catch(()=>warn('题库载入失败，请刷新页面。离线调试请通过本地 HTTP 服务打开。'));

/* ===== 综合刷题 ===== */
// A session has its own attempts. Only favorites are shared with the two sources.
function createMixed(view,{all,display,bookmarks,saveStars}){
  const local=location.protocol==='file:',storage='matrix-buaa.mixed.v1';
  const el=name=>document.getElementById('mx-'+name);
  view.innerHTML=`
    <div class="tools">
      <button id="mx-favs" aria-pressed="false">☆ 只看收藏</button>
      <select id="mx-topic" aria-label="综合知识点"><option value="">全部知识点</option></select>
      <select id="mx-from" aria-label="题目来源"><option value="">全部来源</option><option>日常练习</option><option>历年试卷</option><option>模拟试卷</option></select>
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
    const from=exam?.mock?'模拟试卷':exam?'历年试卷':'日常练习';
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
    const sims=queue.filter(x=>x.exam?.mock).length;
    el('breakdown').textContent='日常 '+n+' 题　历年卷 '+(queue.length-n-sims)+' 题　模拟卷 '+sims+' 题';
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
    el('empty').textContent=fav&&!pool.some(marked)?'还没有收藏。点击日常练习、历年试卷、模拟试卷或综合刷题中的 ☆ 即可加入。':'没有匹配的题目，请调整条件或重置筛选。';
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
      if(exam&&!exam.mock&&local&&typeof attachOriginalPages==='function')attachOriginalPages(solution.querySelector('.why'),exam,exam.items.indexOf(q));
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

/* ===== 历年试卷及模式切换 ===== */
// The independent paper workspace never writes to the daily practice keys.
(() => {
  const main=document.querySelector('main');
  const modes=document.createElement('div'), desk=document.createElement('div');
  modes.id='paperModes'; desk.id='paperDesk'; desk.hidden=true;
  main.before(modes,desk);
  modes.innerHTML='<button>日常练习</button><button>综合刷题</button><button>历年试卷</button><button>模拟试卷</button>';
  const [normal,mixed,exams,mocks]=modes.children;
  const route=p=>(p.mock?'#mocks/':'#papers/')+p.id;
  let mockMode=false,group=[];
  const el=id=>desk.querySelector('#paper-'+id);
  const local=location.protocol==='file:';
  let paper,store,key,pos,showSolution=false;
  const isAuto=q=>['判断','选择'].includes(q.type);
  const prefix='matrix-buaa.paper.v1.';
  const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??fallback}catch{return fallback}};
  // The compilation identifies the two previously mixed bundles by exam year.
  const legacy={olda:['06a/0','06a/1','06a/2','06a/3','05a/5','05a/6','05a/7'],
    oldfrag:['05a/8','05a/9','06a/4','06a/5','06a/6']};
  const moved=id=>{
    if(typeof id!=='string')return id;
    const [k,n]=id.split('/');
    return legacy[k]?.[n]??id;
  };
  const oldTarget=id=>Object.prototype.hasOwnProperty.call(legacy,id)?legacy[id][read(id,{})?.pos]||legacy[id][0]:null;
  function migrateBundles(){
    if(read('mapped-2005-06',false))return;
    try{
      const updates={};
      for(const [k,ids] of Object.entries(legacy)){
        const old=read(k,null);
        if(!old?.answers)continue;
        ids.forEach((id,i)=>{
          const [dest,j]=id.split('/');
          const store=updates[dest]??=read(dest,null)??{pos:0,answers:{}};
          if(old.answers[i])store.answers[j]??=old.answers[i];
          if(i===old.pos && (read('last','')===k||!store.pos))store.pos=Number(j);
        });
      }
      const last=oldTarget(read('last',''));
      if(last)updates.last=last.split('/')[0];
      const stars=read('stars',[]);
      if(stars.some(id=>id!==moved(id)))updates.stars=[...new Set(stars.map(moved))];
      const key='matrix-buaa.mixed.v1';
      const mixed=JSON.parse(localStorage.getItem(key));
      if(mixed?.records){
        for(const [id,a] of Object.entries(mixed.records)){
          if(id===moved(id))continue;
          mixed.records[moved(id)]??=a;
          delete mixed.records[id];
        }
        mixed.last=moved(mixed.last);
        if(Array.isArray(mixed.order))mixed.order=mixed.order.map(moved);
        localStorage.setItem(key,JSON.stringify(mixed));
      }
      for(const [name,v] of Object.entries(updates))localStorage.setItem(prefix+name,JSON.stringify(v));
      localStorage.setItem(prefix+'mapped-2005-06','true');
    }catch(e){console.warn('早年卷记录迁移未完成，原记录已保留',e)}
  }
  migrateBundles();
  const bookmarks=new Set(read('stars',[]));
  const all=matrixPapers.flatMap((p,n)=>p.items.map((q,i)=>({q,n,i,id:p.id+'/'+i})));
  let matches=[],paperIndex=0,total=0,autoTotal=0;
  const itemKey=i=>paper.id+'/'+i;
  const display=q=>q.sec==='解答题'?q.label+' · 解答题':q.sec+' · 第 '+q.label+' 题';
  const examView=document.createElement('div'),mixedView=document.createElement('div');
  mixedView.id='mixedView';mixedView.hidden=true;
  desk.append(examView,mixedView);
  examView.innerHTML=`
    <div class="line cap"><select id="paper-choose" aria-label="选择历年试卷"></select>
      <small id="paper-info"></small><small class="end" id="paper-status"></small></div>
    <div class="tools">
      <select id="paper-scope" aria-label="练习范围和收藏"><option>本卷全部</option><option>本卷收藏</option><option>跨卷练习</option><option>跨卷收藏</option></select>
      <select id="paper-concept" aria-label="按知识点筛选"></select>
      <small id="paper-found"></small><button class="end" id="paper-all">返回整卷</button>
      <select id="paper-jump" aria-label="筛选结果"></select>
    </div>
    <small id="paper-notice"></small>
    <div id="paper-warning" class="warning" role="status"></div>
    <div id="paper-empty" hidden>当前范围没有匹配题目。可切换知识点或返回整卷，点击题目旁的 ☆ 加入收藏。</div><div class="split" id="paper-split"><div class="sheet">
      <div class="line"><b id="paper-kind"></b><small id="paper-value"></small><small id="paper-index"></small><button class="end" id="paper-star"></button></div>
      <div class="question" id="paper-prompt"></div><div id="paper-work"></div>
      <div class="line controls"><button id="paper-prev">上一题</button><button id="paper-grade" class="solid"></button><button id="paper-next">下一题</button></div>
      <div class="line divider"><button id="paper-view">直接看解析</button><button id="paper-redo">重做本题</button><small class="end" id="paper-note"></small></div>
      <div id="paper-explain" aria-live="polite"></div>
    </div><div class="side">
      <div class="line"><strong>本卷得分</strong><small class="end" id="paper-count"></small></div>
      <span class="big" id="paper-total"></span><small id="paper-max"></small>
      <progress max="23" id="paper-progress"></progress><small id="paper-breakdown"></small>
      <div id="paper-map"></div>
      <div class="divider"><small>绿为满分，红为失分，黄为待评。判断与选择自动判分，填空和大题对照解析自评。每题按本次得分统计。</small></div>
      <button id="paper-gap">下一道未评分题</button>
      <div><button id="paper-clear" class="reset">清空本卷作答，保留收藏</button></div>
    </div></div>`;
  const section=label=>{const opt=document.createElement('optgroup');opt.label=label;el('choose').append(opt);return opt};
  const ordered=['26jan','25s','2024-25-A','23comp','23s','21d','20d','21jan','20jan','19d','19b','18b','18d','18s','17b','17d','16b','13a','12a','11a','11b','10a','10b8','10b6','09b','08a','08b','07b','06a','05a'];
  const extras=new Set(['compvar','mock','24memory','project22','project20']);
  const orderedIds=[...new Set([...ordered,...extras,...matrixPapers.map(p=>p.id)])];
  function chooseGroup(mock){
    mockMode=mock;
    group=all.filter(x=>!!matrixPapers[x.n].mock===mock);
    el('choose').replaceChildren();
    el('choose').setAttribute('aria-label',mock?'选择模拟试卷':'选择历年试卷');
    const formal=section(mock?'原创模拟卷':'历年期末卷');
    const extra=mock?null:section('补充练习 · 异题、回忆、模拟与大作业');
    for(const id of orderedIds){
      const i=matrixPapers.findIndex(p=>p.id===id);
      if(i<0||!!matrixPapers[i].mock!==mock)continue;
      (extras.has(id)?extra:formal).append(new Option(matrixPapers[i].title,i));
    }
    el('concept').replaceChildren(new Option('全部知识点',''));
    for(const cat of [...new Set(group.map(x=>x.q.cat))].sort((a,b)=>a.localeCompare(b,'zh-CN')))
      el('concept').add(new Option(cat));
    whole();
  }
  const fitPicker=courseFit.picker('paper-fit',el('concept'));
  function filtered(){return el('scope').selectedIndex!==0 || !!el('concept').value || !!fitPicker.value}
  function refreshList(){
    const s=el('scope').selectedIndex,cat=el('concept').value;
    matches=group.filter(x=>courseFit.accepts(x.id,fitPicker.value)&&(s>=2||x.n===paperIndex)&&(!(s%2)||bookmarks.has(x.id))&&(!cat||cat===x.q.cat));
    el('found').textContent=matches.length+' 题 · 已收藏 '+group.filter(x=>bookmarks.has(x.id)).length+' 题';
    el('all').hidden=!filtered();el('jump').hidden=!filtered()||!matches.length;
    el('jump').replaceChildren();
    if(filtered())for(const x of matches)el('jump').add(new Option(matrixPapers[x.n].title+' / '+display(x.q)+' / '+x.q.topic,x.id));
    el('split').hidden=!matches.length;el('empty').hidden=!!matches.length;
  }
  function visit(x,scroll=true){
    if(!x)return;
    if(x.n!==paperIndex)init(x.n,x.i,scroll);else go(x.i,scroll);
  }
  function applyFilter(){
    refreshList();if(!matches.length)return;
    const current=matches.find(x=>x.id===itemKey(pos));
    if(current)draw();else visit(matches[0],false);
  }
  function whole(){el('scope').selectedIndex=0;el('concept').value='';fitPicker.value='';refreshList()}
  el('scope').onchange=el('concept').onchange=fitPicker.onchange=applyFilter;
  el('jump').onchange=()=>visit(matches[el('jump').selectedIndex],false);
  el('all').onclick=()=>{whole();draw()};
  el('star').onclick=()=>{
    const id=itemKey(pos);
    if(bookmarks.has(id))bookmarks.delete(id);else bookmarks.add(id);
    save();applyFilter();
  };
  function save(){
    try{localStorage.setItem(key,JSON.stringify(store));localStorage.setItem(prefix+'stars',JSON.stringify([...bookmarks]));localStorage.setItem(prefix+(mockMode?'lastMock':'last'),JSON.stringify(paper.id));el('warning').textContent=''}
    catch{el('warning').textContent='浏览器无法保存试卷记录，关闭页面后可能丢失本次作答。'}
  }
  function init(n,at,scroll=false){
    paperIndex=n;el('choose').value=String(n);
    paper=matrixPapers[n];
    try{history.replaceState(null,'',route(paper))}catch{}
    key='matrix-buaa.paper.v1.'+paper.id;
    try{store=JSON.parse(localStorage.getItem(key))}catch{store=null}
    if(!store?.answers || !Number.isInteger(store.pos) || !paper.items[store.pos])store={pos:0,answers:{}};
    total=paper.items.reduce((s,q)=>s+q.pts,0);
    autoTotal=paper.items.reduce((s,q)=>s+(isAuto(q)?q.pts:0),0);
    el('notice').textContent=paper.note;
    const bonus=paper.items.reduce((s,q)=>s+(q.bonus?q.pts:0),0);
    el('max').textContent=' / '+total+' 分';
    el('progress').max=paper.items.length;
    el('info').textContent=paper.items.length+' 题 · '+(bonus?'正卷 '+(total-bonus)+' 分 ＋ 附加 '+bonus+' 分':total+' 分');
    refreshList();
    el('map').innerHTML='';
    for(const g of new Set(paper.items.map(q=>q.sec))){
      const h=document.createElement('div');h.className='group';
      h.textContent=g+' · '+paper.items.filter(q=>q.sec===g).reduce((s,q)=>s+q.pts,0)+' 分';
      const grid=document.createElement('div');grid.className='tiles';
      paper.items.forEach((q,i)=>{
        if(q.sec!==g)return;
        const b=document.createElement('button');b.id='paper-q'+i;b.textContent=q.label;
        b.setAttribute('aria-label',display(q));
        courseFit.tile(b,itemKey(i));
        b.onclick=()=>{whole();go(i)};grid.append(b);
      });
      el('map').append(h,grid);
    }
    go(at??store.pos,scroll);
  }
  function stats(){
    let sum=0,count=0,tf=0,bonusScore=0,bonusMax=0;
    paper.items.forEach((q,i)=>{
      const a=store.answers[i]||{},b=el('q'+i);
      const scored=Number.isFinite(a.score);
      if(q.bonus){bonusMax+=q.pts;if(scored)bonusScore+=a.score}
      if(scored){sum+=a.score;count++;if(isAuto(q))tf+=a.score}
      b.className=scored?(a.score===q.pts?'good':'miss'):(a.text?.trim()?'draft':'');
      b.setAttribute('aria-current',String(pos===i));b.classList.toggle('starred',bookmarks.has(itemKey(i)));
    });
    el('total').textContent=sum;
    el('count').textContent='已评 '+count+' / '+paper.items.length;
    el('status').textContent=count===paper.items.length?'全卷已评 · '+sum+' 分':'进度仅保存在本浏览器';
    el('progress').value=count;
    el('breakdown').textContent=bonusMax?'正卷 '+(sum-bonusScore)+' / '+(total-bonusMax)+'　附加 '+bonusScore+' / '+bonusMax:'自动 '+tf+' / '+autoTotal+'　自评 '+(sum-tf)+' / '+(total-autoTotal);
    el('gap').disabled=count===paper.items.length;
  }
  function go(i,scroll=true){
    pos=store.pos=i;
    store.answers[i]??={};
    showSolution=!!store.answers[i].opened;
    draw();save();
    if(scroll)window.scrollTo(0,0);
  }
  function fit(){
    if(!desk.hidden)formulaLayout.fit(mixedView.hidden?examView:mixedView);
  }
  function draw(){
    const q=paper.items[pos],a=store.answers[pos],tf=isAuto(q),scored=Number.isFinite(a.score);
    const solution=el('explain'),work=el('work'),grade=el('grade');
    el('kind').textContent=display(q);
    const active=matches.findIndex(x=>x.id===itemKey(pos));
    const marked=bookmarks.has(itemKey(pos));
    el('star').textContent=marked?'★ 已收藏':'☆ 收藏';
    el('star').setAttribute('aria-pressed',String(marked));
    el('jump').selectedIndex=active;
    el('value').textContent=q.pts+' 分';el('index').textContent=(active+1)+' / '+matches.length;
    courseFit.show(el('prompt'),itemKey(pos),q);
    el('prompt').innerHTML=q.q;
    el('prev').disabled=active<=0;el('next').disabled=active>=matches.length-1;
    el('note').textContent=scored?'本题得分 '+a.score+' / '+q.pts:tf?'查看解析不计分':'草稿自动保存在本机';
    grade.hidden=showSolution;grade.textContent=tf?'提交'+q.type:'对照答案自评';grade.disabled=!a.text?.trim();
    grade.onclick=()=>{
      if(tf){a.score=a.text===q.a?q.pts:0;a.time=Date.now()}
      a.updated=Date.now();a.opened=showSolution=true;save();draw();
    };
    el('view').hidden=showSolution;
    el('view').onclick=()=>{showSolution=true;draw()};
    el('redo').hidden=!showSolution;
    el('redo').textContent=a.opened?'重做本题':'返回作答';
    el('redo').onclick=()=>{
      if(a.opened){if(!local)practiceLog.archive(a);delete a.score;delete a.opened;if(tf)delete a.text}
      showSolution=false;save();draw();
    };
    if(tf){
      work.innerHTML=q.type==='选择'?'<div class="answers"><button>A</button><button>B</button></div>':'<div class="answers"><button>对</button><button>错</button></div>';
      for(const b of work.firstChild.children){
        const v=b.textContent;b.disabled=showSolution;
        b.className=showSolution&&q.a===v?'good':a.text===v?(showSolution?'miss':'chosen'):'';
        b.setAttribute('aria-pressed',String(a.text===v));
        b.onclick=()=>{a.text=v;a.updated=Date.now();save();draw()};
      }
    }else{
      const t=document.createElement('textarea');
      t.rows=q.type==='填空'?3:7;t.setAttribute('aria-label','我的答案');
      t.placeholder=q.type==='填空'?'按空格顺序写出答案，可用分号分隔。':'写下推导过程或结论，也可以在纸上计算后直接看解析。';
      t.value=a.text||'';t.readOnly=showSolution;
      t.oninput=()=>{a.text=t.value;a.updated=Date.now();grade.disabled=!t.value.trim();stats();save()};
      work.replaceChildren(t);
    }
    solution.replaceChildren();
    if(showSolution){
      const cls=scored?(a.score===q.pts?'good':'miss'):'';
      let desc=tf&&scored?(a.score?'回答正确':'回答错误')+' · 你的答案为'+a.text+'。':'';
      const ref=(name,href)=>local?'<a target="_blank" rel="noopener" href="'+href+'">'+name+'</a>':name;
      const knowledgeIds=[q.link,...(q.more||[])];
      if(!paper.src && !q.link.startsWith('6-'))knowledgeIds.push('6-'+q.review);
      const answer=paper.mock?paper.title+" · 原创练习":paper.src==='北航矩阵论历年真题汇编 2004–2026'?ref(paper.src+' · 第 '+q.page+' 页','历年卷/北航矩阵论历年真题汇编2004-2026.pdf#page='+q.page):paper.id==='25s'?'试题第 '+q.page+' 页 · 随卷解答第 '+q.key+' 页':paper.src==='V'?ref('历年真题汇编 · 第 '+q.page+' 页','矩阵论历年真题（2017-2023）VIP.pdf#page='+q.page):
        paper.src?paper.src+' · 第 '+q.page+' 页':ref('本卷答案第 '+q.key+' 页','历年卷/2024-2025矩阵理论I期末考试答案 (1).pdf#page='+String(q.key)[0]);
      solution.innerHTML=`<div class="why"><div class="result ${cls}">${desc}<strong>参考答案</strong>　${q.a}</div>
        <div id="paper-rating" class="line"></div>
        <div class="topic">知识点 · ${q.topic}</div><div class="theory">${q.summary}</div><div class="topic">解题过程</div>
        <ol>${q.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
        <small>题源 · ${answer}</small><button id="paper-related">跨卷练习 · ${q.cat}</button></div>`;
      knowledge.attach(solution.querySelector('.theory'),knowledgeIds,local?sources:null);
      el('related').onclick=()=>{el('scope').selectedIndex=2;el('concept').value=q.cat;applyFilter();window.scrollTo(0,0)};
      if(!paper.mock&&local&&typeof attachOriginalPages==='function')attachOriginalPages(solution.querySelector('.why'),paper,pos);
      if(!tf){
        const r=el('rating');r.style.marginTop='16px';
        const s=document.createElement('select');s.setAttribute('aria-label','本题自评分');
        s.add(new Option('选择分数',''));
        for(let k=q.pts;k>=0;k-=Number.isInteger(q.pts)?1:0.5)s.add(new Option(k+' 分',k));
        s.value=a.score??'';
        const b=document.createElement('button');b.className='solid';b.textContent=scored?'修改得分':'记录得分';
        b.disabled=true;s.onchange=()=>b.disabled=s.value==='';
        b.onclick=()=>{a.score=Number(s.value);a.time=Date.now();a.opened=true;save();draw()};
        r.append('自评',s,b);
      }
    }
    formulaLayout.format(el("prompt"),solution);
    stats();fit();
  }
  el('choose').onchange=()=>{
    whole();init(Number(el('choose').value));

  };
  const move=delta=>visit(matches[matches.findIndex(x=>x.id===itemKey(pos))+delta]);
  el('prev').onclick=()=>move(-1);el('next').onclick=()=>move(1);
  el('gap').onclick=()=>{
    for(let j=1;j<=paper.items.length;j++){
      const i=(pos+j)%paper.items.length;
      if(!Number.isFinite(store.answers[i]?.score)){whole();go(i);return}
    }
  };
  el('clear').onclick=()=>{
    if(!confirm('确定清空这张试卷的答案、草稿和评分？日常练习记录会保留。'))return;
    store={pos:0,answers:{}};whole();go(0);
  };
  let session;
  function openMixed(){
    if(mixedView.hidden)return;
    if(!db || !state){
      mixedView.textContent=document.getElementById('msg')?.textContent||'正在载入题库…';
      return;
    }
    session??=createMixed(mixedView,{
      all,display,bookmarks,
      saveStars(){
        localStorage.setItem(prefix+'stars',JSON.stringify([...bookmarks]));
      }
    });
    session.open();
  }
  window.addEventListener('practice-ready',openMixed);
  function switchMode(){
    const alias=oldTarget(location.hash.slice('#papers/'.length));
    if(alias)try{history.replaceState(null,'','#papers/'+alias.split('/')[0])}catch{}
    const target=matrixPapers.findIndex(p=>route(p)===location.hash);
    const mock=location.hash==='#mocks'||!!matrixPapers[target]?.mock;
    const mix=location.hash==='#mixed',exam=mock||location.hash==='#papers'||target>=0;
    document.body.classList.toggle('paperOpen',mix||exam);
    desk.hidden=!mix&&!exam;
    examView.hidden=!exam;mixedView.hidden=!mix;
    normal.setAttribute('aria-pressed',String(desk.hidden));
    exams.setAttribute('aria-pressed',String(exam&&!mock));
    mocks.setAttribute('aria-pressed',String(mock));
    mixed.setAttribute('aria-pressed',String(mix));
    if(mix)openMixed();
    if(exam){
      if(!paper||mock!==mockMode){
        chooseGroup(mock);
        const last=read(mock?'lastMock':'last',mock?'sim-a':'26jan');
        const saved=matrixPapers.findIndex(p=>p.id===last&&!!p.mock===mock);
        init(target>=0?target:saved>=0?saved:group[0].n);
      }
      else if(target>=0&&target!==paperIndex){whole();init(target)}
      else {applyFilter();fit()}
    }
    if(desk.hidden && cur){
      star();
      if(document.getElementById('mode').selectedIndex===3)filter();
    }
    window.scrollTo(0,0);
  }
  if(!local)practiceLog.navigate=(mode,id,alt)=>{
    const target=(mode==='paper'||mode==='mock')?all.find(x=>x.id===id):null;
    const hash=target?route(matrixPapers[target.n]):mode==='mixed'?'#mixed':'#practice';
    if(location.hash!==hash)history.pushState(null,'',hash);
    switchMode();
    if(target){whole();visit(target)}
    else if(mode==='mixed')session.resume(id);
    else jump(id,alt);
  };
  normal.onclick=()=>{location.hash=chapterOnly()?'chapter'+chapterOnly():'practice'};
  exams.onclick=()=>{if(examView.hidden||mockMode)location.hash='papers'};
  mocks.onclick=()=>{if(examView.hidden||!mockMode)location.hash='mocks'};
  mixed.onclick=()=>{location.hash='mixed'};
  window.addEventListener('hashchange',switchMode);
  document.addEventListener('keydown',e=>{
    if(document.getElementById('panel')?.open)return;
    if(!desk.hidden||modes.contains(e.target)){
      if(!mixedView.hidden)session?.shortcut(e);
      e.stopImmediatePropagation();
    }
  },true);
  window.addEventListener('resize',fit);
  document.fonts?.ready.then(fit);
  switchMode();
})();
