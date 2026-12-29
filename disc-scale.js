// The family D A D⁻¹ with D = diag(t, 1, 1, 1).
// Load the demonstration only when the student opens it.
(() => {
  function init(panel) {
    const centers = [1, 4, 9, 15];
    const colors = ['#136957', '#7657b0', '#1e609d', '#ae541a'];
    const box = document.createElement('div');
    box.style.cssText = 'background:#f6faf9;border-radius:12px;padding:10px;margin:8px 0;color:#193743;font:15px/1.6 system-ui,sans-serif;text-align:left;';
    box.innerHTML = '<div style="display:flex;justify-content:space-between"><strong>缩放倍率</strong><output></output></div>' +
      '<input type="range" aria-label="第一行放大倍率" min="1" max="2.25" step="any" style="display:block;width:100%;margin:6px 0;min-height:32px;accent-color:#116858">' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap"></div>' +
      '<svg viewBox="0 0 520 252" style="width:100%;display:block;margin:8px 0" role="img" aria-label="按实轴位置排列的四个盖尔圆盘">' +
      '<path d="M8 126H512M65 4V248" stroke="#adbec4" stroke-width="1.4"/>' +
      centers.map((c,i) => '<circle cx="' + (65+c*24) + '" cy="126" stroke="' + colors[i] + '" fill="' + colors[i] + '" fill-opacity=".10" stroke-width="3"/>').join('') +
      centers.map((c,i) => '<text x="' + (65+c*24) + '" y="133" text-anchor="middle" fill="' + colors[i] + '" font-size="24" font-weight="700" stroke="white" stroke-width="4" paint-order="stroke">' + c + '</text>').join('') +
      '</svg><div role="status" style="font-weight:700"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;margin-top:8px;gap:4px"></div>' +
      '<small>间距 = 圆心距 − 半径和。三项都大于零时，四个闭圆盘两两分离。</small>';
    const slider = box.querySelector('input');
    const [buttons,status,table] = Array.from(box.children).filter(el=>el.tagName==='DIV').slice(1);
    const circles = box.querySelectorAll('circle');
    const cells = centers.slice(1).map((c,i) => {
      const cell = document.createElement('div');
      cell.style.cssText = 'background:white;border-radius:6px;padding:4px 0';
      cell.textContent = centers[i] + ' 与 ' + c;
      const value = document.createElement('strong');
      value.style.display='block';
      cell.append(value);
      table.append(cell);
      return value;
    });
    const show = x => Math.abs(x)<1e-9 ? '0' : Math.abs(x)<.001 ? (x<0?'＜0':'＞0') : String(+x.toFixed(3));
    function draw(t,label) {
      const radii = [t,1,3.3+1/t,1.4+1/t];
      const gaps = radii.slice(1).map((r,i)=>centers[i+1]-centers[i]-r-radii[i]);
      const least = Math.min(...gaps);
      box.querySelector('output').textContent='t = '+(label || t.toFixed(3));
      circles.forEach((circle,i)=>circle.setAttribute('r',radii[i]*24));
      cells.forEach((cell,i)=>{
        cell.textContent = show(gaps[i]);
        cell.style.color = gaps[i]>1e-9 ? '#116858' : '#ad4225';
      });
      status.textContent=least>1e-9?'四盘分离，每盘恰有一个根':least < -1e-9?'圆盘有重叠，尚未完全隔离':'闭圆盘相切，尚未完全隔离';
      status.style.color=least>1e-9?'#116858':'#ad4225';
    }
    for (const [t,label] of [[1,'1'],[20/13,'20/13'],[5/3,'5/3'],[2,'2']]) {
      const button = document.createElement('button');
      button.type='button';
      button.style.cssText='min-height:36px;flex:1;padding:3px;font-size:14px;border:1px solid #aecbc7;border-radius:7px;color:#105d53;background:white';
      button.textContent=label;
      button.addEventListener('click',()=>{slider.value=t;draw(t,label)});
      buttons.append(button);
    }
    slider.addEventListener('input',()=>draw(+slider.value));
    slider.value=5/3;
    draw(5/3,'5/3');
    panel.append(box);
  }
  document.addEventListener('toggle',e=>{
    const panel=e.target;
    if(panel.matches?.('details[data-disc-scale]') && panel.open && !panel.querySelector('input')) init(panel);
  },true);
})();
