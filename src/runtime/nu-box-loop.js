/* NUGS — two-tone pixel silhouette square loop.
   Geometry is deliberately flat: two colors, hard edges, one canvas, one RAF. */
(function(){
  "use strict";
  const canvas=document.getElementById("nu-box-loop");
  if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:false,desynchronized:true});
  if(!ctx)return;
  const INK="#080e19",PAPER="#f2f2f2";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const ease=t=>{t=clamp(t,0,1);return 1-Math.pow(1-t,3);};
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const smoother=t=>{t=clamp(t,0,1);return t*t*t*(t*(t*6-15)+10);};
  // Five operational viewport zones: far-left exit, left reveal, center action,
  // right-side fade onset, far-right full disappearance.
  const zoneOpacity=(x,w)=>{
    const u=x/Math.max(1,w);
    if(u<-.26||u>1.26)return 0;
    if(u<.22)return smooth((u+.26)/.48);
    if(u<=.78)return 1;
    return 1-smooth((u-.78)/.48);
  };
  const scene={w:0,h:0,dpr:1,ground:0,big:40};
  let raf=0,last=0,elapsed=0;
  const resize=()=>{
    const r=canvas.getBoundingClientRect();
    scene.dpr=1;
    scene.w=Math.max(1,r.width);scene.h=Math.max(1,r.height);
    canvas.width=Math.round(scene.w*scene.dpr);
    canvas.height=Math.round(scene.h*scene.dpr);
    ctx.setTransform(scene.dpr,0,0,scene.dpr,0,0);
    scene.big=scene.w<=400?34:40;
    scene.ground=Math.round(scene.h*.62);
    draw(elapsed);
  };
  function square(x,base,size){
    const s=Math.max(1,Math.round(size));
    const left=Math.round(x-s/2),top=Math.round(base-s);
    ctx.fillStyle=PAPER;
    ctx.fillRect(left,top,s,s);
  }
  function lid(x,y,size,open){
    const width=Math.round(size*1.08),thickness=Math.max(3,Math.round(size*.14));
    // Hinge at the left edge: the free edge swings upward instead of
    // rotating the lid around its own center.
    ctx.save();
    ctx.translate(Math.round(x-size/2),Math.round(y));
    ctx.rotate(-open*Math.PI*.48);
    ctx.fillStyle=PAPER;
    ctx.fillRect(0,-Math.round(thickness/2),width,thickness);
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
    const open=ease((t-.10)/1.40);
    const jump=smoother((t-.42)/2.02);
    const camera=smooth((t-1.02)/1.42);
    const travel=Math.round(w*.76);
    // Owner correction: visible travel is right-to-left; camera follows the child.
    const childWorldX=-travel*jump;
    const cameraShift=travel*camera;
    const childX=center+childWorldX+cameraShift;
    const parentX=center+cameraShift;
    const jumpProgress=clamp((t-.42)/2.02,0,1);
    // Asymmetric smooth arc: the apex is deliberately late, near the parent's fade-out.
    const apex=.84;
    const arc=jumpProgress<=apex
      ? smoother(jumpProgress/apex)
      : 1-smoother((jumpProgress-apex)/(1-apex));
    const jumpHeight=Math.round(arc*scene.h*.30);
    const emerging=t>=.39;
    const landed=t>=2.44;
    const scale=landed?growthScale(t):.25;
    const childSize=Math.max(2,Math.round(big*scale));
    ctx.fillStyle=INK;ctx.fillRect(0,0,w,h);
    // The ground is fixed in the viewport; only sparse pixel marks scroll with the scene.
    ctx.fillStyle=PAPER;ctx.fillRect(0,g,w,1);
    const markGap=24,offset=Math.round(cameraShift)%markGap;
    for(let x=-markGap+offset;x<w+markGap;x+=markGap)ctx.fillRect(x,g+5,5,1);
    // Draw the large square first so the emerging square can pass in front
    // only after it clears the top edge or leaves the parent's side bounds.
    const parentLeft=parentX-big/2,parentRight=parentX+big/2,parentTop=g-big;
    if(t<2.55){
      const alpha=zoneOpacity(parentX,w);
      if(alpha>0){
        ctx.save();ctx.globalAlpha=alpha;
        square(parentX,g,big);
        lid(parentX,parentTop,big,open);
        ctx.restore();
      }
    }
    if(emerging){
      const base=landed?g:g-jumpHeight;
      ctx.save();
      ctx.beginPath();
      // Visible region = above the parent's top, plus the areas outside
      // its left/right silhouette. This preserves the "from behind" read.
      ctx.rect(0,0,w,Math.max(0,parentTop));
      ctx.rect(0,parentTop,Math.max(0,parentLeft),Math.max(0,h-parentTop));
      ctx.rect(Math.max(0,parentRight),parentTop,Math.max(0,w-parentRight),Math.max(0,h-parentTop));
      ctx.clip();
      square(childX,base,childSize);
      ctx.restore();
    }
    // Three explicit growth plateaus: 50%, 75%, then 100% of the original square.
  }
  function tick(now){
    const dt=last?Math.min(.05,(now-last)/1000):0;
    last=now;elapsed+=dt;draw(elapsed);
    raf=window.requestAnimationFrame(tick);
  }
  function start(){
    if(!raf)raf=window.requestAnimationFrame(tick);
  }
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    else start();
  });
  resize();start();
})();