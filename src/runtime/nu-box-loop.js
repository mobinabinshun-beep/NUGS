/* NUGS carton motion — lightweight, two-generation canvas loop.
   One canvas + one RAF. World travel and camera follow are separate screen-space terms. */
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
  let raf=0,last=0,elapsed=0;
  const resize=()=>{
    const r=canvas.getBoundingClientRect();
    scene.dpr=Math.min(window.devicePixelRatio||1,1.5);
    scene.w=Math.max(1,r.width);scene.h=Math.max(1,r.height);
    canvas.width=Math.round(scene.w*scene.dpr);
    canvas.height=Math.round(scene.h*scene.dpr);
    ctx.setTransform(scene.dpr,0,0,scene.dpr,0,0);
    scene.unit=clamp(Math.min(scene.w/12,scene.h/5.2),24,58);
    scene.ground=scene.h*.77;
    draw(reduced?11.59:elapsed);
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
    ctx.fillStyle="rgba(0,0,0,.22)";ctx.beginPath();ctx.ellipse(x,base+2,w*.62,size*.12,0,0,TAU);ctx.fill();
    polygon([[left+w,front+top],[left+w+d,front+top-d*.42],[left+w+d,base-d*.42],[left+w,base]],"#8b603c","#543a28",1.2);
    polygon([[left,front+top],[left+w,front+top],[left+w+d,front+top-d*.42],[left+d,front+top-d*.42]],"#e5c394","#8c633e",1.2);
    polygon([[left,front+top],[left+w,front+top],[left+w,base],[left,base]],"#c99a63","#704b30",1.4);
    ctx.fillStyle="rgba(244,218,174,.48)";ctx.fillRect(x-size*.055,front+top+2,size*.11,h-top-4);
    ctx.strokeStyle="rgba(100,65,39,.62)";ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(left+4,front+top+h*.2);ctx.lineTo(left+w-4,front+top+h*.2);ctx.stroke();
    const flapW=w*.96,flapH=size*.19,hingeY=front+top,lift=lidOpen*size*.34;
    polygon([[x-flapW/2,hingeY],[x+flapW/2,hingeY],[x+flapW/2+lift*.28,hingeY-flapH-lift],[x-flapW/2+lift*.28,hingeY-flapH-lift]],"#e7c797","#8c633e",1.2);
    const flap=lidOpen*size*.22;
    polygon([[left+2,hingeY+2],[left-size*.08,hingeY-flap],[left+size*.22,hingeY-flap*.55],[left+size*.2,hingeY+2]],"#d8b27f","#8c633e",1);
    polygon([[left+w-2,hingeY+2],[left+w+size*.08,hingeY-flap],[left+w-size*.22,hingeY-flap*.55],[left+w-size*.2,hingeY+2]],"#b98754","#704b30",1);
    ctx.restore();
  }
  function childScale(t){
    if(t<3.05)return .55;
    if(t<3.23)return .55+(.70-.55)*ease((t-3.05)/.18);
    if(t<3.72)return .70;
    if(t<3.90)return .70+(.85-.70)*ease((t-3.72)/.18);
    if(t<4.38)return .85;
    if(t<4.56)return .85+(.1-.85)*ease((t-4.38)/.18);
    return 1;
  }
  function draw(t){
    const w=scene.w,h=scene.h,u=scene.unit,g=scene.ground;
    if(!w||!h)return;
    const center=w*.5,travel=u*3.35,phaseLength=5.8;
    const cycle=t%(phaseLength*2),generation=Math.floor(cycle/phaseLength);
    const phase=cycle%phaseLength;
    const open=ease((phase-.12)/.58);
    const launch=ease((phase-.72)/.35);
    const move=smooth((phase-.88)/1.62);
    const camera=smooth((phase-1.0)/2.1);
    const jumpP=clamp((phase-.78)/1.72,0,1);
    const jumpY=Math.sin(jumpP*Math.PI)*u*1.22;
    const cameraShift=travel*camera;
    const parentX=center+cameraShift;
    const childX=center-travel*move+cameraShift;
    const parentAlpha=1-ease((phase-2.55)/.65);
    const childY=g-jumpY;
    const childSize=u*childScale(phase);
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle="#aab7c0";ctx.fillRect(0,g,w,1.5);
    const spacing=u*1.8;
    const dashOffset=-((cameraShift*.72)%spacing);
    ctx.fillStyle="rgba(173,190,201,.34)";
    for(let x=-spacing-dashOffset;x<w+spacing;x+=spacing)ctx.fillRect(x,g+9,u*.48,1.5);
    const parentIsA=generation===0;
    if(parentAlpha>.01)carton(parentX,g,u,open,parentAlpha);
    if(phase>.68){
      const childAlpha=ease((phase-.68)/.34);
      carton(childX,childY,childSize,0,childAlpha);
    }
    if(reduced){
      ctx.clearRect(0,0,w,h);ctx.fillStyle="#aab7c0";ctx.fillRect(0,g,w,1.5);
      carton(center,g,u,0,1);
    }
  }
  function tick(now){
    const dt=last?Math.min(.05,(now-last)/1000):0;
    last=now;elapsed+=dt;draw(elapsed);
    raf=window.requestAnimationFrame(tick);
  }
  function startLoop(){if(reduced){draw(11.59);return;}if(!raf)raf=window.requestAnimationFrame(tick);}
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    else startLoop();
  });
  resize();startLoop();
})();