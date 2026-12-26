/* NUGS carton motion — lightweight canvas scene.
   One canvas, one RAF loop, no engine boot, filters, layout animation or legacy square CSS. */
(function(){
  "use strict";
  const canvas=document.getElementById("nu-box-loop");
  if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:false,desynchronized:true});
  if(!ctx)return;
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU=Math.PI*2;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const ease=t=>1-Math.pow(1-clamp(t,0,1),3);
  const scene={w:0,h:0,dpr:1,ground:0,unit:1};
  let raf=0,start=0,last=0,elapsed=0;
  const resize=()=>{
    const r=canvas.getBoundingClientRect();
    scene.dpr=Math.min(window.devicePixelRatio||1,1.5);
    scene.w=Math.max(1,r.width);scene.h=Math.max(1,r.height);
    canvas.width=Math.round(scene.w*scene.dpr);
    canvas.height=Math.round(scene.h*scene.dpr);
    ctx.setTransform(scene.dpr,0,0,scene.dpr,0,0);
    scene.unit=clamp(Math.min(scene.w/12,scene.h/5.2),24,58);
    scene.ground=scene.h*.77;
    draw(reduced?7.99:elapsed);
  };
  function polygon(points,fill,stroke,line=1){
    ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
    for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
    ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke();}
  }
  function carton(x,base,size,lidOpen=0,alpha=1){
    ctx.save();ctx.globalAlpha=alpha;
    const w=size,h=size*.88,d=size*.23,top=h*.22;
    const left=x-w/2,front=base-h;
    // Ground contact shadow: a simple translucent ellipse, no blur filter.
    ctx.fillStyle="rgba(0,0,0,.22)";ctx.beginPath();ctx.ellipse(x,base+2,w*.62,size*.12,0,0,TAU);ctx.fill();
    // Right side and top planes give the carton a readable 3D silhouette.
    polygon([[left+w,front+top],[left+w+d,front+top-d*.42],[left+w+d,base-d*.42],[left+w,base]],"#8b603c","#543a28",1.2);
    polygon([[left,front+top],[left+w,front+top],[left+w+d,front+top-d*.42],[left+d,front+top-d*.42]],"#e5c394","#8c633e",1.2);
    polygon([[left,front+top],[left+w,front+top],[left+w,base],[left,base]],"#c99a63","#704b30",1.4);
    // Tape and folded seams make it read as a shipping carton, not a plain square.
    ctx.fillStyle="rgba(244,218,174,.48)";ctx.fillRect(x-size*.055,front+top+2,size*.11,h-top-4);
    ctx.strokeStyle="rgba(100,65,39,.62)";ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(left+4,front+top+h*.2);ctx.lineTo(left+w-4,front+top+h*.2);ctx.stroke();
    // Hinged top flap rotates upward from the rear edge.
    const flapW=w*.96,flapH=size*.19,hingeY=front+top;
    const lift=lidOpen*size*.34;
    polygon([[x-flapW/2,hingeY],[x+flapW/2,hingeY],[x+flapW/2+lift*.28,hingeY-flapH-lift],[x-flapW/2+lift*.28,hingeY-flapH-lift]],"#e7c797","#8c633e",1.2);
    // Two small open flaps.
    const flap=lidOpen*size*.22;
    polygon([[left+2,hingeY+2],[left-size*.08,hingeY-flap],[left+size*.22,hingeY-flap*.55],[left+size*.2,hingeY+2]],"#d8b27f","#8c633e",1);
    polygon([[left+w-2,hingeY+2],[left+w+size*.08,hingeY-flap],[left+w-size*.22,hingeY-flap*.55],[left+w-size*.2,hingeY+2]],"#b98754","#704b30",1);
    ctx.restore();
  }
  function draw(t){
    const w=scene.w,h=scene.h,u=scene.unit,g=scene.ground;
    if(!w||!h)return;
    const cycle=t%8;
    const center=w*.5;
    const travel=u*3.35;
    const open=ease((cycle-.12)/.58);
    const launch=ease((cycle-.72)/.35);
    const move=smooth((cycle-.88)/1.62);
    const camera=smooth((cycle-1.0)/1.5);
    const jumpP=clamp((cycle-.78)/1.72,0,1);
    const jumpY=Math.sin(jumpP*Math.PI)*u*1.22;
    const cameraX=travel*camera;
    const childWorldX=-travel*move;
    const childScreenX=center+childWorldX+cameraX;
    const parentScreenX=center+cameraX;
    const land=clamp((cycle-2.55)/.18,0,1);
    const growth=cycle<3.0?0:cycle<3.65?.70:cycle<4.25?.85:1;
    const growthEase=cycle<3.0?0:cycle<3.65?.70+ease((cycle-3)/.18)*.15:cycle<4.25?.85+ease((cycle-3.65)/.18)*.15:1;
    const fade=ease((cycle-2.55)/.65);
    const childSize=u*(.55+.45*growthEase);
    ctx.clearRect(0,0,w,h);
    // Static ground baseline; sparse ground marks provide a restrained sense of scroll.
    ctx.fillStyle="#aab7c0";ctx.fillRect(0,g,w,1.5);
    const dashOffset=((cameraX*.72)% (u*1.8));
    ctx.fillStyle="rgba(173,190,201,.34)";
    for(let x=-u*2-dashOffset;x<w+u*2;x+=u*1.8)ctx.fillRect(x,g+9, u*.48,1.5);
    // Parent A drifts right on screen as the camera tracks the child left in world space.
    const parentAlpha=1-fade;
    if(parentAlpha>.01)carton(parentScreenX,g,u,open,parentAlpha);
    // Child B emerges from A, travels left in world space, then remains near frame centre.
    if(cycle>.68){
      const base=g-jumpY* (1-land);
      const alpha=cycle<1.05?launch:1;
      carton(childScreenX,base,childSize,Math.max(0,1-open*.75),alpha);
    }
    // Before the next handoff, the grown child becomes the new parent.
    if(cycle>4.8){
      const handoff=ease((cycle-4.8)/.45);
      const nextParentX=center+(1-handoff)*u*.2;
      carton(nextParentX,g,u,0,handoff);
    }
    // Reduced motion still presents a complete, legible settled frame.
    if(reduced){
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle="#aab7c0";ctx.fillRect(0,g,w,1.5);
      carton(center,g,u,0,1);
    }
  }
  function tick(now){
    if(!start)start=now;
    const dt=last?Math.min(.05,(now-last)/1000):0;
    last=now;elapsed+=dt;
    draw(elapsed);
    raf=window.requestAnimationFrame(tick);
  }
  function startLoop(){
    if(reduced){draw(7.99);return;}
    if(!raf)raf=window.requestAnimationFrame(tick);
  }
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    else startLoop();
  });
  resize();startLoop();
})();