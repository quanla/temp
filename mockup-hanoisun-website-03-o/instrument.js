// Orthographic drafting view of three framed photovoltaic modules.
window.bindSolarInstrument = function (figure) {
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const slider = figure.querySelector('input');
  const output = figure.querySelector('output');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const start = performance.now();
  let frame;
  let touched = false;
  const project = (x,y,z) => [306 + x * .86 - y * .74, 316 + x * .30 + y * .47 - z];
  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function panel(x, glow) {
    const pos = (u,v,h=0) => project(x+u,v,60-v*.32+h);
    const corners = [[0,-78],[105,-78],[105,78],[0,78]];
    for (const u of [6,98]) for (const v of [-68,68]) {
      path([pos(u,v),project(x+u,v,0)],null,'#738995',4);
      path([project(x+u-6,v,0),project(x+u+6,v,0)],null,'#485e6b',3);
    }
    path(corners.map(([u,v]) => pos(u,v,-5)),'#344a59','#102e42',2);
    path(corners.map(([u,v]) => pos(u,v)),'#a4c3d5','#dee9ef',2);
    for(let row=0;row<10;row++) for(let col=0;col<6;col++) {
      const u=2+col*16.9, v=-75+row*15;
      const l=22+row*.8+Math.max(0,1-Math.abs(glow-(x+u-v*.35))/60)*19;
      path([[u+1,v],[u+15,v],[u+16.3,v+1.2],[u+16.3,v+13.3],[u+15,v+14.5],[u+1,v+14.5],[u,v+13.2],[u,v+1.2]].map(([a,b])=>pos(a,b)),`hsl(210 60% ${l}%)`);
      for(const bus of [4,9,14]) path([pos(u+bus,v),pos(u+bus,v+14.5)],null,'#afc4d66e',.43);
    }
  }
  function draw(now) {
    if (!canvas.isConnected) return;
    const width = Math.min(1600, Math.round(canvas.clientWidth * (window.devicePixelRatio || 1)));
    if (width && canvas.width !== width) { canvas.width=width; canvas.height=Math.round(width*450/600); }
    ctx.setTransform(canvas.width/600,0,0,canvas.height/450,0,0);
    ctx.clearRect(0,0,600,450);
    const t = Math.min(1,(now-start)/4200);
    const hour = Number(slider.value);
    const phase = (hour-6)/12;
    const motion = touched || reduced.matches ? 1 : 1-(1-t)**3;
    const sx=135+phase*350, sy=207-Math.sin(phase*Math.PI)*84+(1-motion)*60;
    ctx.save();
    ctx.beginPath(); ctx.arc(sx,sy,98,0,2*Math.PI); ctx.clip();
    const color=ctx.createLinearGradient(0,sy-98,0,sy+98);
    color.addColorStop(0,'#ffd973'); color.addColorStop(.55,'#ffac25'); color.addColorStop(1,'#f57d12');
    ctx.fillStyle=color;ctx.fillRect(sx-99,sy-99,198,198);
    for(let y=sy+15;y<sy+100;y+=6) {ctx.fillStyle='#faf8ef';ctx.fillRect(sx-100,y,200,(y-sy)/38);}
    ctx.restore();
    ctx.strokeStyle='#91a7b3';ctx.lineWidth=.8;ctx.setLineDash([3,6]);ctx.beginPath();ctx.ellipse(303,249,250,131,-.31,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    for(let i=-240;i<=240;i+=24) {
      path([project(i,-110,0),project(i,120,0)],null,'#cad4d85c',.7);
      path([project(-220,i/2,0),project(220,i/2,0)],null,'#cad4d85c',.7);
    }
    ctx.save();ctx.shadowColor='#394c6460';ctx.shadowBlur=10;
    path([project(-164,-75,0),project(164,-75,0),project(164,79,0),project(-164,79,0)],'#929eae45');ctx.restore();
    [-166,-54,58].forEach(x=>panel(x,(phase-.5)*400+motion*240-120));
    path([[419,242],[470,189],[523,189]],null,'#476376',.8);
    ctx.fillStyle='#183b54';ctx.font='11px monospace';ctx.fillText('PV ARRAY',468,180);
    if(!touched && !reduced.matches && t<1) frame=requestAnimationFrame(draw);
  }
  slider.addEventListener('input',()=> {
    touched=true;cancelAnimationFrame(frame);
    const hours=Number(slider.value);
    output.value=String(Math.floor(hours)).padStart(2,'0')+':'+String((hours%1)*60).padStart(2,'0');
    slider.setAttribute('aria-valuetext',output.value);draw(performance.now());
  });
  slider.setAttribute('aria-valuetext',output.value);
  const observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);draw(performance.now());});
  observer.observe(canvas);
  return () => {observer.disconnect();cancelAnimationFrame(frame);};
};
