'use strict';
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
  $('summary').textContent='共提交 '+state.history.length+' 次 · 已收藏 '+state.favorites.length+' 题 · 显示最近 30 次';
  const rows=[];
  for(const r of state.history.slice(-30).reverse()){
    const x=db.find(item=>item.i===r.id);
    if(!x)continue;
    const date=new Date(r.time).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    const b=button(date+'　题 '+x.num+' · '+r.pick+'　'+(r.ok?'正确':'错误'),()=>{
      $('panel').close();jump(r.id,r.alt);
    },r.ok?'ok':'bad');
    rows.push(b);
  }
  $('history').replaceChildren(...rows);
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
  $('settings').onclick=()=>{records();$('panel').showModal()};
  $('close').onclick=()=>$('panel').close();
  $('clear').onclick=()=>{
    if(!confirm('清空此浏览器的全部答题记录？收藏会保留。'))return;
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
      if(!confirm('用备份中的练习记录和收藏替换本地记录？'))return;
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
  const res=await fetch('./questions.json',{cache:'no-cache'});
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
