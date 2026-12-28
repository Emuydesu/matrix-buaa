// Keep each radical, fraction and norm intact when lines wrap.
const formulaLayout=(()=>{
  const pattern=/∑ₖ₌(?:₋₁|₀|₁)\^∞(?:\s*[AM]ᵏ\/k²?)?|∑(?:ᵢ,ⱼ|ᵢ|ⱼ)₌[₀₁](?:ⁿ⁻¹|[ⁿʲʳ³⁴])|[ucmf]_[dAB]|\^(?:p|\((?:1\/p|p−1|tr A|Aᵀ)\))|√(?:λₘₐₓ\([^()]+\)|tr\([^()]+\)|\([^()]+\)|\d+(?:\.\d+)?|[A-Za-zΛλα][₀-₉ₙⱼ]*)|‖[^‖\n，。]{1,16}‖(?:[₁₂∞F]|²?_[αF]|ₚ)/gu;
  // The question bank stores formulas as plain text. Only bind adjacent
  // mathematical operands; keep punctuation, links and unrelated words intact.
  const power='[₀-₉₊₋ₐ-ₜᵢⱼᵥᵩ⁰¹²³⁴-⁹⁺⁻ᵀᴴᵏⁿᵗⁱʲʳᵖ†]*';
  const group='\\((?:[^()\\n，。]|\\((?:[^()\\n，。]|\\([^()\\n，。]*\\))*\\))*\\)';
  const number='\\d+(?:\\.\\d+)?';
  const norm='‖[^‖，。\\n]{1,20}‖'+power;
  const symbol='[A-Za-zΑ-Ωα-ω∂]';
  const numerator='(?:'+[
    '(?:d )?(?:∂?det|adj|exp|tr|ρ)'+group,
    '(?:\\d+)?√(?:'+number+'|'+symbol+')',
    'adj X','d?'+norm,'∣'+group+'∣'+power,
    '(?:k|n)'+group+'(?:2'+power+')?',
    '(?:\\d+)?'+group+power+'[AI]?',number+power,
    '(?:\\d+)?(?:'+symbol+power+')+'
  ].join('|')+')';
  const denominator='(?:'+[
    '(?:ρ|tr|det)'+group,'det X','∑｜aᵢⱼ｜²',norm,group+power,
    '\\[[^\\[\\]，。\\n]+\\]','(?:\\d+)?√(?:'+number+'|'+symbol+')',
    number+power+'!?','(?:dt|dX|dA|∂'+symbol+'|'+symbol+')'+power+'!?'
  ].join('|')+')';
  const ratio=new RegExp('('+numerator+')/('+denominator+')','u');
  const afterMatrix=new RegExp('^\\s*/('+denominator+')','u');
  const tokens=new RegExp(ratio.source+'|'+pattern.source,'gu');
  function fraction(top,bottom){
    const frac=span('stacked-ratio');
    const a=span('ratio-top'),b=span('ratio-bottom',bottom);
    a.append(top);frac.append(a,b);
    // Recurse on smaller operands for roots, indices and nested fractions.
    if(typeof top==='string')format(a);
    format(b);
    return frac;
  }

  // Some older papers already use MathML, but have a literal division
  // operator between siblings. Keep each operand's original markup.
  function stackMathML(box){
    const base=el=>el.localName==='msup'?el.firstElementChild.textContent:el.textContent;
    function take(start,step){
      const result=[];
      let depth=0;
      for(let p=start;p;p=step>0?p.nextElementSibling:p.previousElementSibling){
        const c=base(p);
        if(c==='(')depth+=step;
        else if(c===')')depth-=step;
        else if(!depth && (!/^(mi|mn|msub|msup|mrow|msqrt)$/.test(p.localName)||/^[∑∏∫‖]/.test(c)))break;
        if(depth<0)break;
        if(step>0)result.push(p);else result.unshift(p);
        if(!depth&&step>0)break;
      }
      return depth>0?[]:result;
    }
    for(const slash of box.querySelectorAll('math mo')){
      if(slash.textContent!=='/')continue;
      const top=take(slash.previousElementSibling,-1);
      const bottom=take(slash.nextElementSibling,1);
      if(top.length&&bottom.length){
        slash.replaceWith(mathNode('mfrac',mathNode('mrow',...top),mathNode('mrow',...bottom)));
      }
    }
  }

  function span(cls,text){
    const x=document.createElement('span');x.className=cls;x.textContent=text||'';return x;
  }
  function mathNode(name,...children){
    const el=document.createElementNS('http://www.w3.org/1998/Math/MathML',name);
    el.append(...children);
    return el;
  }
  function series(token){
    const parts=token.match(/^∑([ₖᵢⱼ,]+)₌(₋₁|₀|₁)(ⁿ⁻¹|[ⁿʲʳ³⁴]|\^∞)/u);
    const letters={'ₖ':'k','ᵢ':'i','ⱼ':'j','ⁿ':'n','ʲ':'j','ʳ':'r'};
    const index=[...parts[1]].map(x=>x===','?mathNode('mo',x):mathNode('mi',letters[x]));
    const start={'₋₁':'−1','₀':'0','₁':'1'}[parts[2]];
    const lower=mathNode('mrow',...index,mathNode('mo','='),mathNode('mn',start));
    const end=parts[3];
    const upper=end==='^∞'?mathNode('mo','∞'):
      end==='ⁿ⁻¹'?mathNode('mrow',mathNode('mi','n'),mathNode('mo','−'),mathNode('mn','1')):
      letters[end]?mathNode('mi',letters[end]):mathNode('mn',end==='³'?'3':'4');
    const sum=mathNode('mo','∑');
    sum.setAttribute('movablelimits','false');
    const math=mathNode('math',mathNode('munderover',sum,lower,upper));
    math.classList.add('k-series');
    const fraction=token.match(/([AM])ᵏ\/k(²)?$/u);
    if(fraction){
      const top=mathNode('msup',mathNode('mi',fraction[1]),mathNode('mi','k'));
      const k=mathNode('mi','k');
      math.append(mathNode('mfrac',top,fraction[2]?mathNode('msup',k,mathNode('mn','2')):k));
    }
    return math;
  }
  function atom(token){
    if(token.startsWith('∑'))return series(token);
    if(token.length===3&&token[1]==='_'){
      const sub=document.createElement('sub');
      sub.textContent=token[2];
      const label=span('k-index',token[0]);
      label.append(sub);
      return label;
    }
    if(token.startsWith('^')){
      const sup=document.createElement('sup');
      if(token==='^(1/p)'){sup.className='ratio-exponent';sup.append(fraction('1','p'))}
      else sup.textContent=token[1]==='('?token.slice(2,-1):token.slice(1);
      return sup;
    }
    if(token.startsWith('‖')){
      const norm=span('pnorm',token.slice(0,token.lastIndexOf('‖')+1)),sub=document.createElement('sub');
      sub.textContent=({'₁':'1','₂':'2','ₚ':'p'})[token.at(-1)]||token.at(-1);
      if(norm.textContent.includes('/'))format(norm);
      norm.append(sub);if(token.endsWith('²_F'))norm.append('²');return norm;
    }
    const body=token.slice(1);
    const root=span('k-root');
    const under=span('k-under',body);
    format(under);
    root.append(span('k-sign','√'),under);
    return root;
  }
  function format(...containers){
    for(const box of containers){
      stackMathML(box);
      const walk=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walk.nextNode()){
        const node=walk.currentNode;
        if(/[√‖∑^_\/]/.test(node.data)&&!node.data.includes('://')&&!node.parentElement.closest('math,svg,.k-root,.k-frac,button.k-preview,textarea,code,pre'))nodes.push(node);
      }
      for(const node of nodes){
        const s=node.data,parts=[];
        let i=0;
        const matrix=node.previousSibling;
        // A parenthesized sum of two matrix blocks shares a denominator.
        const left=matrix?.previousSibling?.previousSibling;
        const prefix=left?.previousSibling;
        const shared=s.startsWith(')/')&&afterMatrix.exec(s.slice(1));
        if(shared&&matrix?.matches?.('.pmat,.matrix')&&left?.matches?.('.pmat,.matrix')
           &&prefix?.nodeType===3&&prefix.data.endsWith('(')
           &&/^[+−-]$/.test(matrix.previousSibling.textContent.trim())){
          prefix.data=prefix.data.slice(0,-1);
          const sum=span('ratio-sum');
          sum.append(left,matrix.previousSibling,matrix);
          parts.push(fraction(sum,shared[1]));
          i=1+shared[0].length;
        }
        const divisor=afterMatrix.exec(s);
        if(divisor&&matrix?.matches?.('.matrix,.pmat')){
          parts.push(fraction(matrix,divisor[1]));
          i=divisor[0].length;
        }
        tokens.lastIndex=i;
        for(const m of s.matchAll(tokens)){
          parts.push(s.slice(i,m.index),m[1]?fraction(m[1],m[2]):atom(m[0]));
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
