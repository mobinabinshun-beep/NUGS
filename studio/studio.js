(()=>{'use strict';const $=id=>document.getElementById(id),c=$('view');let ctx=c.getContext('2d');const workCanvas=document.createElement('canvas');workCanvas.width=c.width;workCanvas.height=c.height;
let camera={x:0,y:0,z:0,zoom:1,rot:0,rx:0,ry:0,rz:0},navMode='object',pointers=new Map(),gesture=null;
function projectWorld(x,y,z=0){let dx=x-c.width/2,dy=y-c.height/2,dz=z-camera.z,cy=Math.cos(camera.ry),sy=Math.sin(camera.ry),cx=Math.cos(camera.rx),sx=Math.sin(camera.rx),x1=dx*cy-dz*sy,z1=dx*sy+dz*cy,y1=dy*cx-z1*sx,z2=dy*sx+z1*cx,p=700/(700+z2);p=Math.max(.22,Math.min(3.5,p));return{x:c.width/2+x1*p,y:c.height/2+y1*p,scale:p}}
function unprojectWorld(x,y,z=0){let p=projectWorld(c.width/2,c.height/2,z),q=projectWorld(c.width/2+1,c.height/2,z),r=projectWorld(c.width/2,c.height/2+1,z),a=q.x-p.x,b=r.x-p.x,d=q.y-p.y,e=r.y-p.y,det=a*e-b*d;if(Math.abs(det)<1e-6)return{x,y};let X=x-p.x,Y=y-p.y;return{x:c.width/2+(X*e-Y*b)/det,y:c.height/2+(Y*a-X*d)/det}}
function worldLayer(o,s){let x=s.x,y=s.y,z=+o.z||0,seen=new Set([o.id]),p=items.find(v=>v.id===o.parentId);while(p&&!seen.has(p.id)){seen.add(p.id);let ps=stateAt(p,frame);x+=ps.x;y+=ps.y;z+=+p.z||0;p=items.find(v=>v.id===p.parentId)}return{x,y,z}}
function setNav(m){navMode=m;$('modeObject').classList.toggle('mode-on',m==='object');$('modeCamera').classList.toggle('mode-on',m==='camera');msg(m==='camera'?'حالت دوربین':'حالت انتخاب و تغییر شیء')}
$('modeObject').onclick=()=>setNav('object');$('modeCamera').onclick=()=>setNav('camera');
$('zoomIn').onclick=()=>{camera.zoom=Math.min(8,camera.zoom*1.2);render()};$('zoomOut').onclick=()=>{camera.zoom=Math.max(.15,camera.zoom/1.2);render()};
$('zoomReset').onclick=()=>{camera={x:0,y:0,z:0,zoom:1,rot:0,rx:0,ry:0,rz:0};syncCameraUI();render()};
$('nugPad').onclick=e=>{let b=e.target.closest('[data-angle]');if(!b)return;let n=+b.dataset.angle;camera.rot=(n-4)*Math.PI/4;render()};
function camPoint(e){let r=c.getBoundingClientRect(),sx=(e.clientX-r.left)*c.width/r.width,sy=(e.clientY-r.top)*c.height/r.height,dx=sx-c.width/2-camera.x,dy=sy-c.height/2-camera.y,co=Math.cos(-camera.rot),si=Math.sin(-camera.rot);return{x:(dx*co-dy*si)/camera.zoom+c.width/2,y:(dx*si+dy*co)/camera.zoom+c.height/2}}
function applyCamera(){ctx.translate(c.width/2+camera.x,c.height/2+camera.y);ctx.rotate(camera.rot);ctx.scale(camera.zoom,camera.zoom);ctx.translate(-c.width/2,-c.height/2)}
c.addEventListener('wheel',e=>{e.preventDefault();let before=camPoint(e);camera.zoom=Math.max(.15,Math.min(8,camera.zoom*(e.deltaY<0?1.12:.89)));let after=camPoint(e);camera.x+=(after.x-before.x)*camera.zoom;render()},{passive:false});

/* Merge every existing tool/property group into one hierarchical right-side drawer.
   Controls keep their original IDs and event handlers. */
const layout=document.querySelector('.layout'),stage=document.querySelector('.stage'),oldDrawers=[...layout.querySelectorAll(':scope > aside')],drawer=document.createElement('aside');drawer.id='unifiedDrawer';drawer.setAttribute('aria-label','کشوی ابزارها');
const brand=document.createElement('div');brand.className='workspace-brand';brand.innerHTML='<b>N.U Game Studio</b><span>میزکار یکپارچه · جست‌وجو و دسترسی مستقیم</span><input id="toolSearch" type="search" placeholder="جست‌وجوی ابزار، بخش یا فرمان…" aria-label="جست‌وجوی ابزارها">';drawer.append(brand);
function packSections(source,prefix){let current=null,content=null;[...source.childNodes].forEach(node=>{if(node.nodeType===1&&node.tagName==='H3'){current=document.createElement('details');content=document.createElement('div');content.className='drawer-content';let summary=document.createElement('summary');summary.textContent=node.textContent.trim();current.append(summary,content);drawer.append(current)}else if(current){if(node.nodeType===1&&node.tagName==='HR')return;content.append(node)}})}
oldDrawers.forEach((a,i)=>packSections(a,i?'properties':'tools'));oldDrawers.forEach(a=>a.remove());document.body.append(drawer);
/* Keep high-frequency controls and the complete layer stack at the top of the workspace. */
const priority=['لایه‌ها','ابزارهای طراحی','قلم و ظاهر','ویژگی‌های انتخاب‌شده','کتابخانهٔ نمونه‌ها'];
const sections=[...drawer.querySelectorAll(':scope > details')];
sections.sort((a,b)=>{const label=x=>x.querySelector(':scope > summary')?.textContent.trim()||'';const ai=priority.findIndex(x=>label(a).includes(x)),bi=priority.findIndex(x=>label(b).includes(x));return (ai<0?999:ai)-(bi<0?999:bi)});
sections.forEach(section=>{section.open=false;drawer.append(section)});
const advanced=document.createElement('details');advanced.innerHTML='<summary>مدل‌سازی، مجسمه‌سازی و مواد</summary><div class="drawer-content"><div class="workspace-hint">قفسهٔ یکپارچهٔ ابزارهای مدل‌سازی در برنامهٔ توسعه: حجم‌سازی و تراش، توپولوژی، UV، رنگ‌آمیزی سطح، قلم‌موهای حجمی، پارچه و لباس، مو و متریال. این بخش هنوز موتور واقعی مدل‌سازی سه‌بعدی ندارد.</div><label>نمایش مدل <select><option>نمایش سه‌بعدی — در حال توسعه</option><option>نمای روبه‌رو</option><option>نمای بالا</option><option>نمای جانبی</option></select></label><label>جهت دوربین <select><option>آزاد — در حال توسعه</option><option>بالا</option><option>پایین</option><option>چپ</option><option>راست</option></select></label></div>';drawer.append(advanced);
const spatial=document.createElement('details');spatial.id='spatialWorkbench';spatial.innerHTML='<summary>هندسه، توپولوژی و مقیاس‌های جهان</summary><div class="drawer-content"><div class="workspace-hint">هستهٔ فضایی مشترک: نقطه، خط راست، نیم‌خط و پاره‌خط به‌صورت primitives ریاضی مستقل از رندر ذخیره می‌شوند. داده‌ها در XYZ محلی‌اند؛ پیش‌نمایش فعلی شماتیک است.</div><div class="tools spatial-tools"><button data-spatial="point">نقطه</button><button data-spatial="line">خط راست</button><button data-spatial="ray">نیم‌خط</button><button data-spatial="segment">پاره‌خط</button><button data-spatial="surface">سطح</button><button data-spatial="volume">حجم</button><button data-spatial="topology">توپولوژی مش</button><button data-spatial="atom">اتم</button><button data-spatial="atmosphere">اتمسفر</button><button data-spatial="universe">یونیورس</button></div><p class="small" id="spatialInfo">هر عنصر به‌صورت موجودیت داده‌ای با مختصات محلی XYZ ساخته می‌شود. توپولوژی دارای رأس/یال/وجه و اعتبارسنجی اتصال است؛ اتم، اتمسفر و یونیورس نیز دادهٔ سلسله‌مراتبی دارند.</p></div>';drawer.append(spatial);
const animation=document.createElement('details');animation.innerHTML='<summary>حرکت، ریگ و موشن‌کپچر</summary><div class="drawer-content"><div class="workspace-hint">تایم‌لاین و کلیدفریم دوبعدی و ورود BVH در ابزار فعلی فعال است. ریگ سه‌بعدی، ضبط زندهٔ دوربین، رهگیری بدن/دست/چهره و انتقال حرکت به مدل هنوز پیاده‌سازی نشده‌اند.</div></div>';drawer.append(animation);
const sound=document.createElement('details');sound.innerHTML='<summary>صدا از رنگ، حجم و حرکت</summary><div class="drawer-content"><div class="workspace-hint">طرح موتور هم‌نگاشت: رنگ و گرمی، روشنایی، اشباع، حجم، ارتفاع، تیزی لبه، سرعت و شدت حرکت به پارامترهای زیر و بمی، بلندی، طیف و بافت صدا متصل می‌شوند. تولید و استخراج صوت هنوز پیاده‌سازی نشده است.</div><label>شدت رنگ / شدت صدا <input type="range" min="0" max="100" value="60" disabled></label><label>گرمی رنگ / گرمی صدا <input type="range" min="0" max="100" value="50" disabled></label></div>';drawer.append(sound);
const exportBox=document.createElement('details');exportBox.innerHTML='<summary>ساخت، بسته‌بندی و خروجی</summary><div class="drawer-content"><div class="workspace-hint">خروجی‌های فعال این نسخه: فایل پروژهٔ NUGS/JSON، PNG، JPG، WebP، SVG، XML، CSS، JavaScript و HTML. GIF و ویدیو تا آماده‌شدن encoder واقعی غیرفعال‌اند. خروجی‌های GLB/GLTF/OBJ/FBX و بسته‌های نصب دسکتاپ/موبایل هنوز پیاده‌سازی نشده‌اند.</div></div>';drawer.append(exportBox);
const blueprint=document.createElement('details');blueprint.innerHTML='<summary>بلوپرینت، راهنما و کنترل دقت</summary><div class="drawer-content"><div class="workspace-hint">راهنماهای دیداری فقط روی میزکار نمایش داده می‌شوند و در فایل خروجی تصویر وارد نمی‌شوند.</div><label><input id="guideCenter" type="checkbox"> خطوط مرکزی و تقسیم مساوی بوم</label><label><input id="guideXYZ" type="checkbox"> نشانگر جهت XYZ</label><p class="small">محورهای X و Y و نشانگر Z برای جهت‌یابی‌اند؛ ابزارهای اسنپ، تثبیت خط و لرزش‌گیری قلم در فاز بعدی متصل می‌شوند.</p></div>';drawer.append(blueprint);
const codeWorkbench=document.createElement('details');codeWorkbench.id='codeWorkbench';codeWorkbench.innerHTML='<summary>بازبینی و استخراج کد</summary><div class="drawer-content"><label>نوع کد <select id="codeKind"><option value="html">HTML کامل</option><option value="xml">XML پروژه</option><option value="css">CSS حرکت</option><option value="js">JavaScript صحنه</option><option value="svg">SVG</option></select></label><textarea id="codePreview" spellcheck="false" readonly placeholder="پیش‌نمایش کد تولیدشده"></textarea><div class="code-actions"><button id="refreshCode">به‌روزرسانی کد</button><button id="copyCode">کپی کد</button></div><p class="small">کدها از وضعیت جاری پروژه تولید می‌شوند؛ فایل‌های جداگانه نیز از نوار خروجی قابل دریافت‌اند.</p></div>';drawer.append(codeWorkbench);

/* Compact category rail + one focused slide-over drawer. */
const drawerToggle=document.createElement('button');drawerToggle.id='nugsDrawerToggle';drawerToggle.type='button';drawerToggle.setAttribute('aria-label','باز کردن کشوی ابزارها');drawerToggle.setAttribute('aria-controls','unifiedDrawer');drawerToggle.setAttribute('aria-expanded','false');drawerToggle.textContent='☷';
function setDrawerOpen(open){document.body.classList.toggle('nugs-drawer-open',!!open);drawerToggle.setAttribute('aria-expanded',open?'true':'false');drawerToggle.setAttribute('aria-label',open?'بستن کشوی ابزارها':'باز کردن کشوی ابزارها')}
drawerToggle.onclick=()=>setDrawerOpen(!document.body.classList.contains('nugs-drawer-open'));document.body.append(drawerToggle);
const drawerBackdrop=document.createElement('button');drawerBackdrop.id='nugsDrawerBackdrop';drawerBackdrop.type='button';drawerBackdrop.setAttribute('aria-label','بستن کشوی ابزارها');drawerBackdrop.onclick=()=>setDrawerOpen(false);document.body.append(drawerBackdrop);
/* Navigation is grouped into nested sections below; no permanent category strip is rendered. */
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setDrawerOpen(false)}});
const cameraTools=document.createElement('details');cameraTools.id='advanced3dTools';cameraTools.open=true;cameraTools.innerHTML='<summary>دوربین و محورهای سه‌بعدی</summary><div class="drawer-content"><div class="row"><label>چرخش X <input id="camRX" type="range" min="-180" max="180" value="0"></label><label>چرخش Y <input id="camRY" type="range" min="-180" max="180" value="0"></label></div><div class="row"><label>چرخش Z <input id="camRZ" type="range" min="-180" max="180" value="0"></label><label>عمق دوربین Z <input id="camZ" type="range" min="-500" max="500" value="0"></label></div><div class="tools"><button data-view="front">روبرو</button><button data-view="back">پشت</button><button data-view="top">بالا</button><button data-view="bottom">پایین</button><button data-view="left">چپ</button><button data-view="right">راست</button><button data-view="iso">ایزومتریک</button></div><p class="small">نمایش فعلی، دوربین پرسپکتیو سبک روی بوم Canvas است؛ هنوز موتور مش سه‌بعدی، نورپردازی فیزیکی و ویرایش رأس‌ها نیست.</p></div>';drawer.append(cameraTools);
function syncCameraUI(){if(!$('camRX'))return;$('camRX').value=Math.round(camera.rx*180/Math.PI);$('camRY').value=Math.round(camera.ry*180/Math.PI);$('camRZ').value=Math.round(camera.rz*180/Math.PI);$('camZ').value=camera.z}
['camRX','camRY','camRZ','camZ'].forEach(id=>{let el=()=>$(id);document.addEventListener('input',e=>{if(e.target.id!==id)return;let v=+e.target.value;if(id==='camRX')camera.rx=v*Math.PI/180;if(id==='camRY')camera.ry=v*Math.PI/180;if(id==='camRZ'){camera.rz=v*Math.PI/180;camera.rot=camera.rz}if(id==='camZ')camera.z=v;render()})});
cameraTools.addEventListener('click',e=>{let b=e.target.closest('[data-view]');if(!b)return;let v=b.dataset.view;camera.rx=0;camera.ry=0;camera.rz=0;if(v==='back')camera.ry=Math.PI;if(v==='top')camera.rx=-Math.PI/2;if(v==='bottom')camera.rx=Math.PI/2;if(v==='left')camera.ry=-Math.PI/2;if(v==='right')camera.ry=Math.PI/2;if(v==='iso'){camera.rx=-.615;camera.ry=.785;camera.rz=0}camera.rot=camera.rz;syncCameraUI();render()});
const layerTools=document.createElement('details');layerTools.id='layerRelations';layerTools.innerHTML='<summary>عمق، فاصله و اتصال لایه‌ها</summary><div class="drawer-content"><label>عمق لایهٔ انتخابی Z <input id="layerZ" type="range" min="-500" max="500" value="0"></label><label>فاصلهٔ لایه‌ها <input id="layerSpacing" type="range" min="0" max="200" value="24"></label><label>اتصال به لایهٔ والد <select id="layerParent"><option value="">بدون والد</option></select></label><div class="row"><button id="applyLayerRelation">ثبت اتصال</button><button id="clearLayerRelation">قطع اتصال</button></div><p class="small">اتصال والد/فرزند، حرکت انتقالی و عمق Z را به‌صورت سلسله‌مراتبی دنبال می‌کند. ترتیب نمایش بر اساس عمق Z مرتب می‌شود.</p></div>';drawer.append(layerTools);
const oldRenderLayers=renderLayers;
function refreshLayerRelations(){if(!$('layerZ'))return;$('layerZ').value=sel?.z||0;$('layerParent').innerHTML='<option value="">بدون والد</option>'+items.filter(o=>o!==sel).map(o=>'<option value="'+esc(o.id)+'">'+esc(o.name||o.type)+'</option>').join('');$('layerParent').value=sel?.parentId||''}
renderLayers=function(){oldRenderLayers();refreshLayerRelations()};
$('layerZ').oninput=e=>{if(sel){sel.z=+e.target.value;render()}};
$('layerSpacing').onchange=e=>{let gap=+e.target.value;items.forEach((o,i)=>{if(o!==sel)o.z=(i-(items.length-1)/2)*gap});renderLayers();render()};
$('applyLayerRelation').onclick=()=>{if(!sel)return;snap();let id=$('layerParent').value;if(id===sel.id)return;let p=items.find(o=>o.id===id);if(p){let cur=p,seen=new Set([sel.id]);while(cur){if(seen.has(cur.id)){msg('اتصال حلقه‌ای مجاز نیست');return}seen.add(cur.id);cur=items.find(o=>o.id===cur.parentId)}}if(p){let ps=stateAt(p,frame);sel.x-=ps.x;sel.y-=ps.y;sel.z=(+sel.z||0)-(+p.z||0)}sel.parentId=id||null;renderLayers();render();msg('اتصال لایه ثبت شد')};
$('clearLayerRelation').onclick=()=>{if(sel){snap();sel.parentId=null;renderLayers();render();msg('اتصال لایه قطع شد')}};
const brushTools=document.createElement('details');brushTools.id='brushWorkbench';brushTools.innerHTML='<summary>قلم، فیدینگ، هایلایت و محوکن</summary><div class="drawer-content"><label>حالت قلم <select id="brushMode"><option value="normal">قلم معمولی</option><option value="soft">قلم نرم / فیدینگ</option><option value="highlighter">هایلایتر</option><option value="blur">محوکن</option></select></label><p class="small">فیدینگ و قلم نرم در این رابط یک گروه‌اند؛ هایلایتر نیمه‌شفاف و محوکن با پخش لبه نمایش داده می‌شوند.</p></div>';drawer.append(brushTools);
const palette=document.createElement('details');palette.id='paletteWorkbench';palette.innerHTML='<summary>پالت رنگ سه‌سطحی</summary><div class="drawer-content"><label>منبع پالت <select id="paletteMode"><option value="default">پالت پایه</option><option value="image">استخراج از تصویر</option><option value="custom">پالت شخصی</option></select></label><div class="nugs-palette" id="paletteSwatches"></div><label>بارگذاری تصویر برای استخراج رنگ <input id="paletteImage" type="file" accept="image/*"></label><label>افزودن رنگ جاری به پالت شخصی <button id="addCustomColor">افزودن رنگ</button></label><p class="small" id="paletteStatus">پالت پایه فعال است.</p></div>';drawer.append(palette);
const basePalette=['#ff435e','#42e7ee','#a4ff45','#ffffff','#000000','#ffb020','#7b61ff','#273b57','#f2d6b3','#e879f9','#22c55e','#64748b'];let customPalette=[];try{customPalette=JSON.parse(localStorage.getItem('NUGS_CUSTOM_PALETTE')||'[]').filter(x=>/^#[0-9a-f]{6}$/i.test(x))}catch(e){}let imagePalette=[];
function paintPalette(){if(!$('paletteMode'))return;let mode=$('paletteMode').value,colors=mode==='image'?imagePalette:mode==='custom'?customPalette:basePalette;let host=$('paletteSwatches');host.innerHTML='';colors.forEach(col=>{let b=document.createElement('button');b.className='nugs-swatch';b.style.background=col;b.title=col;b.onclick=()=>{$('color').value=col;$('fill').value=col};host.append(b)})}
$('paletteMode').onchange=paintPalette;$('addCustomColor').onclick=()=>{let col=$('color').value;if(!customPalette.includes(col))customPalette.push(col);try{localStorage.setItem('NUGS_CUSTOM_PALETTE',JSON.stringify(customPalette))}catch(e){}$('paletteMode').value='custom';paintPalette()};
$('paletteImage').onchange=async e=>{let f=e.target.files?.[0];if(!f)return;let url=URL.createObjectURL(f),im=new Image();im.onload=()=>{let cv=document.createElement('canvas'),cx=cv.getContext('2d');cv.width=64;cv.height=64;cx.drawImage(im,0,0,64,64);let data=cx.getImageData(0,0,64,64).data,map=new Map();for(let i=0;i<data.length;i+=16){if(data[i+3]<100)continue;let r=Math.round(data[i]/32)*32,g=Math.round(data[i+1]/32)*32,b=Math.round(data[i+2]/32)*32,k='#'+[r,g,b].map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');map.set(k,(map.get(k)||0)+1)}imagePalette=[...map.entries()].sort((a,b)=>b[1]-a[1]).slice(0,16).map(x=>x[0]);$('paletteMode').value='image';paintPalette();$('paletteStatus').textContent=imagePalette.length+' رنگ از تصویر استخراج شد';URL.revokeObjectURL(url)};im.onerror=()=>{$('paletteStatus').textContent='خواندن تصویر ناموفق بود';URL.revokeObjectURL(url)};im.src=url};
const language=document.createElement('details');language.id='languageWorkbench';language.innerHTML='<summary>زبان میزکار</summary><div class="drawer-content"><label>زبان رابط <select id="uiLanguage"><option value="fa">فارسی</option><option value="en">English</option><option value="nl">Nederlands</option></select></label><p class="small">زبان در این نسخه برای نوار ابزار، عنوان بخش‌ها و فرمان‌های اصلی یکپارچه است؛ متن نام‌گذاری‌شدهٔ کاربر و محتوای فایل‌ها تغییر نمی‌کند.</p></div>';drawer.append(language);
const translations={fa:{'ابزارهای طراحی':'ابزارهای طراحی','قلم و ظاهر':'قلم و ظاهر','لایه‌ها':'لایه‌ها','ویژگی‌های انتخاب‌شده':'ویژگی‌های انتخاب‌شده','مسیر حرکت':'مسیر حرکت','ابزارهای 3D و ریگ':'ابزارهای سه‌بعدی و ریگ','ساخت، بسته‌بندی و خروجی':'ساخت، بسته‌بندی و خروجی','بازبینی و استخراج کد':'بازبینی و استخراج کد','☷ ابزارها':'☷ ابزارها'},en:{'ابزارهای طراحی':'Design tools','قلم و ظاهر':'Brush & appearance','لایه‌ها':'Layers','ویژگی‌های انتخاب‌شده':'Selected properties','مسیر حرکت':'Motion path','ابزارهای 3D و ریگ':'3D & rigging','ساخت، بسته‌بندی و خروجی':'Build, package & export','بازبینی و استخراج کد':'Code review & export','☷ ابزارها':'☷ Tools'},nl:{'ابزارهای طراحی':'Ontwerpgereedschap','قلم و ظاهر':'Penseel en uiterlijk','لایه‌ها':'Lagen','ویژگی‌های انتخاب‌شده':'Geselecteerde eigenschappen','مسیر حرکت':'Bewegingspad','ابزارهای 3D و ریگ':'3D en rigging','ساخت، بسته‌بندی و خروجی':'Bouwen, verpakken en exporteren','بازبینی و استخراج کد':'Code bekijken en exporteren','☷ ابزارها':'☷ Gereedschap'}};
function setLanguage(lang){document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';let dict=translations[lang];drawer.querySelectorAll('summary').forEach(el=>{let key=el.dataset.fa||el.textContent.trim();if(!el.dataset.fa)el.dataset.fa=key;if(dict[key])el.textContent=dict[key]});drawerToggle.textContent=dict['☷ ابزارها'];}
$('uiLanguage').onchange=e=>setLanguage(e.target.value);

/* Hierarchical tool organization: domain > work group > original control section. */
const studioGroups=[
 {title:'طراحی و ترسیم',match:['ابزارهای طراحی','قلم و ظاهر','کتابخانهٔ نمونه‌ها','قلم، فیدینگ','پالت رنگ سه‌سطحی']},
 {title:'صحنه، لایه‌ها و ویرایش',match:['لایه‌ها','ویژگی‌های انتخاب‌شده','مسیر حرکت','ابزارهای 3D و ریگ','عمق، فاصله و اتصال لایه‌ها']},
 {title:'انیمیشن و حرکت',match:['حرکت، ریگ و موشن‌کپچر']},
 {title:'فضای سه‌بعدی و هندسه',match:['مدل‌سازی، مجسمه‌سازی و مواد','هندسه، توپولوژی و مقیاس‌های جهان','دوربین و محورهای سه‌بعدی']},
 {title:'پروژه، کتابخانه و خروجی',match:['ساخت، بسته‌بندی و خروجی','بازبینی و استخراج کد']},
 {title:'راهنما و دقت',match:['بلوپرینت، راهنما و کنترل دقت']},
 {title:'تنظیمات میزکار',match:['زبان میزکار','صدا از رنگ، حجم و حرکت']}
];
const originalSections=[...drawer.querySelectorAll(':scope > details')];
const sectionLabel=el=>el.querySelector(':scope > summary')?.textContent.trim()||'';
const groupNodes=[];
studioGroups.forEach(def=>{
 const group=document.createElement('details');group.className='drawer-domain';
 const summary=document.createElement('summary');summary.textContent=def.title;
 const content=document.createElement('div');content.className='drawer-content drawer-domain-content';
 group.append(summary,content);drawer.append(group);groupNodes.push(group);
 def.match.forEach(label=>{const section=originalSections.find(x=>sectionLabel(x).includes(label));if(section){content.append(section);section.open=false}});
});
originalSections.filter(x=>!x.parentElement?.classList.contains('drawer-domain-content')).forEach(section=>{
 const fallback=groupNodes[groupNodes.length-1].querySelector(':scope > .drawer-content');fallback.append(section);
});
/* Move duplicate global commands into the project drawer; keep IDs and handlers intact. */
const projectGroup=groupNodes.find(x=>x.querySelector(':scope > summary')?.textContent.includes('پروژه'));
const projectContent=projectGroup?.querySelector(':scope > .drawer-content');
if(projectContent){
 const actions=document.createElement('details');actions.className='drawer-subgroup';
 actions.innerHTML='<summary>فرمان‌های سریع پروژه</summary><div class="drawer-content"></div>';
 const actionHost=actions.querySelector('.drawer-content');
 ['new','undo','redo','play','stop','save','load','svg','htmlout','help'].forEach(id=>{const el=$(id);if(el)actionHost.append(el)});
 projectContent.append(actions);
 const commandBar=$('studioCommandBar');
 const exportSection=[...projectContent.querySelectorAll(':scope > details')].find(x=>sectionLabel(x).includes('ساخت، بسته‌بندی و خروجی'));
 if(commandBar&&exportSection)exportSection.querySelector('.drawer-content').append(commandBar);
 const library=document.createElement('details');library.className='drawer-subgroup';library.id='projectLibrary';
 library.innerHTML='<summary>کتابخانهٔ پروژه‌ها و ادامهٔ کار</summary><div class="drawer-content"><label>نام نسخه <input id="projectLibraryName" type="text" maxlength="80" placeholder="نام پروژه یا نسخه"></label><button id="saveToLibrary">ذخیرهٔ پروژهٔ جاری در کتابخانه</button><div id="projectLibraryList" class="project-library-list" aria-live="polite"></div><p class="small">کتابخانه در همین مرورگر و دستگاه ذخیره می‌شود. در این نسخه فقط پروژه‌های NUGS/JSON پشتیبانی می‌شوند؛ فایل مدل‌های سه‌بعدی هنوز واردکنندهٔ مستقل ندارد.</p></div>';
 const libraryContent=library.querySelector('.drawer-content');
 const dropTarget=$('projectDrop');if(dropTarget)libraryContent.insertBefore(dropTarget,library.querySelector('#projectLibraryList'));
 if(commandBar){
  const projectCommands=[...commandBar.querySelectorAll('.command-group')].find(x=>x.querySelector('.command-label')?.textContent.trim()==='پروژه');
  if(projectCommands)libraryContent.append(projectCommands);
  const autosaveStatus=$('autosaveStatus');if(autosaveStatus)libraryContent.append(autosaveStatus);
  const importInput=$('projectImportFile');if(importInput)libraryContent.append(importInput);
  commandBar.querySelector('.grow')?.remove();
 }
 projectContent.append(library);
}
/* Keep object-editing actions with scene management rather than consuming canvas space. */
const sceneGroup=groupNodes.find(x=>x.querySelector(':scope > summary')?.textContent.includes('صحنه'));
if(sceneGroup){
 const sceneContent=sceneGroup.querySelector(':scope > .drawer-content');
 const editPanel=document.querySelector('.stage > .panel:not(.toolbar):not(.timeline)');
 if(editPanel){const editDetails=document.createElement('details');editDetails.className='drawer-subgroup';editDetails.innerHTML='<summary>ویرایش شیء و کلیدفریم</summary><div class="drawer-content"></div>';editDetails.querySelector('.drawer-content').append(editPanel);sceneContent.prepend(editDetails)}
}
/* Move frame controls into the animation domain and grid controls into guides. */
const animationGroup=groupNodes.find(x=>x.querySelector(':scope > summary')?.textContent.includes('انیمیشن'));
const animationContent=animationGroup?.querySelector(':scope > .drawer-domain-content');
if(animationContent){
 const frameSettings=document.createElement('details');frameSettings.className='drawer-subgroup';
 frameSettings.innerHTML='<summary>فریم، نرخ و پوست پیازی</summary><div class="drawer-content"></div>';
 ['frame','fps','duration','onion'].forEach(id=>{const el=$(id),label=el?.closest('label');if(label)frameSettings.querySelector('.drawer-content').append(label)});
 animationContent.append(frameSettings);
}
const guideGroupForControls=groupNodes.find(x=>x.querySelector(':scope > summary')?.textContent.includes('راهنما'));
const guideSection=guideGroupForControls?.querySelector(':scope > .drawer-domain-content > details');
const gridLabel=$('grid')?.closest('label');
if(guideSection&&gridLabel)guideSection.querySelector('.drawer-content').prepend(gridLabel);

/* Independent, floating tool inspector: moving controls keeps one source of truth and stable IDs. */
const toolSettingsPanel=document.createElement('aside');toolSettingsPanel.id='nugsToolSettings';toolSettingsPanel.hidden=true;toolSettingsPanel.setAttribute('role','region');toolSettingsPanel.setAttribute('aria-label','تنظیمات ابزار فعال');
toolSettingsPanel.innerHTML='<div class="tool-settings-header"><strong id="nugsToolSettingsTitle">تنظیمات ابزار</strong><label><input id="nugsToolSettingsPinned" type="checkbox"> سنجاق</label><button id="nugsToolSettingsClose" type="button" aria-label="بستن تنظیمات">×</button></div><div id="nugsToolSettingsContent"></div>';
document.body.append(toolSettingsPanel);
const toolSettingsContent=$('nugsToolSettingsContent');
const settingsSources={
 appearance:originalSections.find(x=>sectionLabel(x).includes('قلم و ظاهر'))?.querySelector(':scope > .drawer-content'),
 brush:originalSections.find(x=>sectionLabel(x).includes('قلم، فیدینگ'))?.querySelector(':scope > .drawer-content'),
 properties:originalSections.find(x=>sectionLabel(x).includes('ویژگی‌های انتخاب‌شده'))?.querySelector(':scope > .drawer-content')
};
const settingsNodes={appearance:[...(settingsSources.appearance?.childNodes||[])],brush:[...(settingsSources.brush?.childNodes||[])],properties:[...(settingsSources.properties?.childNodes||[])]};
let settingsPinned=false;
function restoreToolSettingsNodes(){
 Object.keys(settingsNodes).forEach(key=>{const host=settingsSources[key];if(host){host.querySelector(':scope > .tool-settings-in-panel-note')?.remove();host.append(...settingsNodes[key])}});
}
function moveToolSettingsNodes(key){
 const host=settingsSources[key];settingsNodes[key].forEach(node=>toolSettingsContent.append(node));
 if(host){const note=document.createElement('p');note.className='small tool-settings-in-panel-note';note.textContent='تنظیمات این بخش در پنل شناور «تنظیمات ابزار» باز است.';host.append(note)}
}
function refreshToolSettings(){
 restoreToolSettingsNodes();toolSettingsContent.replaceChildren();
 const drawingTools=['brush','eraser','line','rect','ellipse','circle','polygon','text','bone','cube'];
 const isDrawing=drawingTools.includes(tool);
 const isBrush=tool==='brush'||tool==='eraser';
 const isSelected=tool==='select'&&!!sel;
 const labels={select:'انتخاب و ویژگی‌های شیء',brush:'قلم‌مو',eraser:'پاک‌کن',line:'خط',rect:'مستطیل',ellipse:'بیضی',circle:'دایره',polygon:'چندضلعی',text:'متن',bone:'استخوان‌بندی',cube:'حجم سه‌بعدی',camera:'دوربین'};
 $('nugsToolSettingsTitle').textContent='تنظیمات — '+(labels[tool]||tool);
 if(isDrawing){
  moveToolSettingsNodes('appearance');
  if(isBrush)moveToolSettingsNodes('brush');
 }else if(isSelected){
  moveToolSettingsNodes('properties');
 }else if(settingsPinned){
  const note=document.createElement('p');note.className='small';note.textContent=tool==='select'?'برای ویرایش، ابتدا یک شیء را روی بوم انتخاب کن.':'برای این ابزار هنوز تنظیمات اختصاصی جداگانه‌ای ثبت نشده است.';toolSettingsContent.append(note);
 }else{
  toolSettingsPanel.hidden=true;return;
 }
 toolSettingsPanel.hidden=false;
}
$('nugsToolSettingsPinned').onchange=e=>{settingsPinned=e.target.checked;refreshToolSettings()};
$('nugsToolSettingsClose').onclick=()=>{settingsPinned=false;$('nugsToolSettingsPinned').checked=false;restoreToolSettingsNodes();toolSettingsContent.replaceChildren();toolSettingsPanel.hidden=true};

/* Search filters categories and subcategories without destroying or recreating controls. */
$('toolSearch').addEventListener('input',e=>{
 const q=e.target.value.trim().toLocaleLowerCase();
 groupNodes.forEach(group=>{
  let visible=false;
  group.querySelectorAll(':scope > .drawer-domain-content > details').forEach(section=>{
   const hay=(sectionLabel(section)+' '+(section.querySelector('.drawer-content')?.textContent||'')).toLocaleLowerCase();
   const match=!q||hay.includes(q);section.hidden=!match;visible=visible||match;
   if(q&&match){group.open=true;section.open=true}
  });
  group.hidden=!visible;
 });
});
/* Timeline is a user-pinned monitor, not permanent canvas furniture. */
let timelineVisible=false;
try{timelineVisible=localStorage.getItem('NUGS_TIMELINE_VISIBLE')==='1'}catch(e){}
const timelinePanel=document.querySelector('.stage .timeline');
const stageToolbar=document.querySelector('.stage > .toolbar');
const timelineToggleLabel=document.createElement('label');timelineToggleLabel.className='monitor-toggle';
timelineToggleLabel.innerHTML='<input id="timelineMonitorToggle" type="checkbox"> نمایش تایم‌لاین';
stageToolbar?.append(timelineToggleLabel);
const timelineClose=document.createElement('button');timelineClose.type='button';timelineClose.id='timelineMonitorClose';timelineClose.textContent='×';timelineClose.title='بستن پنل تایم‌لاین';
timelinePanel?.querySelector('.toolbar')?.append(timelineClose);
function setTimelineVisible(show){
 timelineVisible=!!show;timelinePanel?.classList.toggle('is-collapsed',!timelineVisible);
 const input=$('timelineMonitorToggle');if(input)input.checked=timelineVisible;
 try{localStorage.setItem('NUGS_TIMELINE_VISIBLE',timelineVisible?'1':'0')}catch(e){}
 if(timelineVisible)timeline();
}
$('timelineMonitorToggle').onchange=e=>setTimelineVisible(e.target.checked);
timelineClose.onclick=()=>setTimelineVisible(false);
timelinePanel?.classList.toggle('is-collapsed',!timelineVisible);$('timelineMonitorToggle').checked=timelineVisible;
/* Guide overlays are editor-only: they never become part of exported artwork. */
const guideSvgNS='http://www.w3.org/2000/svg';
const guideOverlay=document.createElementNS(guideSvgNS,'svg');guideOverlay.id='nugsGuideOverlay';
guideOverlay.setAttribute('viewBox','0 0 1000 560');guideOverlay.setAttribute('preserveAspectRatio','none');
guideOverlay.setAttribute('aria-hidden','true');document.querySelector('.viewport')?.append(guideOverlay);
function updateGuideOverlay(){
 if(!guideOverlay)return;
 const center=$('guideCenter')?.checked,xyz=$('guideXYZ')?.checked;
 const transform='translate('+(500+camera.x)+' '+(280+camera.y)+') rotate('+(camera.rot*180/Math.PI)+') scale('+camera.zoom+') translate(-500 -280)';
 guideOverlay.innerHTML=(center?'<g transform="'+transform+'" fill="none" stroke="#42e7ee" stroke-width="1.25" stroke-dasharray="7 6" opacity=".8"><path d="M500 0V560 M0 280H1000"/></g>':'')+
 (xyz?'<g transform="translate(30 520)" fill="none" stroke-linecap="round" stroke-width="2.5"><path d="M0 0H30" stroke="#ff596e"/><path d="M0 0V-30" stroke="#a4ff45"/><path d="M0 0L-18 17" stroke="#42e7ee" stroke-dasharray="3 3"/><g fill="#f4f7ff" stroke="none" font-size="12"><text x="34" y="4">X</text><text x="-4" y="-35">Y</text><text x="-28" y="28">Z</text></g></g>':'');
}
$('guideCenter')?.addEventListener('change',updateGuideOverlay);
$('guideXYZ')?.addEventListener('change',updateGuideOverlay);


let items=[],sel=null,tool='select',frame=0,duration=180,fps=30,playing=false,pathMode=false,draw=null,poly=[],history=[],future=[],raf=0,last=0;
const clone=x=>JSON.parse(JSON.stringify(x)),uid=()=>Math.random().toString(36).slice(2,10),msg=s=>$('status').textContent=s;
function obj(type,x,y,w=60,h=60){return{id:uid(),name:type+' '+(items.length+1),type,x,y,w,h,rot:0,opacity:1,color:$('color').value,fill:$('usefill').checked?$('fill').value:'none',stroke:+$('size').value,visible:true,locked:false,points:[],keys:[],path:[],repeat:'loop',start:0,end:90,mask:1,z:0,parentId:null,brushMode:$('brushMode')?.value||'normal'}}
function snap(){history.push(clone(items));if(history.length>60)history.shift();future=[]}
function choose(o){sel=o;renderLayers();props();refreshToolSettings()}
function renderLayers(){$('layers').innerHTML='';[...items].reverse().forEach(o=>{let b=document.createElement('div');b.className='layer'+(o===sel?' sel':'');let name=document.createElement('span');name.textContent=o.name||o.type;let vis=document.createElement('button');vis.dataset.a='v';vis.textContent=o.visible?'◉':'○';vis.title='نمایش/پنهان';let lock=document.createElement('button');lock.dataset.a='l';lock.textContent=o.locked?'🔒':'🔓';lock.title='قفل/بازکردن';b.append(name,vis,lock);b.onclick=e=>{if(e.target.dataset.a==='v')o.visible=!o.visible;else if(e.target.dataset.a==='l')o.locked=!o.locked;else choose(o);renderLayers();render()};$('layers').append(b)})}
function props(){if(!sel)return;let st=stateAt(sel,frame);for(let [id,v] of [['x',st.x],['y',st.y],['w',st.w],['h',st.h],['rot',st.rot],['op',st.opacity]])$(id).value=v}
function stateAt(o,f){let k=o.keys.slice().sort((a,b)=>a.f-b.f),s={x:o.x,y:o.y,w:o.w,h:o.h,rot:o.rot,opacity:o.opacity};if(k.length){let a=k[0],b=k[k.length-1];if(f<=a.f)s={...a};else if(f>=b.f)s={...b};else for(let i=0;i<k.length-1;i++)if(f>=k[i].f&&f<=k[i+1].f){a=k[i];b=k[i+1];let t=(f-a.f)/(b.f-a.f),ease=a.ease||'linear';if(ease==='ease-in')t*=t;else if(ease==='ease-out')t=1-(1-t)*(1-t);else if(ease==='ease-in-out')t=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;else if(ease==='step')t=0;s=Object.fromEntries(['x','y','w','h','rot','opacity'].map(p=>[p,a[p]+(b[p]-a[p])*t]));break}}if(o.path&&o.path.length>1){let start=+o.start||0,end=Math.max(start+1,+o.end||90),t=(f-start)/(end-start);if(o.repeat==='loop')t=((t%1)+1)%1;else if(o.repeat==='pingpong'){t=((t%2)+2)%2;if(t>1)t=2-t}else t=Math.max(0,Math.min(1,t));let z=t*(o.path.length-1),i=Math.min(o.path.length-2,Math.floor(z)),u=z-i,a=o.path[i],b=o.path[i+1];s.x=a.x+(b.x-a.x)*u;s.y=a.y+(b.y-a.y)*u}return s}
function drawObject(o,ghost=false){if(!o.visible)return;let s=stateAt(o,frame);if(draw&&draw.move===o)s={...s,x:o.x,y:o.y};let wp=worldLayer(o,s),pr=projectWorld(wp.x,wp.y,wp.z);ctx.save();ctx.globalAlpha=s.opacity*o.mask*(ghost?.18:1);ctx.translate(pr.x,pr.y);ctx.scale(pr.scale,pr.scale);ctx.rotate(s.rot*Math.PI/180);if(o.brushMode==='soft'){ctx.shadowColor=o.color;ctx.shadowBlur=Math.max(2,o.stroke*1.7)}else if(o.brushMode==='highlighter'){ctx.globalAlpha*=.28;ctx.globalCompositeOperation='multiply'}else if(o.brushMode==='blur'){ctx.shadowColor=o.color;ctx.shadowBlur=Math.max(4,o.stroke*2.4);ctx.globalAlpha*=.72}ctx.strokeStyle=o.color;ctx.fillStyle=o.fill==='none'?'transparent':o.fill;ctx.lineWidth=o.stroke;ctx.lineCap='round';ctx.lineJoin='round';
if(o.type==='rect'||o.type==='cube'){if(o.type==='cube'){let w=s.w,h=s.h,d=Math.min(s.w,s.h)*.45;ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(0,-h/2);ctx.lineTo(w/2,0);ctx.lineTo(0,h/2);ctx.closePath();ctx.fillStyle='#42e7ee33';ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(-w/2,h);ctx.lineTo(0,h+d);ctx.lineTo(0,h/2);ctx.moveTo(0,h/2);ctx.lineTo(w/2,0);ctx.lineTo(w/2,h);ctx.lineTo(0,h+d);ctx.stroke()}else{ctx.beginPath();ctx.rect(-s.w/2,-s.h/2,s.w,s.h);ctx.fill();ctx.stroke()}}
else if(o.type==='ellipse'||o.type==='circle'){ctx.beginPath();ctx.ellipse(0,0,s.w/2,s.h/2,0,0,Math.PI*2);ctx.fill();ctx.stroke()}
else if(o.type==='line'){ctx.beginPath();let a=o.lineStart||{x:-s.w/2,y:-s.h/2},b=o.lineEnd||{x:s.w/2,y:s.h/2};ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
else if(o.type==='brush'||o.type==='eraser'||o.type==='polygon'){if(o.type==='eraser')ctx.globalCompositeOperation='destination-out';ctx.beginPath();(o.points||[]).forEach((p,i)=>i?ctx.lineTo(p.x-s.x,p.y-s.y):ctx.moveTo(p.x-s.x,p.y-s.y));if(o.type==='polygon')ctx.closePath();ctx.stroke();if(o.type==='polygon')ctx.fill()}
else if(o.type==='text'){ctx.font=Math.max(14,s.h)+'px Tahoma';ctx.fillStyle=o.color;ctx.fillText(o.text||'متن',-s.w/2,0)}
else if(o.type==='bone'){ctx.beginPath();ctx.moveTo(-s.w/2,-s.h/2);ctx.lineTo(s.w/2,s.h/2);ctx.stroke();ctx.fillStyle=o.color;ctx.beginPath();ctx.arc(-s.w/2,-s.h/2,7,0,7);ctx.arc(s.w/2,s.h/2,7,0,7);ctx.fill()}else if(o.type==='camera'){ctx.strokeRect(-s.w/2,-s.h/2,s.w,s.h);ctx.beginPath();ctx.moveTo(s.w/2-s.w*.12,-s.h*.25);ctx.lineTo(s.w/2+s.w*.25,-s.h*.45);ctx.lineTo(s.w/2+s.w*.25,s.h*.45);ctx.lineTo(s.w/2-s.w*.12,s.h*.25);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(0,0,Math.min(s.w,s.h)*.22,0,Math.PI*2);ctx.stroke()}
else if(o.type.startsWith('spatial-')){const g=o.spatial||{},sx=Math.max(12,s.w*.42),sy=Math.max(12,s.h*.42),project=v=>({x:(v[0]-(v[2]||0)*.48)*sx,y:(v[1]+(v[2]||0)*.3)*sy});ctx.lineWidth=Math.max(1,o.stroke);ctx.strokeStyle=o.color;ctx.fillStyle=o.color+'22';if(g.schema==='NUGeometryPrimitive/1'){const a=g.origin,d=g.direction,scale=p=>({x:(p[0]-(p[2]||0)*.48)*sx,y:(p[1]+(p[2]||0)*.3)*sy}),p1=scale(g.kind==='line'?a.map((v,i)=>v-d[i]*2.5):a),p2=scale(a.map((v,i)=>v+d[i]*(g.kind==='segment'?g.length:2.5)));ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.stroke();if(g.kind!=='line'){ctx.beginPath();ctx.arc(p1.x,p1.y,3.5,0,Math.PI*2);ctx.fill()}}else if(g.kind==='point'){ctx.beginPath();ctx.arc(0,0,Math.max(4,o.stroke),0,Math.PI*2);ctx.fill();ctx.stroke()}else if(g.kind==='line'){ctx.beginPath();ctx.moveTo(-sx,0);ctx.lineTo(sx,0);ctx.stroke()}else if(g.kind==='atom'){ctx.strokeStyle=o.color;g.atomic.shells.forEach((sh,i)=>{ctx.beginPath();ctx.ellipse(0,0,sx*sh.radius,sy*sh.radius*.72,i*.65,0,Math.PI*2);ctx.stroke();for(let n=0;n<sh.electrons;n++){let a=sh.phase+n*Math.PI*2/sh.electrons;ctx.beginPath();ctx.arc(Math.cos(a)*sx*sh.radius,Math.sin(a)*sy*sh.radius*.72,4,0,Math.PI*2);ctx.fill()}});ctx.beginPath();ctx.arc(0,0,Math.max(8,sx*.13),0,Math.PI*2);ctx.fill();ctx.stroke()}else if(g.kind==='atmosphere'){ctx.strokeStyle=o.color;ctx.beginPath();ctx.arc(0,0,sx*g.atmosphere.bodyRadius,0,Math.PI*2);ctx.fill();ctx.stroke();g.atmosphere.layers.forEach((l,i)=>{ctx.globalAlpha*=.82;ctx.beginPath();ctx.arc(0,0,sx*l.radius,0,Math.PI*2);ctx.stroke()})}else if(g.kind==='universe'){ctx.strokeStyle=o.color;ctx.fillStyle=o.color;for(let i=0;i<g.universe.starCount;i++){let a=i*2.399963,r=(i%37)/37;ctx.globalAlpha=.35+(i%5)*.12;ctx.fillRect(Math.cos(a)*sx*r,Math.sin(a)*sy*r,1.5,1.5)}ctx.globalAlpha=1;for(let arm=0;arm<3;arm++){ctx.beginPath();for(let i=0;i<70;i++){let t=i/69*5.2,a=t+arm*Math.PI*2/3,r=t/5.2;let x=Math.cos(a)*sx*r,y=Math.sin(a)*sy*r*.72;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke()}ctx.beginPath();ctx.ellipse(0,0,sx*.95,sy*.68,0,0,Math.PI*2);ctx.stroke()}else{const verts=(g.vertices||[]).map(project);(g.faces||[]).forEach(f=>{ctx.beginPath();f.forEach((ix,i)=>{let p=verts[ix];if(!p)return;if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y)});ctx.closePath();ctx.fill();ctx.stroke()});(g.edges||[]).forEach(e=>{let a=verts[e[0]],b=verts[e[1]];if(!a||!b)return;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()});if(g.kind==='topology')verts.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,3.5,0,Math.PI*2);ctx.fillStyle=o.color;ctx.fill()})}}ctx.restore();if(o===sel&&!ghost){ctx.save();ctx.strokeStyle='#ffffff88';ctx.setLineDash([5,4]);ctx.strokeRect(s.x-s.w/2,s.y-s.h/2,s.w,s.h);ctx.restore()}}
function drawRelations(){ctx.save();ctx.setLineDash([5,5]);ctx.lineWidth=1.5;items.forEach(o=>{let p=items.find(v=>v.id===o.parentId);if(!p||!o.visible||!p.visible)return;let a=worldLayer(p,stateAt(p,frame)),b=worldLayer(o,stateAt(o,frame)),pa=projectWorld(a.x,a.y,a.z),pb=projectWorld(b.x,b.y,b.z);ctx.strokeStyle='#a4ff45aa';ctx.beginPath();ctx.moveTo(pa.x,pa.y);ctx.lineTo(pb.x,pb.y);ctx.stroke()});ctx.restore()}
function render(){const mainCtx=ctx;ctx=workCanvas.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.save();applyCamera();drawRelations();if($('onion').checked&&sel){let old=frame;frame=Math.max(0,old-1);drawObject(sel,true);frame=old;frame=Math.min(duration,old+1);drawObject(sel,true);frame=old}items.slice().sort((a,b)=>(+a.z||0)-(+b.z||0)).forEach(o=>drawObject(o));if(draw){ctx.strokeStyle=$('color').value;ctx.lineWidth=+$('size').value;if(draw.type==='brush'||draw.type==='eraser'){if(draw.type==='eraser')ctx.globalCompositeOperation='destination-out';ctx.beginPath();draw.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke()}else if(draw.type==='line'){ctx.beginPath();ctx.moveTo(draw.start.x,draw.start.y);ctx.lineTo(draw.last.x,draw.last.y);ctx.stroke()}else if(draw.type==='circle'||draw.type==='ellipse'){let w=Math.abs(draw.last.x-draw.start.x),hh=Math.abs(draw.last.y-draw.start.y);if(draw.type==='circle')w=hh=Math.max(w,hh);ctx.beginPath();ctx.ellipse((draw.start.x+draw.last.x)/2,(draw.start.y+draw.last.y)/2,w/2,hh/2,0,0,Math.PI*2);ctx.stroke()}else ctx.strokeRect(draw.x,draw.y,draw.w,draw.h)}ctx.restore();ctx=mainCtx;ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='#080e19';ctx.fillRect(0,0,c.width,c.height);ctx.save();applyCamera();if($('grid').checked){ctx.strokeStyle='#26364b';ctx.lineWidth=1;for(let x=0;x<c.width;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,c.height);ctx.stroke()}for(let y=0;y<c.height;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(c.width,y);ctx.stroke()}}ctx.restore();ctx.drawImage(workCanvas,0,0);if(timelineVisible)timeline();updateGuideOverlay();autosaveLocal()}function timeline(){$('frame').value=frame;$('tracks').innerHTML='';items.forEach(o=>{let row=document.createElement('div');row.className='track';let name=document.createElement('span');name.textContent=o.name;let cells=document.createElement('div');cells.className='cells';o.keys.forEach(k=>{let d=document.createElement('i');d.className='key';d.style.left=(k.f/Math.max(1,duration)*100)+'%';d.title='فریم '+k.f;d.onclick=e=>{e.stopPropagation();setFrame(k.f)};cells.append(d)});cells.onclick=e=>{let r=cells.getBoundingClientRect();setFrame(Math.round((e.clientX-r.left)/r.width*duration))};let ph=document.createElement('i');ph.className='playhead';ph.style.left=(frame/Math.max(1,duration)*100)+'%';cells.append(ph);row.append(name,cells);$('tracks').append(row)})}
function setFrame(n){frame=Math.max(0,Math.min(duration,+n||0));props();render()}
function point(e){return camPoint(e)}
function hit(p){return [...items].sort((a,b)=>(+b.z||0)-(+a.z||0)).find(o=>{if(!o.visible||o.locked)return false;let s=stateAt(o,frame),w=worldLayer(o,s),q=projectWorld(w.x,w.y,w.z);return Math.abs(p.x-q.x)<Math.max(20,o.w*q.scale/2)&&Math.abs(p.y-q.y)<Math.max(20,o.h*q.scale/2)})}
$('tools').onclick=e=>{let b=e.target.closest('[data-tool]');if(!b)return;tool=b.dataset.tool;document.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('active',x===b));refreshToolSettings();setDrawerOpen(false);msg('ابزار: '+tool)};
c.onpointerdown=e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});c.setPointerCapture(e.pointerId);if(pointers.size===2){draw=null;let a=[...pointers.values()];gesture={mid:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2},dist:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),angle:Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x),camera:{...camera}};return}if(navMode==='camera'){gesture={single:{x:e.clientX,y:e.clientY},camera:{...camera}};return}let p=point(e);if(tool==='select'){let o=hit(p);if(o){p=unprojectWorld(p.x,p.y,o.z||0);choose(o);if(!o.locked){let st=stateAt(o,frame);snap();o.x=st.x;o.y=st.y;o.w=st.w;o.h=st.h;o.rot=st.rot;o.opacity=st.opacity;draw={move:o,dx:p.x-o.x,dy:p.y-o.y}}}else choose(null)}else if(tool==='polygon'){poly.push(p);if(e.detail>=2){snap();let o=obj('polygon',p.x,p.y,60,60);o.points=poly;items.push(o);poly=[];choose(o)}}else if(tool==='text'){let t=prompt('متن را بنویس');if(t){snap();let o=obj('text',p.x,p.y,180,40);o.text=t;items.push(o);choose(o)}}else{snap();draw={start:p,last:p,type:tool,points:[p]}}render()};
c.onpointermove=e=>{if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(gesture&&pointers.size>=2){let a=[...pointers.values()],mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2},dist=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),ang=Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x),g=gesture;camera.zoom=Math.max(.15,Math.min(8,g.camera.zoom*dist/Math.max(1,g.dist)));camera.rot=g.camera.rot+ang-g.angle;let cr=c.getBoundingClientRect(),sx=c.width/cr.width,sy=c.height/cr.height;camera.x=g.camera.x+(mid.x-g.mid.x)*sx;camera.y=g.camera.y+(mid.y-g.mid.y)*sy;render();return}if(gesture&&gesture.single){let cr=c.getBoundingClientRect();camera.x=gesture.camera.x+(e.clientX-gesture.single.x)*c.width/cr.width;camera.y=gesture.camera.y+(e.clientY-gesture.single.y)*c.height/cr.height;render();return}if(!draw)return;let p=point(e);if(draw.move){draw.move.x=p.x-draw.dx;draw.move.y=p.y-draw.dy}else if(draw.type==='brush'||draw.type==='eraser')draw.points.push(p);else{draw.last=p;draw.x=Math.min(draw.start.x,p.x);draw.y=Math.min(draw.start.y,p.y);draw.w=Math.abs(p.x-draw.start.x);draw.h=Math.abs(p.y-draw.start.y)}render()};
c.onpointerup=e=>{pointers.delete(e.pointerId);if(gesture){if(pointers.size<2)gesture=null;return}if(!draw)return;if(draw.move){let moved=draw.move;if(moved.keys?.length){let st={f:frame,x:moved.x,y:moved.y,w:moved.w,h:moved.h,rot:moved.rot,opacity:moved.opacity,ease:$('easing').value};moved.keys=moved.keys.filter(k=>k.f!==frame);moved.keys.push(st);moved.keys.sort((a,b)=>a.f-b.f)}draw=null;props();render();return}let d=draw;draw=null;let end=d.last||d.start,bounds;if(d.type==='brush'||d.type==='eraser'){let xs=d.points.map(p=>p.x),ys=d.points.map(p=>p.y);bounds={x:(Math.min(...xs)+Math.max(...xs))/2,y:(Math.min(...ys)+Math.max(...ys))/2,w:Math.max(1,Math.max(...xs)-Math.min(...xs)),h:Math.max(1,Math.max(...ys)-Math.min(...ys))}}else bounds={x:(d.start.x+end.x)/2,y:(d.start.y+end.y)/2,w:Math.abs(end.x-d.start.x),h:Math.abs(end.y-d.start.y)};if(d.type==='circle'){let side=Math.max(bounds.w,bounds.h);bounds.x=d.start.x+(end.x>=d.start.x?side:-side)/2;bounds.y=d.start.y+(end.y>=d.start.y?side:-side)/2;bounds.w=bounds.h=side}let o=obj(d.type,bounds.x,bounds.y,bounds.w,bounds.h);if(d.type==='line'){o.lineStart={x:d.start.x-bounds.x,y:d.start.y-bounds.y};o.lineEnd={x:end.x-bounds.x,y:end.y-bounds.y}}o.stroke=+$('size').value;o.opacity=+$('alpha').value;o.color=$('color').value;o.fill=$('usefill').checked?$('fill').value:'none';if(d.type==='brush'||d.type==='eraser'){o.points=d.points;if(d.type==='eraser')o.stroke=Math.max(12,o.stroke*2)}items.push(o);choose(o);render()};
$('apply').onclick=()=>{if(!sel)return;snap();for(let [id,p] of [['x','x'],['y','y'],['w','w'],['h','h'],['rot','rot'],['op','opacity']])sel[p]=+$(id).value;if(sel.keys?.length){let k={f:frame,x:sel.x,y:sel.y,w:sel.w,h:sel.h,rot:sel.rot,opacity:sel.opacity,ease:$('easing').value};sel.keys=sel.keys.filter(v=>v.f!==frame);sel.keys.push(k);sel.keys.sort((a,b)=>a.f-b.f)}props();render()};
$('addlayer').onclick=()=>{snap();let o=obj('rect',500,280);items.push(o);choose(o);render()};$('addbone').onclick=()=>{snap();let o=obj('bone',500,250,100,100);items.push(o);choose(o);render()};$('addcube').onclick=()=>{snap();let o=obj('cube',500,270,120,120);items.push(o);choose(o);render()};
$('duplayer').onclick=()=>{if(!sel)return;snap();let o=clone(sel);o.id=uid();o.name+=' copy';o.x+=25;o.y+=25;items.push(o);choose(o);render()};$('delete').onclick=()=>{if(!sel)return;snap();items=items.filter(o=>o!==sel);sel=null;renderLayers();refreshToolSettings();render()};$('lock').onclick=()=>{if(sel){sel.locked=!sel.locked;renderLayers()}};$('visible').onclick=()=>{if(sel){sel.visible=!sel.visible;renderLayers();render()}};$('front').onclick=()=>{if(sel){items.splice(items.indexOf(sel),1);items.push(sel);render()}};$('back').onclick=()=>{if(sel){items.splice(items.indexOf(sel),1);items.unshift(sel);render()}};
$('key').onclick=()=>{if(!sel)return msg('ابتدا لایه را انتخاب کن');snap();let cur=stateAt(sel,frame),s={f:frame,x:cur.x,y:cur.y,w:cur.w,h:cur.h,rot:cur.rot,opacity:cur.opacity,ease:$('easing')?.value||'linear'};sel.keys=sel.keys.filter(k=>k.f!==frame);sel.keys.push(s);render();msg('کلیدفریم ثبت شد')};$('delkey').onclick=()=>{if(!sel)return;snap();sel.keys=sel.keys.filter(k=>k.f!==frame);render()};$('grid').addEventListener('change',render);$('onion').addEventListener('change',render);
$('frame').onchange=e=>setFrame(e.target.value);$('duration').onchange=e=>{duration=+e.target.value||180;render()};$('prev').onclick=()=>setFrame(frame-1);$('next').onclick=()=>setFrame(frame+1);$('home').onclick=()=>setFrame(0);
function tick(t){if(!playing)return;if(t-last>1000/fps){last=t;frame++;if(frame>duration){if(items.some(o=>o.repeat==='loop'))frame=0;else{playing=false;return}}render()}raf=requestAnimationFrame(tick)}
$('play').onclick=()=>{if(playing)return;playing=true;last=0;raf=requestAnimationFrame(tick)};$('stop').onclick=()=>{playing=false;cancelAnimationFrame(raf)};
$('pathmode').onclick=()=>{pathMode=!pathMode;msg(pathMode?'برای لایهٔ انتخابی نقاط مسیر را روی بوم بزن':'ثبت مسیر پایان یافت')};c.addEventListener('click',e=>{if(!pathMode||!sel)return;let p=point(e);sel.path.push(p);render()});$('clearpath').onclick=()=>{if(sel){snap();sel.path=[];render()}};$('applypath').onclick=()=>{if(sel){snap();sel.repeat=$('repeat').value;sel.start=+$('start').value;sel.end=+$('end').value;msg('تنظیم مسیر ثبت شد')}};
$('mask').onclick=()=>{if(sel){snap();sel.mask=sel.mask===1?.35:1;render();msg('ماسک شفافیت ساده تغییر کرد')}};function addSpatial(kind){if(!window.NUSpatialCore)return msg('هستهٔ فضایی بارگذاری نشد');snap();let primitive=['line','ray','segment'].includes(kind),g=primitive?window.NUSpatialCore.createPrimitive(kind,[-.72,-.38,0],[.72,.38,0]):window.NUSpatialCore.create(kind),dims=kind==='universe'?420:kind==='atmosphere'?230:kind==='atom'?190:kind==='topology'?210:kind==='volume'?170:kind==='surface'?190:primitive?180:70,o=obj('spatial-'+kind,500,280,dims,dims);o.name=g.label;o.spatial=g;o.color=kind==='atom'?'#42e7ee':kind==='universe'?'#a4ff45':kind==='atmosphere'?'#42e7ee':$('color').value;o.stroke=kind==='point'?3:2;items.push(o);choose(o);renderLayers();render();let v=g.schema==='NUGeometryPrimitive/1'?window.NUSpatialCore.validatePrimitive(g):g.validation||window.NUSpatialCore.validate(g),hv=window.NUSpatialCore.validateHierarchy(g.hierarchy||[]);$('spatialInfo').textContent=g.label+' · XYZ · '+(primitive?'طول پایه '+g.length.toFixed(3)+' · '+(kind==='line'?'دامنهٔ نامتناهی':kind==='ray'?'از مبدأ تا بی‌نهایت':'دامنهٔ محدود'):g.scaleDomain||'generic')+(g.kind==='topology'?' · '+v.vertexCount+' رأس، '+v.edgeCount+' یال، '+v.faceCount+' وجه · '+(v.valid?'توپولوژی معتبر':'خطای توپولوژی'):g.hierarchy?.length?' · '+g.hierarchy.length+' گرهٔ سلسله‌مراتبی · '+(hv.valid?'ساختار معتبر':'خطای ساختار'):'');msg('موجودیت فضایی ساخته شد: '+g.label)}
spatial.addEventListener('click',e=>{let b=e.target.closest('[data-spatial]');if(b)addSpatial(b.dataset.spatial)});

function preset(k){snap();items=[];sel=null;if(k==='nugs'){duration=90;$('duration').value=90;let a=obj('line',775.0678,133.6217,17.6152,868.5939);a.name='A — مرز عمودی فیروزه‌ای (ثابت)';a.color='#42e7ee';a.stroke=16;let cc=obj('line',218.1572,194.5994,4.065,742.5733);cc.name='C — مرز عمودی سبز (ثابت)';cc.color='#a4ff45';cc.stroke=16;let b=obj('rect',499.3225,235.2512,69.1057,77.2385);b.name='B — مربع قرمز (مدار عمودی)';b.color='#ff435e';b.stroke=16;b.keys=[{f:0,x:499.3225,y:235.2512,w:69.1057,h:77.2385,rot:0,opacity:1},{f:12,x:499.3225,y:159.3678,w:69.1057,h:77.2385,rot:0,opacity:1},{f:25,x:502.0325,y:97.035,w:69.1057,h:77.2385,rot:0,opacity:1},{f:38,x:500.6775,y:55.0282,w:69.1057,h:77.2385,rot:0,opacity:1},{f:51,x:499.3225,y:118.716,w:69.1057,h:77.2385,rot:0,opacity:1},{f:64,x:500.6775,y:187.8241,w:69.1057,h:77.2385,rot:0,opacity:1},{f:77,x:499.3225,y:232.5411,w:69.1057,h:77.2385,rot:0,opacity:1},{f:90,x:499.3225,y:235.2512,w:69.1057,h:77.2385,rot:0,opacity:1}];let aa=obj('rect',500,235,66,75);aa.name='A — مربع فیروزه‌ای (حرکت و محوشدن)';aa.color='#42e7ee';aa.stroke=16;aa.keys=[{f:0,x:500,y:235,w:66,h:75,rot:0,opacity:1},{f:1,x:498.645,y:235,w:66,h:75,rot:0,opacity:1},{f:16,x:624.661,y:235,w:66,h:75,rot:0,opacity:1},{f:28,x:718.157,y:232.29,w:66,h:75,rot:0,opacity:1},{f:36,x:777,y:232.29,w:66,h:75,rot:0,opacity:1},{f:50,x:877,y:230.935,w:66,h:75,rot:0,opacity:.3},{f:64,x:972.9,y:228.225,w:66,h:75,rot:0,opacity:0},{f:89,x:972.9,y:228.225,w:66,h:75,rot:0,opacity:0},{f:90,x:500,y:235,w:66,h:75,rot:0,opacity:1}];items=[a,cc,b,aa];choose(aa)}else if(k==='bounce'){let o=obj('circle',500,400,70,70);o.keys=[{f:0,x:500,y:400,w:70,h:70,rot:0,opacity:1},{f:30,x:500,y:150,w:70,h:70,rot:0,opacity:1},{f:60,x:500,y:400,w:70,h:70,rot:0,opacity:1}];items=[o];choose(o)}else if(k==='walk'){let specs=[['سر',500,140,35,35],['تنه',500,235,20,110],['بازو چپ',460,220,75,12],['بازو راست',540,220,75,12],['پا چپ',480,340,80,12],['پا راست',520,340,80,12]];items=specs.map(s=>{let o=obj('bone',s[1],s[2],s[3],s[4]);o.name=s[0];o.color='#a4ff45';return o});choose(items[0])}else if(k==='cube'){let o=obj('cube',500,280,150,150);items=[o];choose(o)}else if(k==='title'){let o=obj('text',500,280,500,90);o.text='N.U.G.S';o.color='#42e7ee';o.keys=[{f:0,x:350,y:280,w:500,h:90,rot:-8,opacity:0},{f:30,x:500,y:280,w:500,h:90,rot:0,opacity:1}];items=[o];choose(o)}else if(k==='orbit'){let o=obj('circle',500,280,32,32);o.color='#ff435e';o.path=Array.from({length:33},(_,i)=>({x:500+170*Math.cos(i*Math.PI/16),y:280+100*Math.sin(i*Math.PI/16)}));items=[o];choose(o)}frame=0;renderLayers();render();msg('نمونه بارگذاری شد')}$('addpreset').onclick=()=>preset($('preset').value);
$('bvh').onchange=async e=>{let f=e.target.files[0];if(!f)return;let text=await f.text();let joints=(text.match(/JOINT\s+\S+/g)||[]).length+1,frames=+(text.match(/Frames:\s*(\d+)/)||[])[1]||0,rate=+(text.match(/Frame Time:\s*([\d.]+)/)||[])[1]||0;$('mocapinfo').textContent='فایل خوانده شد: '+joints+' مفصل، '+frames+' فریم، زمان هر فریم '+rate+'s. دادهٔ BVH خام در پروژه نگهداری می‌شود.';window._bvh={name:f.name,text};msg('BVH بارگذاری شد؛ دادهٔ خام آمادهٔ پردازش/تبدیل است')};
function projectData(){return{app:'NUGS Workbench',schema:'NUGSProject/2',version:2,width:c.width,height:c.height,fps,duration,frame,camera:{x:camera.x,y:camera.y,z:camera.z,zoom:camera.zoom,rot:camera.rot,rx:camera.rx,ry:camera.ry,rz:camera.rz},selectedId:sel?.id||null,items,bvh:window._bvh||null,exportedAt:new Date().toISOString()}}
function validateProject(data){
 if(!data||typeof data!=='object'||!Array.isArray(data.items))throw new Error('ساختار پروژه معتبر نیست');
 if(data.items.length>10000)throw new Error('تعداد لایه‌ها بیش از حد مجاز است');
 const valid=data.items.every(o=>o&&typeof o==='object'&&typeof o.type==='string'&&[o.x,o.y,o.w,o.h].every(Number.isFinite));
 if(!valid)throw new Error('اطلاعات یکی از لایه‌ها ناقص یا نامعتبر است');
 return data;
}
function applyProject(data){
 const d=validateProject(data);snap();items=d.items.map(o=>({...o,keys:Array.isArray(o.keys)?o.keys:[],points:Array.isArray(o.points)?o.points:[],path:Array.isArray(o.path)?o.path:[]}));
 fps=Math.max(1,Math.min(120,Number(d.fps)||30));duration=Math.max(1,Math.min(3600,Number(d.duration)||180));frame=Math.max(0,Math.min(duration,Number(d.frame)||0));
 if(d.camera&&typeof d.camera==='object'){
  const n=(key,fallback)=>Number.isFinite(Number(d.camera[key]))?Number(d.camera[key]):fallback;
  camera.x=n('x',camera.x);camera.y=n('y',camera.y);camera.z=n('z',camera.z);
  camera.zoom=Math.max(.15,Math.min(8,n('zoom',camera.zoom)));camera.rot=n('rot',camera.rot);
  camera.rx=n('rx',camera.rx);camera.ry=n('ry',camera.ry);camera.rz=n('rz',camera.rz);
 }
 $('fps').value=fps;$('duration').value=duration;$('frame').value=frame;window._bvh=d.bvh||null;sel=items.find(o=>o.id===d.selectedId)||items[0]||null;syncCameraUI();renderLayers();props();if(!toolSettingsPanel.hidden||settingsPinned)refreshToolSettings();render();msg('پروژه با موفقیت بارگذاری شد');
}
const STORAGE_KEY='NUGS_STUDIO_AUTOSAVE_V1';let autosaveTimer=0;
function autosaveLocal(){
 if(autosaveTimer)clearTimeout(autosaveTimer);
 autosaveTimer=setTimeout(()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(projectData()));$('autosaveStatus').textContent='ذخیرهٔ خودکار: '+new Date().toLocaleTimeString();}catch(err){$('autosaveStatus').textContent='ذخیرهٔ خودکار در دسترس نیست';}},350);
}
function restoreAutosave(silent=false){
 try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw){if(!silent)msg('نسخهٔ ذخیره‌شده‌ای پیدا نشد');return false}applyProject(JSON.parse(raw));if(!silent)msg('نسخهٔ ذخیره‌شده بازیابی شد');return true}
 catch(err){if(!silent)msg('بازیابی ناموفق: '+err.message);return false}
}
function openProjectFile(file){
 if(!file)return;const reader=new FileReader();
 reader.onload=()=>{try{applyProject(JSON.parse(String(reader.result)))}catch(err){msg('فایل پروژه معتبر نیست: '+err.message)}};
 reader.onerror=()=>msg('خواندن فایل ناموفق بود');reader.readAsText(file);
}
$('save').onclick=()=>download('nugs-workbench.nugs',JSON.stringify(projectData(),null,2),'application/json');
$('saveProjectFile').onclick=()=>$('save').click();
$('load').onclick=()=>$('file').click();
$('importProject').onclick=()=>$('projectImportFile').click();
$('file').onchange=e=>{openProjectFile(e.target.files?.[0]);e.target.value=''};
$('projectImportFile').onchange=e=>{openProjectFile(e.target.files?.[0]);e.target.value=''};
const projectDrop=$('projectDrop');
['dragenter','dragover'].forEach(type=>projectDrop.addEventListener(type,e=>{e.preventDefault();projectDrop.classList.add('dragover')}));
['dragleave','drop'].forEach(type=>projectDrop.addEventListener(type,e=>{e.preventDefault();projectDrop.classList.remove('dragover')}));
projectDrop.addEventListener('drop',e=>{const file=[...(e.dataTransfer?.files||[])].find(f=>/\.(nugs|json)$/i.test(f.name)||f.type==='application/json');if(file)openProjectFile(file);else msg('فقط فایل NUGS یا JSON قابل ورود است')});
const PROJECT_LIBRARY_KEY='NUGS_PROJECT_LIBRARY_V1';
function readProjectLibrary(){try{const value=JSON.parse(localStorage.getItem(PROJECT_LIBRARY_KEY)||'[]');return Array.isArray(value)?value.filter(x=>x&&x.data&&Array.isArray(x.data.items)):[]}catch(e){return[]}}
function renderProjectLibrary(){
 const host=$('projectLibraryList');if(!host)return;host.textContent='';
 const records=readProjectLibrary().sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
 if(!records.length){const empty=document.createElement('p');empty.className='small';empty.textContent='هنوز پروژه‌ای در کتابخانه ذخیره نشده است.';host.append(empty);return}
 records.forEach(record=>{
  const card=document.createElement('div');card.className='project-library-item';
  const info=document.createElement('div');info.className='project-library-info';
  const title=document.createElement('strong');title.textContent=record.name||'پروژهٔ بی‌نام';
  const date=document.createElement('span');date.textContent=record.updatedAt?new Date(record.updatedAt).toLocaleString():'';
  info.append(title,date);
  const open=document.createElement('button');open.type='button';open.textContent='ادامه';open.onclick=()=>{try{applyProject(record.data);msg('پروژه از کتابخانه باز شد')}catch(err){msg('بازکردن پروژه ناموفق بود: '+err.message)}};
  const remove=document.createElement('button');remove.type='button';remove.textContent='حذف';remove.onclick=()=>{const next=readProjectLibrary().filter(x=>x.id!==record.id);try{localStorage.setItem(PROJECT_LIBRARY_KEY,JSON.stringify(next));renderProjectLibrary()}catch(err){msg('حذف نسخه از کتابخانه ناموفق بود')}};
  card.append(info,open,remove);host.append(card);
 });
}
$('saveToLibrary').onclick=()=>{
 const name=$('projectLibraryName').value.trim()||'پروژهٔ بی‌نام';
 const record={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),name,updatedAt:new Date().toISOString(),data:projectData()};
 const next=[record,...readProjectLibrary().filter(x=>x.name!==name)].slice(0,8);
 try{localStorage.setItem(PROJECT_LIBRARY_KEY,JSON.stringify(next));renderProjectLibrary();msg('نسخه در کتابخانهٔ محلی ذخیره شد')}
 catch(err){msg('فضای ذخیره‌سازی کتابخانه کافی نیست؛ پروژه را به‌صورت فایل NUGS ذخیره کن')}
};
renderProjectLibrary();

$('restoreLocal').onclick=()=>restoreAutosave(false);
$('new').onclick=()=>{if(!confirm('پروژهٔ جاری پاک شود؟ ابتدا از آن خروجی بگیر.'))return;snap();items=[];sel=null;frame=0;duration=180;fps=30;$('frame').value=0;$('duration').value=180;$('fps').value=30;renderLayers();refreshToolSettings();render();msg('پروژهٔ تازه ساخته شد')};
$('undo').onclick=()=>{if(!history.length)return msg('مرحله‌ای برای بازگشت وجود ندارد');future.push(clone(items));items=history.pop();sel=items.find(o=>o.id===sel?.id)||items[0]||null;renderLayers();props();refreshToolSettings();render();msg('یک مرحله بازگردانده شد')};
$('redo').onclick=()=>{if(!future.length)return msg('مرحله‌ای برای تکرار وجود ندارد');history.push(clone(items));items=future.pop();sel=items.find(o=>o.id===sel?.id)||items[0]||null;renderLayers();props();refreshToolSettings();render();msg('مرحله دوباره اعمال شد')};
$('fps').onchange=e=>{fps=Math.max(1,Math.min(120,Number(e.target.value)||30));e.target.value=fps;render()};
$('duration').onchange=e=>{duration=Math.max(1,Math.min(3600,Number(e.target.value)||180));e.target.value=duration;frame=Math.min(frame,duration);$('frame').value=frame;render()};
$('help').onclick=()=>alert('راهنمای سریع N.U Game Studio\n۱) ابزار را انتخاب کن و روی بوم بکش.\n۲) از بخش لایه‌ها، ویژگی‌ها و ترتیب را مدیریت کن.\n۳) برای انیمیشن فریم را تغییر بده و کلیدفریم ثبت کن.\n۴) پروژه را با «ذخیرهٔ NUGS» ذخیره کن؛ بازیابی خودکار نیز در همین مرورگر فعال است.\n۵) مدیریت پروژه و خروجی‌ها در کشوی «پروژه، کتابخانه و خروجی» قرار دارند. ۶) تایم‌لاین را با گزینهٔ نمایش تایم‌لاین باز و با × ببند.');
document.addEventListener('keydown',e=>{
 const mod=e.ctrlKey||e.metaKey;if(!mod)return;
 const key=e.key.toLowerCase(),tag=e.target?.tagName;
 if(['INPUT','TEXTAREA','SELECT'].includes(tag)&&key!=='s')return;
 if(key==='s'){e.preventDefault();$('save').click()}
 else if(key==='z'&&!e.shiftKey){e.preventDefault();$('undo').click()}
 else if(key==='y'||(key==='z'&&e.shiftKey)){e.preventDefault();$('redo').click()}
 else if(key==='o'){e.preventDefault();$('load').click()}
});
function download(name,data,type){let a=document.createElement('a'),u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
function spatialSvg(o,s){let g=o.spatial||{},r=Math.max(8,s.w*.42),parts=[];if(g.schema==='NUGeometryPrimitive/1'){let a=g.origin,d=g.direction,xy=p=>[(p[0]-(p[2]||0)*.48)*r,(p[1]+(p[2]||0)*.3)*r],p1=xy(g.kind==='line'?a.map((v,i)=>v-d[i]*2.5):a),p2=xy(a.map((v,i)=>v+d[i]*(g.kind==='segment'?g.length:2.5)));parts.push('<path d="M '+p1[0]+' '+p1[1]+' L '+p2[0]+' '+p2[1]+'"/>');if(g.kind!=='line')parts.push('<circle cx="'+p1[0]+'" cy="'+p1[1]+'" r="3" fill="'+o.color+'"/>')}else if(g.kind==='point')parts.push('<circle r="5"/>');else if(g.kind==='line')parts.push('<path d="M '+(-r)+' 0 L '+r+' 0"/>');else if(g.kind==='atom'){(g.atomic.shells||[]).forEach(sh=>parts.push('<ellipse rx="'+(r*sh.radius)+'" ry="'+(r*sh.radius*.72)+'"/>'));parts.push('<circle r="10" fill="'+o.color+'"/>')}else if(g.kind==='atmosphere'){parts.push('<circle r="'+(r*g.atmosphere.bodyRadius)+'"/>');g.atmosphere.layers.forEach(l=>parts.push('<circle r="'+(r*l.radius)+'"/>'))}else if(g.kind==='universe'){parts.push('<ellipse rx="'+r+'" ry="'+(r*.68)+'"/>');for(let a=0;a<3;a++)parts.push('<path d="M 0 0 Q '+(r*.5)+' '+(a-1)*r*.35+' '+r+' 0"/>')}else{let v=(g.vertices||[]).map(p=>[(p[0]-(p[2]||0)*.48)*r,(p[1]+(p[2]||0)*.3)*r]);(g.edges||[]).forEach(e=>{let a=v[e[0]],b=v[e[1]];if(a&&b)parts.push('<path d="M '+a[0]+' '+a[1]+' L '+b[0]+' '+b[1]+'"/>')});(g.faces||[]).forEach(f=>{let p=f.map(i=>v[i]).filter(Boolean);if(p.length>2)parts.push('<polygon points="'+p.map(q=>q.join(',')).join(' ')+'" fill="'+o.color+'22"/>')})}return parts.join('')}
function svgOut(){let out=items.filter(o=>o.visible).map(o=>{let base={x:o.x,y:o.y,rot:o.rot,opacity:o.opacity},s=stateAt(o,frame),shape=o.type==='rect'||o.type==='cube'?'<rect x="'+(-s.w/2)+'" y="'+(-s.h/2)+'" width="'+s.w+'" height="'+s.h+'"/>':o.type==='ellipse'||o.type==='circle'?'<ellipse rx="'+s.w/2+'" ry="'+s.h/2+'"/>':o.type==='line'?'<path d="M '+(o.lineStart?.x??-s.w/2)+' '+(o.lineStart?.y??-s.h/2)+' L '+(o.lineEnd?.x??s.w/2)+' '+(o.lineEnd?.y??s.h/2)+'"/>':o.type==='text'?'<text>'+esc(o.text||'')+'</text>':o.type==='brush'||o.type==='eraser'||o.type==='polygon'?'<'+(o.type==='polygon'?'polygon':'polyline')+' points="'+(o.points||[]).map(p=>(p.x-o.x)+','+(p.y-o.y)).join(' ')+'"/>':o.type.startsWith('spatial-')?spatialSvg(o,s):'<rect x="'+(-s.w/2)+'" y="'+(-s.h/2)+'" width="'+s.w+'" height="'+s.h+'"/>';let keys=(o.keys||[]).slice().sort((a,b)=>a.f-b.f),anim='';if(keys.length>1){let first=keys[0].f,last=keys[keys.length-1].f,span=Math.max(1,last-first),times=keys.map(k=>((k.f-first)/span).toFixed(5)).join(';'),dur=(span/Math.max(1,fps))+'s',rep=o.repeat==='once'?'1':'indefinite';anim+='<animateTransform attributeName="transform" type="translate" additive="sum" values="'+keys.map(k=>(k.x-base.x)+' '+(k.y-base.y)).join(';')+'" keyTimes="'+times+'" dur="'+dur+'" begin="'+(first/Math.max(1,fps))+'s" repeatCount="'+rep+'" fill="freeze"/>';anim+='<animateTransform attributeName="transform" type="rotate" additive="sum" values="'+keys.map(k=>k.rot-base.rot).join(';')+'" keyTimes="'+times+'" dur="'+dur+'" repeatCount="'+rep+'" fill="freeze"/>';anim+='<animate attributeName="opacity" values="'+keys.map(k=>Math.max(0,Math.min(1,k.opacity*o.mask))).join(';')+'" keyTimes="'+times+'" dur="'+dur+'" repeatCount="'+rep+'" fill="freeze"/>'}if(o.path&&o.path.length>1){let pts=o.path.slice();if(o.repeat==='pingpong')pts=pts.concat(o.path.slice(1,-1).reverse());let vals=pts.map(p=>(p.x-base.x)+' '+(p.y-base.y)).join(';'),kt=pts.map((p,i)=>(i/Math.max(1,pts.length-1)).toFixed(5)).join(';'),pd=(Math.max(1,(+o.end||duration)-(+o.start||0))/Math.max(1,fps))+'s',pr=o.repeat==='once'?'1':'indefinite';anim+='<animateTransform attributeName="transform" type="translate" additive="sum" values="'+vals+'" keyTimes="'+kt+'" dur="'+pd+'" begin="'+((+o.start||0)/Math.max(1,fps))+'s" repeatCount="'+pr+'" fill="freeze"/>'}return '<g transform="translate('+base.x+' '+base.y+') rotate('+base.rot+')" opacity="'+base.opacity*o.mask+'" fill="'+(o.fill==='none'?'none':o.fill)+'" stroke="'+(o.type==='eraser'?'#080e19':o.color)+'" stroke-width="'+o.stroke+'" stroke-linecap="round" stroke-linejoin="round">'+anim+shape+'</g>'}).join('');return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="1000" height="560" style="background:#080e19">'+out+'</svg>'}function esc(s){return String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]))}
function exportRaster(type,ext){
 const mime=type==='jpg'?'image/jpeg':type==='webp'?'image/webp':'image/png';
 try{c.toBlob(blob=>{if(!blob){msg('مرورگر نتوانست تصویر را خروجی بگیرد');return}download('nugs-workbench.'+ext,blob,mime);msg('خروجی '+ext.toUpperCase()+' آماده شد')},mime,type==='jpg'?.92:undefined)}
 catch(err){msg('خروجی تصویر ناموفق بود: '+err.message)}
}
$('exportPNG').onclick=()=>exportRaster('png','png');
$('exportJPG').onclick=()=>exportRaster('jpg','jpg');
$('exportWEBP').onclick=()=>exportRaster('webp','webp');
$('exportAnimatedSVG').onclick=()=>$('svg').click();
$('exportHTML').onclick=()=>$('htmlout').click();
$('exportXML').onclick=()=>{const xml='<?xml version="1.0" encoding="UTF-8"?>\n<nugs-project><![CDATA['+JSON.stringify(projectData(),null,2).replace(/]]>/g,']]]]><![CDATA[>')+']]></nugs-project>';download('nugs-project.xml',xml,'application/xml')};
$('exportCSS').onclick=()=>{const css=items.map((o,i)=>{const keys=(o.keys||[]).slice().sort((a,b)=>a.f-b.f);if(keys.length<2)return '';const frames=keys.map(k=>((k.f/Math.max(1,duration))*100).toFixed(2)+'%{transform:translate('+k.x+'px,'+k.y+'px) rotate('+k.rot+'deg);opacity:'+k.opacity+'}').join('');return '@keyframes nugs-layer-'+i+'{'+frames+'}\n.nugs-layer-'+i+'{animation:nugs-layer-'+i+' '+(duration/fps)+'s linear infinite}'}).filter(Boolean).join('\n');download('nugs-animation.css',css||'/* No animated keyframes in the current scene. */','text/css')};
$('exportJS').onclick=()=>download('nugs-project.js','// NUGS scene data\nwindow.NUGS_PROJECT = '+JSON.stringify(projectData(),null,2)+';\n','text/javascript');
$('refreshCode').onclick=()=>{const kind=$('codeKind').value;let value=kind==='svg'?svgOut():kind==='xml'?'<?xml version="1.0"?><nugs-project><![CDATA['+JSON.stringify(projectData())+']]></nugs-project>':kind==='css'?items.map((o,i)=>(o.keys||[]).length>1?'/* layer '+i+' */ @keyframes layer'+i+' { '+o.keys.map(k=>(k.f/Math.max(1,duration)*100)+'% { transform:translate('+k.x+'px,'+k.y+'px); opacity:'+k.opacity+'; }').join(' ')+' }':'').join('\n'):kind==='js'?'window.NUGS_PROJECT = '+JSON.stringify(projectData(),null,2)+';':'<!doctype html><meta charset="utf-8"><body style="margin:0;background:#080e19">'+svgOut()+'</body>';$('codePreview').value=value;msg('پیش‌نمایش کد به‌روز شد')};
$('copyCode').onclick=async()=>{const value=$('codePreview').value;if(!value){$('refreshCode').click();return msg('ابتدا پیش‌نمایش کد را بساز')};try{await navigator.clipboard.writeText(value);msg('کد کپی شد')}catch(err){$('codePreview').focus();$('codePreview').select();const ok=document.execCommand('copy');msg(ok?'کد کپی شد':'کپی خودکار ممکن نیست؛ متن را دستی کپی کن')}};
$('exportGIF').disabled=true;$('exportVideo').disabled=true;
$('exportGIF').title='در این نسخه encoder خروجی GIF وجود ندارد';$('exportVideo').title='در این نسخه encoder ویدیو وجود ندارد';
$('svg').onclick=()=>download('nugs-workbench.svg',svgOut(),'image/svg+xml');$('htmlout').onclick=()=>download('nugs-workbench.html','<!doctype html><meta charset="utf-8"><body style="margin:0;background:#080e19">'+svgOut()+'</body>','text/html');
if(!restoreAutosave(true)){renderLayers();render()}
})();
