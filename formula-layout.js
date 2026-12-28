// Keep each radical, fraction and norm intact when lines wrap.
const formulaLayout=(()=>{
  const pattern=/(?:\d+\/)?√(?:λₘₐₓ\([^()]+\)|tr\([^()]+\)|\([^()]+\)|\d+(?:\.\d+)?|[A-Za-zΛλα][₀-₉ₙⱼ]*)|‖[^‖\n，。]{1,16}‖(?:[₁₂∞F]|_[αF])/gu;
  function span(cls,text){
    const x=document.createElement('span');x.className=cls;x.textContent=text||'';return x;
  }
  function atom(token){
    if(token.startsWith('‖')){
      const norm=span('pnorm',token.slice(0,token.lastIndexOf('‖')+1)),sub=document.createElement('sub');
      sub.textContent=({'₁':'1','₂':'2'})[token.at(-1)]||token.at(-1);
      norm.append(sub);return norm;
    }
    const [top,body]=token.split('√');
    const root=span('k-root');
    root.append(span('k-sign','√'),span('k-under',body));
    if(!top)return root;
    const frac=span('k-frac');
    frac.append(span('k-num',top.slice(0,-1)),span('k-slash','/'),root);
    return frac;
  }
  function format(...containers){
    for(const box of containers){
      const walk=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walk.nextNode()){
        const node=walk.currentNode;
        if(/[√‖]/.test(node.data)&&!node.parentElement.closest('math,svg,.k-root,.pnorm,.k-frac,button.k-preview,textarea'))nodes.push(node);
      }
      for(const node of nodes){
        const s=node.data,parts=[];
        let i=0;
        for(const m of s.matchAll(pattern)){
          parts.push(s.slice(i,m.index),atom(m[0]));
          i=m.index+m[0].length;
        }
        if(i)node.replaceWith(...parts,s.slice(i));
      }
    }
  }
  // Only split at the outermost level. Never split a tuple or a matrix.
  function chunks(m){
    if(m.localName!=='math'||m.children.length!==1||m.firstElementChild.localName!=='mrow')return [];
    let depth=0;
    const pieces=[[]];
    for(const item of m.firstElementChild.children){
      const c=item.textContent;
      if(!depth&&item.localName==='mo'&&['=','+','≤','≥'].includes(c)&&pieces.at(-1).length>1)pieces.push([]);
      pieces.at(-1).push(item);
      if(item.localName==='mo'&&['(','[','{'].includes(c))depth++;
      if(/^[)\]}]/.test(c))depth=Math.max(0,depth-1);
    }
    if(pieces.length<2)return [];
    return pieces.map(items=>{
      const math=m.cloneNode(false),row=m.firstElementChild.cloneNode(false);
      row.append(...items.map(i=>i.cloneNode(true)));math.append(row);return math;
    });
  }
  const originals=new WeakMap();
  function fit(box){
    box.querySelectorAll('.longmath').forEach(w=>w.replaceWith(originals.get(w)));
    const large=[];
    for(const m of box.querySelectorAll('math,.pmat')){
      const parent=m.parentElement,css=getComputedStyle(parent);
      const width=parent.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-10;
      const actual=Math.max(m.scrollWidth,m.getBoundingClientRect().width);
      if(width>0 && actual>width)large.push({m,width,actual});
    }
    for(const {m,width,actual} of large){
      const w=span('longmath');
      originals.set(w,m);m.before(w);
      const parts=actual>width*1.08?chunks(m):[];
      if(parts.length){m.remove();w.append(...parts)}
      else {w.append(m.cloneNode(true));m.remove()}
      for(const part of w.children){
        const size=parseFloat(getComputedStyle(part).fontSize);
        const want=Math.max(part.scrollWidth,part.getBoundingClientRect().width);
        if(want>width)part.style.fontSize=Math.min(size,Math.max(14,size*width/want))+'px';
      }
      if(w.scrollWidth>w.clientWidth+1){
        w.classList.add('scroll-formula');w.tabIndex=0;
        w.setAttribute('aria-label','长公式，可左右滚动');
      }
    }
  }
  return {format,fit};
})();
