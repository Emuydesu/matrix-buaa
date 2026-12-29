// The independent paper workspace never writes to the daily practice keys.
(() => {
  const main=document.querySelector('main');
  const modes=document.createElement('div'), desk=document.createElement('div');
  modes.id='paperModes'; desk.id='paperDesk'; desk.hidden=true;
  main.before(modes,desk);
  modes.innerHTML='<button>日常练习</button><button>综合刷题</button><button>历年试卷</button>';
  const [normal,mixed,exams]=modes.children;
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
  const formal=section('历年期末卷'),extra=section('补充练习 · 异题、回忆、模拟与大作业');
  const ordered=['26jan','25s','2024-25-A','23comp','23s','21d','20d','21jan','20jan','19d','19b','18b','18d','18s','17b','17d','16b','13a','12a','11a','11b','10a','10b8','10b6','09b','08a','08b','07b','06a','05a'];
  const extras=new Set(['compvar','mock','24memory','project22','project20']);
  const orderedIds=[...new Set([...ordered,...extras,...matrixPapers.map(p=>p.id)])];
  for(const id of orderedIds){
    const i=matrixPapers.findIndex(p=>p.id===id);
    if(i!==-1)(extras.has(id)?extra:formal).append(new Option(matrixPapers[i].title,i));
  }
  for(const cat of ['全部知识点',...Array.from(new Set(all.map(x=>x.q.cat))).sort((a,b)=>a.localeCompare(b,'zh-CN'))])
    el('concept').add(new Option(cat,cat==='全部知识点'?'':cat));
  const fitPicker=courseFit.picker('paper-fit',el('concept'));
  function filtered(){return el('scope').selectedIndex!==0 || !!el('concept').value || !!fitPicker.value}
  function refreshList(){
    const s=el('scope').selectedIndex,cat=el('concept').value;
    matches=all.filter(x=>courseFit.accepts(x.id,fitPicker.value)&&(s>=2||x.n===paperIndex)&&(!(s%2)||bookmarks.has(x.id))&&(!cat||cat===x.q.cat));
    el('found').textContent=matches.length+' 题 · 已收藏 '+bookmarks.size+' 题';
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
    try{localStorage.setItem(key,JSON.stringify(store));localStorage.setItem(prefix+'stars',JSON.stringify([...bookmarks]));localStorage.setItem(prefix+'last',JSON.stringify(paper.id));el('warning').textContent=''}
    catch{el('warning').textContent='浏览器无法保存试卷记录，关闭页面后可能丢失本次作答。'}
  }
  function init(n,at,scroll=false){
    paperIndex=n;el('choose').value=String(n);
    paper=matrixPapers[n];
    key='matrix-buaa.paper.v1.'+paper.id;
    try{store=JSON.parse(localStorage.getItem(key))}catch{store=null}
    if(!store?.answers || !Number.isInteger(store.pos) || !paper.items[store.pos])store={pos:0,answers:{}};
    total=paper.items.reduce((s,q)=>s+q.pts,0);
    autoTotal=paper.items.reduce((s,q)=>s+(isAuto(q)?q.pts:0),0);
    el('notice').textContent=paper.note;
    el('max').textContent=' / '+total+' 分';
    el('progress').max=paper.items.length;
    el('info').textContent=paper.items.length+' 题 · '+total+' 分';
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
    let sum=0,count=0,tf=0;
    paper.items.forEach((q,i)=>{
      const a=store.answers[i]||{},b=el('q'+i);
      const scored=Number.isFinite(a.score);
      if(scored){sum+=a.score;count++;if(isAuto(q))tf+=a.score}
      b.className=scored?(a.score===q.pts?'good':'miss'):(a.text?.trim()?'draft':'');
      b.setAttribute('aria-current',String(pos===i));b.classList.toggle('starred',bookmarks.has(itemKey(i)));
    });
    el('total').textContent=sum;
    el('count').textContent='已评 '+count+' / '+paper.items.length;
    el('status').textContent=count===paper.items.length?'全卷已评 · '+sum+' 分':'进度仅保存在本浏览器';
    el('progress').value=count;
    el('breakdown').textContent='自动 '+tf+' / '+autoTotal+'　自评 '+(sum-tf)+' / '+(total-autoTotal);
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
      const answer=paper.src==='北航矩阵论历年真题汇编 2004–2026'?ref(paper.src+' · 第 '+q.page+' 页','历年卷/北航矩阵论历年真题汇编2004-2026.pdf#page='+q.page):paper.id==='25s'?'试题第 '+q.page+' 页 · 随卷解答第 '+q.key+' 页':paper.src==='V'?ref('历年真题汇编 · 第 '+q.page+' 页','矩阵论历年真题（2017-2023）VIP.pdf#page='+q.page):
        paper.src?paper.src+' · 第 '+q.page+' 页':ref('本卷答案第 '+q.key+' 页','历年卷/2024-2025矩阵理论I期末考试答案 (1).pdf#page='+String(q.key)[0]);
      solution.innerHTML=`<div class="why"><div class="result ${cls}">${desc}<strong>参考答案</strong>　${q.a}</div>
        <div id="paper-rating" class="line"></div>
        <div class="topic">知识点 · ${q.topic}</div><div class="theory">${q.summary}</div><div class="topic">解题过程</div>
        <ol>${q.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
        <small>题源 · ${answer}</small><button id="paper-related">跨卷练习 · ${q.cat}</button></div>`;
      knowledge.attach(solution.querySelector('.theory'),knowledgeIds,local?sources:null);
      el('related').onclick=()=>{el('scope').selectedIndex=2;el('concept').value=q.cat;applyFilter();window.scrollTo(0,0)};
      if(local&&typeof attachOriginalPages==='function')attachOriginalPages(solution.querySelector('.why'),paper,pos);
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
    try{history.replaceState(null,'','#papers/'+paper.id)}catch{}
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
    const target=matrixPapers.findIndex(p=>'#papers/'+p.id===location.hash);
    const mix=location.hash==='#mixed',exam=location.hash==='#papers'||target>=0;
    document.body.classList.toggle('paperOpen',mix||exam);
    desk.hidden=!mix&&!exam;
    examView.hidden=!exam;mixedView.hidden=!mix;
    normal.setAttribute('aria-pressed',String(desk.hidden));
    exams.setAttribute('aria-pressed',String(exam));
    mixed.setAttribute('aria-pressed',String(mix));
    if(mix)openMixed();
    if(exam){
      if(target>=0&&(!paper||target!==paperIndex)){whole();init(target)}
      else if(!paper)init(Math.max(0,matrixPapers.findIndex(p=>p.id===read('last','26jan'))));
      else {applyFilter();fit()}
    }
    if(desk.hidden && cur){
      star();
      if(document.getElementById('mode').selectedIndex===3)filter();
    }
    window.scrollTo(0,0);
  }
  if(!local)practiceLog.navigate=(mode,id,alt)=>{
    const target=mode==='paper'?all.find(x=>x.id===id):null;
    const hash=target?'#papers/'+matrixPapers[target.n].id:mode==='mixed'?'#mixed':'#practice';
    if(location.hash!==hash)history.pushState(null,'',hash);
    switchMode();
    if(target){whole();visit(target)}
    else if(mode==='mixed')session.resume(id);
    else jump(id,alt);
  };
  normal.onclick=()=>{location.hash=chapterOnly()?'chapter'+chapterOnly():'practice'};
  exams.onclick=()=>{if(examView.hidden)location.hash='papers'};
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
