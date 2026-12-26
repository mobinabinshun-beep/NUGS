/* NUGS — two-tone pixel silhouette square loop.
   Geometry is deliberately flat: two colors, hard edges, one canvas, one RAF. */
(function(){
  "use strict";
  const canvas=document.getElementById("nu-box-loop");
  if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:false,desynchronized:true});
  if(!ctx)return;
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INK="#000000",PAPER="#f2f2f2";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const ease=t=>{t=clamp(t,0,1);return 1-Math.pow(1-t,3);};
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const scene={w:0,h:0,dpr:1,ground:0,big:40};
  let raf=0,last=0,elapsed=0;
  const resize=()=>{
    const r=canvas.getBoundingClientRect();
    scene.dpr=Math.min(window.devicePixelRatio||1,1.5);
    scene.w=Math.max(1,r.width);scene.h=Math.max(1,r.height);
    canvas.width=Math.round(scene.w*scene.dpr);
    canvas.height=Math.round(scene.h*scene.dpr);
    ctx.setTransform(scene.dpr,0,0,scene.dpr,0,0);
    scene.big=scene.w<=400?34:40;
    scene.ground=Math.round(scene.h*.62);
    draw(reduced?6.39:elapsed);
  };
  function square(x,base,size){
    const s=Math.max(1,Math.round(size));
    const left=Math.round(x-s/2),top=Math.round(base-s);
    ctx.fillStyle=PAPER;
    ctx.fillRect(left,top,s,s);
  }
  function lid(x,y,size,open){
    const width=Math.round(size*1.08),thickness=Math.max(3,Math.round(size*.14));
    ctx.save();
    ctx.translate(Math.round(x),Math.round(y));
    ctx.rotate(-open*Math.PI*.48);
    ctx.fillStyle=PAPER;
    ctx.fillRect(-Math.round(width/2),-thickness,width,thickness);
    ctx.restore();
  }
  function growthScale(t){
    if(t<2.82)return .25;
    if(t<3.12)return .25;
    if(t<3.32)return .25+.25*ease((t-3.12)/.20);
    if(t<3.62)return .50;
    if(t<3.82)return .50+.25*ease((t-3.62)/.20);
    if(t<4.12)return .75;
    if(t<4.32)return .75+.25*ease((t-4.12)/.20);
    return 1;
  }
  function draw(time){
    const w=scene.w,h=scene.h,big=scene.big,g=scene.ground;
    if(!w||!h)return;
    const t=time%6.4,center=Math.round(w/2);
    const open=ease((t-.10)/.82);
    const jump=smooth((t-.62)/1.82);
    const camera=smooth((t-1.02)/1.42);
    const travel=Math.round(w*.76);
    const childWorldX=-travel*jump;
    const cameraShift=travel*camera;
    const childX=center+childWorldX+cameraShift;
    const parentX=center+cameraShift;
    const jumpProgress=clamp((t-.62)/1.82,0,1);
    const jumpHeight=Math.round(Math.sin(jumpProgress*Math.PI)*scene.h*.30);
    const airborne=t>=.62&&t<2.44;
    const landed=t>=2.44;
    const scale=landed?growthScale(t):.25;
    const childSize=Math.max(2,Math.round(big*scale));
    ctx.fillStyle=INK;ctx.fillRect(0,0,w,h);
    // The ground is fixed in the viewport; only sparse pixel marks scroll with the scene.
    ctx.fillStyle=PAPER;ctx.fillRect(0,g,w,1);
    const markGap=24,offset=Math.round(cameraShift)%markGap;
    for(let x=-markGap+offset;x<w+markGap;x+=markGap)ctx.fillRect(x,g+5,5,1);
    // Small square begins behind the large one; its rising top clears the parent's silhouette.
    if(t>=.50){
      const base=landed?g:g-jumpHeight;
      square(childX,base,childSize);
    }
    // Large square remains still while the lid opens, then recedes with camera/world motion.
    if(t<2.55){
      square(parentX,g,big);
      lid(parentX,g-big, big,open);
    }
    // Three explicit growth plateaus: 50%, 75%, then 100% of the original square.
    if(reduced){
      ctx.fillStyle=INK;ctx.fillRect(0,0,w,h);
      ctx.fillStyle=PAPER;ctx.fillRect(0,g,w,1);
      square(center,g,big);
    }
  }
  function tick(now){
    const dt=last?Math.min(.05,(now-last)/1000):0;
    last=now;elapsed+=dt;draw(elapsed);
    raf=window.requestAnimationFrame(tick);
  }
  function start(){
    if(reduced){draw(6.39);return;}
    if(!raf)raf=window.requestAnimationFrame(tick);
  }
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    else start();
  });
  resize();start();
})();