/* NUGS calibration loader — independent box-animation layer.
   One canvas, one RAF, deterministic pixel cells; no scene-wide fade layer. */
(function(){
  "use strict";
  const canvas=document.getElementById("nu-box-loop");
  const gate=document.getElementById("nu-entry-gate");
  const worldStage=document.getElementById("nu-world-stage");
  const status=document.getElementById("nu-loader-status");
  const enterButton=document.getElementById("nu-enter-world");
  const enterLabel=document.getElementById("nu-enter-label");
  const languageButton=document.getElementById("nu-language-toggle");
  if(!canvas||!gate||!worldStage||!status||!enterButton||!enterLabel||!languageButton)return;
  const ctx=canvas.getContext("2d",{alpha:false,desynchronized:true});
  if(!ctx)return;

  const INK="#080e19",PAPER="#f2f2f2",CELL=3,CYCLE=6.4;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const ease=t=>{t=clamp(t,0,1);return 1-Math.pow(1-t,3);};
  const smoother=t=>{t=clamp(t,0,1);return t*t*t*(t*(t*6-15)+10);};
  const scene={w:0,h:0,ground:0,big:40};
  let raf=0,last=0,elapsed=0,loaded=document.readyState==="complete",calibrated=false,readyDispatched=false,entered=false;
  let language="en";

  try{
    const saved=localStorage.getItem("nu-entry-language");
    if(saved==="en"||saved==="fa")language=saved;
  }catch(_){}

  const copy={
    en:{loading:"CALIBRATING ENTRY SEQUENCE",ready:"CALIBRATION READY",enter:"ENTER WORLD",language:"EN / FA"},
    fa:{loading:"در حال کالیبره‌کردن ورودی",ready:"کالیبراسیون آماده است",enter:"ورود به دنیا",language:"FA / EN"}
  };
  function updateLanguage(){
    const t=copy[language];
    document.documentElement.lang=language;
    document.documentElement.dir=language==="fa"?"rtl":"ltr";
    status.textContent=calibrated?t.ready:t.loading;
    enterLabel.textContent=t.enter;
    languageButton.textContent=t.language;
    languageButton.setAttribute("aria-label",language==="fa"?"تغییر زبان":"Change language");
  }
  function checkReady(){
    if(!entered&&loaded&&calibrated){
      enterButton.hidden=false;
      updateLanguage();
      if(!readyDispatched){
        readyDispatched=true;
        window.dispatchEvent(new CustomEvent("nu:calibration-ready",{detail:{loader:"NUGS-CALIBRATION-LOADER-001",language}}));
      }
    }
  }
  languageButton.addEventListener("click",()=>{
    language=language==="en"?"fa":"en";
    try{localStorage.setItem("nu-entry-language",language);}catch(_){}
    updateLanguage();
  });
  function enterWorld(){
    if(entered||!loaded||!calibrated)return;
    entered=true;
    window.dispatchEvent(new CustomEvent("nu:enter-world",{detail:{loader:"NUGS-CALIBRATION-LOADER-001",language}}));
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    gate.classList.add("is-entered");
    worldStage.hidden=false;
    window.setTimeout(()=>gate.remove(),480);
  }
  enterButton.addEventListener("click",enterWorld);
  document.addEventListener("keydown",event=>{
    if(event.key==="Enter"&&!enterButton.hidden){event.preventDefault();enterWorld();}
  });
  window.addEventListener("load",()=>{loaded=true;checkReady();},{once:true});

  function resize(){
    const rect=canvas.getBoundingClientRect();
    scene.w=Math.max(1,rect.width);
    scene.h=Math.max(1,rect.height);
    canvas.width=Math.round(scene.w);
    canvas.height=Math.round(scene.h);
    ctx.setTransform(1,0,0,1,0,0);
    scene.big=scene.w<=400?34:40;
    // Invisible support baseline: a mathematical contact reference, never drawn.
    scene.ground=Math.round(scene.h*.62);
    draw(elapsed);
  }

  // Every 2x2 group loses exactly 1, then 2, then 3, then 4 cells.
  // Stable rank + right-to-left spatial delay prevents random flicker.
  function pixelRect(x,y,width,height,progress){
    const cols=Math.ceil(width/CELL),rows=Math.ceil(height/CELL);
    ctx.fillStyle=PAPER;
    for(let row=0;row<rows;row++){
      for(let col=0;col<cols;col++){
        const rank=((1-(col&1))<<1)|(row&1);
        const delay=.55*((cols-1-col)/Math.max(1,cols-1));
        const local=clamp((progress-delay)/(1-delay),0,1);
        const stage=Math.min(4,Math.floor(local*4+1e-9));
        if(rank<stage)continue;
        ctx.fillRect(Math.round(x+col*CELL),Math.round(y+row*CELL),
          Math.min(CELL,Math.ceil(width-col*CELL)),
          Math.min(CELL,Math.ceil(height-row*CELL)));
      }
    }
  }
  function boxBody(x,base,size,progress){
    const s=Math.max(1,Math.round(size));
    pixelRect(Math.round(x-s/2),Math.round(base-s),s,s,progress);
  }
  function rearLidFlange(x,y,size,angle,progress){
    const width=Math.round(size);
    const thickness=Math.max(2,Math.round(size*.075));
    const flangeLength=Math.max(4,Math.round(size*.18));
    // Matching L-shaped returns are attached at both ends of the lid.
    // Their long-axis footprint stays within the square's exact width.
    // Draw behind the body so the inner portions remain naturally occluded.
    ctx.save();
    ctx.translate(Math.round(x+size/2),Math.round(y));
    ctx.rotate(angle);
    pixelRect(-thickness,0,thickness,flangeLength,progress);
    pixelRect(-width,0,thickness,flangeLength,progress);
    ctx.restore();
  }
  function rearLid(x,y,size,angle,progress){
    const width=Math.round(size);
    const thickness=Math.max(2,Math.round(size*.075));
    ctx.save();
    ctx.translate(Math.round(x+size/2),Math.round(y));
    ctx.rotate(angle);
    pixelRect(-width,-Math.round(thickness/2),width,thickness,progress);
    ctx.restore();
  }
  function frontTongue(x,y,size,swing,progress){
    const width=Math.max(5,Math.round(size*.34));
    const thickness=Math.max(3,Math.round(size*.12));
    // Fixed hinge at the front-left corner of the top edge.
    // The flap stays attached and swings outward with the owner's specified
    // negative rotation; the body is drawn afterward to occlude its tucked-in part.
    const hingeX=Math.round(x-size/2+1);
    ctx.save();
    ctx.translate(hingeX,Math.round(y));
    ctx.rotate(-swing*Math.PI*.34);
    pixelRect(0,Math.round(thickness/2),width,thickness,progress);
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
  function parentDissolve(x,w){
    const u=x/Math.max(1,w);
    return smoother((u-.50)/.15);
  }

  function draw(time){
    const w=scene.w,h=scene.h,g=scene.ground,big=scene.big;
    if(!w||!h||entered)return;
    const t=time%CYCLE,center=Math.round(w/2);
    const open=ease((t-.10)/1.40);
    // Preserve the approved opening envelope through 1.50s, then continue
    // the same attached lid rotation smoothly to its horizontal rightward pose.
    const lidAngle=t<=1.50?open*Math.PI*.48:
      Math.PI*(.48+.52*smoother((t-1.50)/.36));
    const travel=Math.round(w*.25);
    const launch=.42,land=2.44;
    // The rear lid starts first; the attached front tongue flicks open
    // with the child's launch and reaches its outward pose in 0.16s.
    const tongueSwing=ease((t-launch)/.16);
    const jump=clamp((t-launch)/(land-launch),0,1);
    const horizontal=smoother((jump-.14)/.86);
    const cameraProgress=smoother((t-(launch+.12))/(land-(launch+.12)));
    const cameraShift=travel*cameraProgress;
    const childX=center-travel*horizontal+cameraShift;
    const parentX=center+cameraShift;
    const apex=.58;
    const arc=jump<=apex?Math.sin((jump/apex)*Math.PI*.5):1-smoother((jump-apex)/(1-apex));
    const jumpHeight=Math.round(arc*h*.46);
    const landed=t>=land;
    const childSize=Math.max(2,Math.round(big*(landed?growthScale(t):.25)));
    const parentProgress=parentDissolve(parentX,w);
    const parentTop=g-big;

    ctx.fillStyle=INK;
    ctx.fillRect(0,0,w,h);

    if(parentProgress<1){
      // Draw beneath the body: the hidden inner portion is occluded while
      // the flap swings out on its circular hinge arc.
      frontTongue(parentX,parentTop,big,tongueSwing,parentProgress);
      rearLidFlange(parentX,parentTop,big,lidAngle,parentProgress);
      boxBody(parentX,g,big,parentProgress);
      rearLid(parentX,parentTop,big,lidAngle,parentProgress);
    }

    // The child is hidden by the parent until it clears the upper opening.
    const childBase=landed?g:g-jumpHeight;
    ctx.save();
    if(parentProgress<1&&!landed){
      ctx.beginPath();
      ctx.rect(0,0,w,Math.max(0,parentTop));
      ctx.clip();
    }
    boxBody(childX,childBase,childSize,0);
    ctx.restore();
  }

  function tick(now){
    const dt=last?Math.min(.05,(now-last)/1000):0;
    last=now;elapsed+=dt;
    if(!calibrated&&elapsed>=CYCLE){calibrated=true;checkReady();}
    draw(elapsed);
    raf=window.requestAnimationFrame(tick);
  }
  function start(){if(!raf&&!entered)raf=window.requestAnimationFrame(tick);}
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    else start();
  });
  updateLanguage();
  resize();
  if(loaded)checkReady();
  start();
})();