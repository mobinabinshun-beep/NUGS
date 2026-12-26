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
  const zoneVisibility=(x,w)=>{
    const u=x/Math.max(1,w);
    if(u<-.26||u>1.26)return 0;
    if(u<.22)return smooth((u+.26)/.48);
    if(u<=.78)return 1;
    return 1-smooth((u-.78)/.48);
  };
  // Reveal/erase the square's actual geometry with a hard-edged horizontal wipe.
  // "left" keeps the left portion; "right" keeps the right portion.
  function clipSquare(x,base,size,visible,anchor){
    const s=Math.max(1,Math.round(size));
    const left=Math.round(x-s/2),top=Math.round(base-s);
    const amount=Math.round(s*clamp(visible,0,1));
    ctx.beginPath();
    ctx.rect(anchor==="right"?left+s-amount:left,top,amount,s);
    ctx.clip();
  }
  // Parent geometry is progressively erased from its trailing/right edge.
  // The wider interval spreads the transition across the full camera-follow motion.
  const parentFade=(x,w)=>{
    const u=x/Math.max(1,w);
    return 1-smoother((u-.50)/(.65-.50));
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
  // Four-cell pixel groups dissolve in exact 25% steps.
  // The spatial delay makes the right edge advance first, then the front moves left.
  // A fixed 3px cell keeps rendering predictable; no particles or per-cell state.
  function pixelRect(x,y,width,height,progress){
    const cell=3;
    const cols=Math.ceil(width/cell),rows=Math.ceil(height/cell);
    ctx.fillStyle=PAPER;
    for(let row=0;row<rows;row++){
      for(let col=0;col<cols;col++){
        // Each 2x2 group is one four-pixel unit: 1, then 2, then 3, then 4 off.
        // Within each group, the right column is extinguished before the left.
        const rank=((1-(col&1))<<1)|(row&1);
        const rightToLeftDelay=.55*((cols-1-col)/Math.max(1,cols-1));
        const localProgress=clamp((progress-rightToLeftDelay)/(1-rightToLeftDelay),0,1);
        const stage=Math.min(4,Math.floor(localProgress*4+1e-9));
        if(rank<stage)continue;
        ctx.fillRect(
          Math.round(x+col*cell),
          Math.round(y+row*cell),
          Math.min(cell,Math.ceil(width-col*cell)),
          Math.min(cell,Math.ceil(height-row*cell))
        );
      }
    }
  }
  function square(x,base,size,dissolveProgress=0){
    const s=Math.max(1,Math.round(size));
    const left=Math.round(x-s/2),top=Math.round(base-s);
    pixelRect(left,top,s,s,dissolveProgress);
  }
  function lid(x,y,size,open,dissolveProgress=0){
    const width=Math.round(size*1.08),thickness=Math.max(3,Math.round(size*.14));
    // The pixel pattern is applied in the lid's local space after hinge rotation.
    ctx.save();
    ctx.translate(Math.round(x+size/2),Math.round(y));
    ctx.rotate(open*Math.PI*.48);
    pixelRect(-width,-Math.round(thickness/2),width,thickness,dissolveProgress);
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
    const travel=Math.round(w*.25);
    const launchAt=.42,landAt=2.44;
    const jumpProgress=clamp((t-launchAt)/(landAt-launchAt),0,1);
    // B starts at the parent's floor. Its first impulse is almost vertical;
    // the leftward component develops only after it has begun clearing A.
    const horizontalStart=.14;
    const horizontalProgress=smoother((jumpProgress-horizontalStart)/(1-horizontalStart));
    const childWorldX=-travel*horizontalProgress;
    // Delayed, eased camera follow: B first reads as moving up-left, then
    // stays near frame center while the stationary parent drifts right.
    const cameraProgress=smoother((t-(launchAt+.12))/(landAt-(launchAt+.12)));
    const cameraShift=travel*cameraProgress;
    const childX=center+childWorldX+cameraShift;
    const parentX=center+cameraShift;
    // Short horizontal travel (one-fifth of the frame) paired with a higher
    // apex; the camera follows horizontally so the child stays near center.
    const apex=.58;
    const arc=jumpProgress<=apex
      ? Math.sin((jumpProgress/apex)*Math.PI*.5)
      : 1-smoother((jumpProgress-apex)/(1-apex));
    const jumpHeight=Math.round(arc*scene.h*.46);
    const emerging=true; // The child begins at A's floor and stays occluded by A until it clears the upper opening.
    const landed=t>=landAt;
    const scale=landed?growthScale(t):.25;
    const childSize=Math.max(2,Math.round(big*scale));
    ctx.fillStyle=INK;ctx.fillRect(0,0,w,h);
    // The ground is fixed in the viewport; only sparse pixel marks scroll with the scene.
    ctx.fillStyle=PAPER;ctx.fillRect(0,g,w,1);
    const markGap=24,offset=Math.round(cameraShift)%markGap;
    for(let x=-markGap+offset;x<w+markGap;x+=markGap)ctx.fillRect(x,g+5,5,1);
    // The parent fades as it travels into the right-side edge zone.
    // The child is revealed strictly through the top edge, never from below
    // or from either side of the parent.
    const parentTop=g-big;
    // Four-stage pixel extinction sweeps from the right edge toward the left.
    // The parentVisibility value remains only for the child's occlusion test.
    const parentDissolveProgress=1-parentFade(parentX,w);
    const parentVisibility=1-parentDissolveProgress;
    if(parentDissolveProgress<1){
      square(parentX,g,big,parentDissolveProgress);
      lid(parentX,parentTop,big,open,parentDissolveProgress);
    }
    if(emerging){
      const base=landed?g:g-jumpHeight;
      ctx.save();
      if(parentVisibility>0&&!landed){
        ctx.beginPath();
        ctx.rect(0,0,w,Math.max(0,parentTop));
        ctx.clip();
      }
      const childVisibility=zoneVisibility(childX,w);
      const childAnchor=childX/w<.22?"left":"right";
      if(childVisibility>0){
        clipSquare(childX,base,childSize,childVisibility,childAnchor);
        square(childX,base,childSize);
      }
      ctx.restore();
    }
    // Square entry/exit is handled by geometry clipping above, not a viewport alpha veil.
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