/* N.U Spatial Core — shared scale-independent scene data model.
   Geometry is stored in local coordinates; renderers are adapters, not owners of data. */
(function(global){
'use strict';
const VERSION='1.1.0';
const clone=v=>JSON.parse(JSON.stringify(v));
const cubeVertices=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const cubeEdges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
function base(kind,label){return{schema:'NUSpatialEntity/1',engineVersion:VERSION,kind,label,coordinateSystem:'right-handed-local-XYZ',unit:'scene-unit',scaleDomain:'generic',vertices:[],edges:[],faces:[],hierarchy:[]}}
function create(kind){
 let g;
 switch(kind){
 case 'point':g=base(kind,'نقطه');g.scaleDomain='geometry';g.vertices=[[0,0,0]];break;
 case 'line':g=base(kind,'پاره‌خط سه‌بعدی');g.scaleDomain='geometry';g.vertices=[[-1,0,0],[1,0,0]];g.edges=[[0,1]];break;
 case 'surface':g=base(kind,'سطح شبکه‌ای');g.scaleDomain='geometry';g.vertices=[[-1,-1,0],[0,-1,.12],[1,-1,0],[-1,0,.12],[0,0,.3],[1,0,.12],[-1,1,0],[0,1,.12],[1,1,0]];g.faces=[[0,1,4],[0,4,3],[1,2,5],[1,5,4],[3,4,7],[3,7,6],[4,5,8],[4,8,7]];g.edges=[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8]];break;
 case 'volume':g=base(kind,'حجم مکعبی');g.scaleDomain='geometry';g.vertices=cubeVertices;g.edges=cubeEdges;break;
 case 'topology':g=base(kind,'توپولوژی مش');g.scaleDomain='topology';g.vertices=[[-1,-.65,0],[-.35,-1,.15],[.45,-.85,0],[1,-.25,.1],[.7,.65,0],[0,1,.2],[-.8,.55,0],[0,0,.55]];g.faces=[[0,1,7],[1,2,7],[2,3,7],[3,4,7],[4,5,7],[5,6,7],[6,0,7]];g.edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]];g.validation=validate(g);break;
 case 'atom':g=base(kind,'مدل اتمی شماتیک');g.scaleDomain='atomic';g.atomic={nucleus:{protons:3,neutrons:4},shells:[{electrons:2,radius:.48,phase:0},{electrons:1,radius:.82,phase:1.2}]};break;
 case 'atmosphere':g=base(kind,'سیاره و لایه‌های اتمسفر');g.scaleDomain='planetary';g.atmosphere={bodyRadius:.48,layers:[{name:'تروپوسفر',radius:.62},{name:'استراتوسفر',radius:.76},{name:'مزوسفر',radius:.9},{name:'ترموسفر',radius:1.04}]};g.hierarchy=[{id:'body',kind:'planet',label:'جرم سیاره'},{id:'atm-1',kind:'atmosphere-layer',label:'تروپوسفر',parentId:'body'},{id:'atm-2',kind:'atmosphere-layer',label:'استراتوسفر',parentId:'body'},{id:'atm-3',kind:'atmosphere-layer',label:'مزوسفر',parentId:'body'},{id:'atm-4',kind:'atmosphere-layer',label:'ترموسفر',parentId:'body'}];break;
 case 'universe':g=base(kind,'یونیورس سلسله‌مراتبی');g.scaleDomain='cosmic';g.universe={galaxies:3,systemsPerGalaxy:4,planetsPerSystem:3,starCount:180};g.hierarchy=[{id:'universe',kind:'universe',label:'یونیورس'},{id:'galaxy-a',kind:'galaxy',label:'کهکشان A',parentId:'universe'},{id:'galaxy-b',kind:'galaxy',label:'کهکشان B',parentId:'universe'},{id:'galaxy-c',kind:'galaxy',label:'کهکشان C',parentId:'universe'},{id:'system-a1',kind:'stellar-system',label:'سامانهٔ ستاره‌ای',parentId:'galaxy-a'},{id:'star-a1',kind:'star',label:'ستاره',parentId:'system-a1'},{id:'planet-a1',kind:'planet',label:'سیاره',parentId:'system-a1'},{id:'atmosphere-a1',kind:'atmosphere',label:'اتمسفر',parentId:'planet-a1'}];break;
 default:throw new Error('Unknown spatial entity kind: '+kind);
 }
 return g;
}

function point3(p){return Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)}
function distance(a,b){if(!point3(a)||!point3(b))throw new TypeError('Expected two finite XYZ points');return Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])}
function createPrimitive(kind,a,b){
 if(!['line','ray','segment'].includes(kind))throw new Error('Primitive kind must be line, ray, or segment');
 if(!point3(a)||!point3(b))throw new TypeError('Primitive endpoints must be finite XYZ points');
 const delta=b.map((v,i)=>v-a[i]),length=Math.hypot(...delta);
 if(length<=1e-12)throw new RangeError('Two distinct points are required to define a line, ray, or segment');
 const direction=delta.map(v=>v/length);
 return {schema:'NUGeometryPrimitive/1',engineVersion:VERSION,kind,label:kind==='line'?'خط راست':kind==='ray'?'نیم‌خط':'پاره‌خط',coordinateSystem:'right-handed-local-XYZ',unit:'scene-unit',origin:a.slice(),through:b.slice(),direction,length,domain:kind==='line'?['-infinity','+infinity']:kind==='ray'?[0,'+infinity']:[0,length]};
}
function pointAt(primitive,t){if(!primitive||!Number.isFinite(t))throw new TypeError('A primitive and finite parameter are required');if(primitive.kind==='ray'&&t<0||primitive.kind==='segment'&&(t<0||t>primitive.length))throw new RangeError('Parameter is outside the primitive domain');return primitive.origin.map((v,i)=>v+primitive.direction[i]*t)}
function validatePrimitive(p){
 const errors=[];
 if(!p||p.schema!=='NUGeometryPrimitive/1')errors.push('schema');
 if(!['line','ray','segment'].includes(p?.kind))errors.push('kind');
 if(!point3(p?.origin)||!point3(p?.through)||!point3(p?.direction))errors.push('coordinates');
 if(!Number.isFinite(p?.length)||p.length<=1e-12)errors.push('length');
 if(point3(p?.direction)&&Math.abs(Math.hypot(...p.direction)-1)>1e-9)errors.push('direction-not-unit');
 return {valid:errors.length===0,errors};
}
function validate(g){
 const errors=[],n=(g.vertices||[]).length;
 (g.edges||[]).forEach((e,i)=>{if(e.length!==2||e.some(v=>!Number.isInteger(v)||v<0||v>=n))errors.push('edge:'+i)});
 (g.faces||[]).forEach((f,i)=>{if(f.length<3||f.some(v=>!Number.isInteger(v)||v<0||v>=n))errors.push('face:'+i)});
 return{valid:errors.length===0,vertexCount:n,edgeCount:(g.edges||[]).length,faceCount:(g.faces||[]).length,errors};
}
function validateHierarchy(nodes){
 const ids=new Set(),errors=[];
 nodes.forEach(n=>{if(ids.has(n.id))errors.push('duplicate:'+n.id);ids.add(n.id)});
 nodes.forEach(n=>{if(n.parentId&&!nodes.some(p=>p.id===n.parentId))errors.push('orphan:'+n.id)});
 return{valid:errors.length===0,nodeCount:nodes.length,errors};
}
function serialize(entity){return JSON.stringify({schema:'NUSpatialDocument/1',engineVersion:VERSION,entity:clone(entity)},null,2)}
global.NUSpatialCore=Object.freeze({version:VERSION,create,validate,validateHierarchy,serialize,distance,createPrimitive,pointAt,validatePrimitive});
})(window);
