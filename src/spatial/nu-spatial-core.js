/* N.U Spatial Core — shared scale-independent scene data model.
   Geometry is stored in local coordinates; renderers are adapters, not owners of data. */
(function(global){
'use strict';
const VERSION='1.2.0';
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
 case 'volume':g=base(kind,'حجم مکعبی');g.scaleDomain='geometry';g.vertices=clone(cubeVertices);g.edges=clone(cubeEdges);g.faces=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];g.validation=validate(g);break;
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

function point2(p){return Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)}
function distance2(a,b){if(!point2(a)||!point2(b))throw new TypeError('Expected finite XY points');return Math.hypot(b[0]-a[0],b[1]-a[1])}
function dot2(a,b){return a[0]*b[0]+a[1]*b[1]}
function cross2(a,b){return a[0]*b[1]-a[1]*b[0]}
function toleranceEpsilon(tolerance,scale){
 const abs=typeof tolerance==='number'?tolerance:Number.isFinite(tolerance?.absolute)?tolerance.absolute:1e-10;
 const rel=typeof tolerance==='object'&&Number.isFinite(tolerance?.relative)?tolerance.relative:1e-12;
 return Math.max(0,abs)+Math.max(0,rel)*Math.max(1,scale);
}
function orientation2D(a,b,c,tolerance){
 if(!point2(a)||!point2(b)||!point2(c))throw new TypeError('orientation2D expects finite XY points');
 const ab=[b[0]-a[0],b[1]-a[1]],ac=[c[0]-a[0],c[1]-a[1]],det=cross2(ab,ac);
 const scale=Math.max(Math.abs(ab[0]),Math.abs(ab[1]),Math.abs(ac[0]),Math.abs(ac[1]));
 const epsilon=toleranceEpsilon(tolerance,scale*scale);
 return {orientation:Math.abs(det)<=epsilon?'COLLINEAR':det>0?'LEFT':'RIGHT',determinant:det,epsilon};
}
function angleBetween2D(a,b){
 if(!point2(a)||!point2(b))throw new TypeError('angleBetween2D expects finite XY vectors');
 const la=Math.hypot(...a),lb=Math.hypot(...b);
 if(la<=1e-15||lb<=1e-15)throw new RangeError('Angle requires non-zero vectors');
 return {radians:Math.atan2(Math.abs(cross2(a,b)),dot2(a,b)),signedRadians:Math.atan2(cross2(a,b),dot2(a,b))};
}
function classifyLineRelation2D(a0,a1,b0,b1,tolerance){
 if(!point2(a0)||!point2(a1)||!point2(b0)||!point2(b1))throw new TypeError('Line relation expects finite XY endpoints');
 const u=[a1[0]-a0[0],a1[1]-a0[1]],v=[b1[0]-b0[0],b1[1]-b0[1]];
 const lu=Math.hypot(...u),lv=Math.hypot(...v);
 if(lu<=1e-15||lv<=1e-15)throw new RangeError('A line requires two distinct points');
 const den=cross2(u,v),eps=toleranceEpsilon(tolerance,lu*lv);
 const vectorAngle=angleBetween2D(u,v),angleRadians=Math.min(vectorAngle.radians,Math.PI-vectorAngle.radians);
 if(Math.abs(den)<=eps){
  const offset=cross2([b0[0]-a0[0],b0[1]-a0[1]],u);
  const same=Math.abs(offset)<=toleranceEpsilon(tolerance,lu*Math.hypot(b0[0]-a0[0],b0[1]-a0[1]));
  return {relation:same?'COINCIDENT':'PARALLEL',angleRadians,perpendicular:false,intersection:null};
 }
 const delta=[b0[0]-a0[0],b0[1]-a0[1]],t=cross2(delta,v)/den;
 const point=[a0[0]+t*u[0],a0[1]+t*u[1]];
 const parameterB=cross2(delta,u)/den;
 return {relation:'INTERSECTING',angleRadians,perpendicular:Math.abs(dot2(u,v))<=toleranceEpsilon(tolerance,lu*lv),intersection:point,parameterA:t,parameterB};
}
function pointOnSegment2D(p,a,b,tolerance){
 if(!point2(p)||!point2(a)||!point2(b))return false;
 const ab=[b[0]-a[0],b[1]-a[1]],ap=[p[0]-a[0],p[1]-a[1]];
 const scale=Math.max(Math.abs(ab[0]),Math.abs(ab[1]),Math.abs(ap[0]),Math.abs(ap[1]));
 const eps=toleranceEpsilon(tolerance,scale*scale);
 if(Math.abs(cross2(ab,ap))>eps)return false;
 const coordEps=toleranceEpsilon(tolerance,scale);
 return p[0]>=Math.min(a[0],b[0])-coordEps&&p[0]<=Math.max(a[0],b[0])+coordEps&&p[1]>=Math.min(a[1],b[1])-coordEps&&p[1]<=Math.max(a[1],b[1])+coordEps;
}
function intersectSegments2D(a0,a1,b0,b1,tolerance){
 if(!point2(a0)||!point2(a1)||!point2(b0)||!point2(b1))throw new TypeError('Segment intersection expects finite XY endpoints');
 const da=distance2(a0,a1),db=distance2(b0,b1),eps=toleranceEpsilon(tolerance,Math.max(da,db));
 if(da<=eps&&db<=eps)return distance2(a0,b0)<=eps?{kind:'POINT',point:a0.slice(),parameters:{a:0,b:0}}:{kind:'NONE'};
 if(da<=eps)return pointOnSegment2D(a0,b0,b1,tolerance)?{kind:'POINT',point:a0.slice(),parameters:{a:0,b:null}}:{kind:'NONE'};
 if(db<=eps)return pointOnSegment2D(b0,a0,a1,tolerance)?{kind:'POINT',point:b0.slice(),parameters:{a:null,b:0}}:{kind:'NONE'};
 const o1=orientation2D(a0,a1,b0,tolerance).orientation,o2=orientation2D(a0,a1,b1,tolerance).orientation;
 const o3=orientation2D(b0,b1,a0,tolerance).orientation,o4=orientation2D(b0,b1,a1,tolerance).orientation;
 if(o1==='COLLINEAR'&&o2==='COLLINEAR'&&o3==='COLLINEAR'&&o4==='COLLINEAR'){
  const axis=Math.abs(a1[0]-a0[0])>=Math.abs(a1[1]-a0[1])?0:1;
  const amin=Math.min(a0[axis],a1[axis]),amax=Math.max(a0[axis],a1[axis]),bmin=Math.min(b0[axis],b1[axis]),bmax=Math.max(b0[axis],b1[axis]);
  const lo=Math.max(amin,bmin),hi=Math.min(amax,bmax),coordEps=toleranceEpsilon(tolerance,Math.max(da,db));
  if(hi<lo-coordEps)return {kind:'NONE'};
  const at=x=>{const t=(x-a0[axis])/(a1[axis]-a0[axis]);return [a0[0]+t*(a1[0]-a0[0]),a0[1]+t*(a1[1]-a0[1])]};
  if(hi-lo<=coordEps){const point=at((lo+hi)/2);return {kind:'POINT',point,parameters:{a:(point[axis]-a0[axis])/(a1[axis]-a0[axis]),b:(point[axis]-b0[axis])/(b1[axis]-b0[axis])}}}
  const start=at(lo),end=at(hi);
  return {kind:'OVERLAP',overlap:{start,end}};
 }
 if(o1!==o2&&o3!==o4&&o1!=='COLLINEAR'&&o2!=='COLLINEAR'&&o3!=='COLLINEAR'&&o4!=='COLLINEAR'){
  const r=[a1[0]-a0[0],a1[1]-a0[1]],s=[b1[0]-b0[0],b1[1]-b0[1]],q=[b0[0]-a0[0],b0[1]-a0[1]],den=cross2(r,s);
  const t=cross2(q,s)/den,u=cross2(q,r)/den;
  return {kind:'POINT',point:[a0[0]+t*r[0],a0[1]+t*r[1]],parameters:{a:t,b:u}};
 }
 const hits=[];
 [[a0,0,0],[a1,1,0],[b0,0,1],[b1,1,1]].forEach(([p])=>{
  if(pointOnSegment2D(p,a0,a1,tolerance)&&pointOnSegment2D(p,b0,b1,tolerance)&&!hits.some(q=>distance2(p,q)<=toleranceEpsilon(tolerance,Math.max(da,db))))hits.push(p);
 });
 if(hits.length)return {kind:'POINT',point:hits[0].slice()};
 return {kind:'NONE'};
}
function polygonSignedArea(vertices){
 if(!Array.isArray(vertices)||vertices.length<3||!vertices.every(point2))throw new TypeError('polygonSignedArea expects at least three finite XY points');
 let sum=0;for(let i=0;i<vertices.length;i++){const a=vertices[i],b=vertices[(i+1)%vertices.length];sum+=a[0]*b[1]-b[0]*a[1]}return sum/2;
}
function validatePolygon(polygon,tolerance){
 const vertices=polygon?.vertices;
 if(!Array.isArray(vertices)||vertices.length<3||!vertices.every(point2))return {valid:false,errors:['vertices-invalid'],selfIntersections:[]};
 const errors=[],n=vertices.length,edgeLength=[];
 for(let i=0;i<n;i++){
  const len=distance2(vertices[i],vertices[(i+1)%n]);edgeLength.push(len);
  if(len<=toleranceEpsilon(tolerance,len))errors.push('zero-edge:'+i);
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(j===i+1||(i===0&&j===n-1))continue;
  const hit=intersectSegments2D(vertices[i],vertices[(i+1)%n],vertices[j],vertices[(j+1)%n],tolerance);
  if(hit.kind!=='NONE')errors.push('self-intersection:'+i+':'+j);
 }
 const signedArea=polygonSignedArea(vertices),xs=vertices.map(p=>p[0]),ys=vertices.map(p=>p[1]),scale=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),1),areaEps=toleranceEpsilon(tolerance,scale*scale);
 if(Math.abs(signedArea)<=areaEps)errors.push('near-zero-area');
 const turns=vertices.map((p,i)=>orientation2D(p,vertices[(i+1)%n],vertices[(i+2)%n],tolerance).orientation).filter(x=>x!=='COLLINEAR');
 const convex=turns.length>0&&turns.every(x=>x===turns[0]);
 return {valid:errors.length===0,errors,signedArea,area:Math.abs(signedArea),perimeter:edgeLength.reduce((a,b)=>a+b,0),winding:signedArea>0?'CCW':signedArea<0?'CW':'UNKNOWN',convex};
}
function buildPolygon(vertices,options){
 if(!Array.isArray(vertices))throw new TypeError('buildPolygon expects an ordered vertex array');
 const points=vertices.map(p=>{if(!point2(p))throw new TypeError('Polygon vertices must be finite XY points');return p.slice()});
 const tolerance=options?.tolerance;
 if(points.length>2&&options?.stripClosingDuplicate!==false&&distance2(points[0],points[points.length-1])<=toleranceEpsilon(tolerance,1))points.pop();
 const polygon={schema:'NUGeometryPolygon/1',dimension:2,coordinateSpace:options?.coordinateSpace||'local',unit:options?.unit||'scene-unit',vertices:points,closure:'CLOSED'};
 const validation=validatePolygon(polygon,tolerance);
 polygon.validation=validation;
 polygon.winding=validation.winding;
 return polygon;
}

function validate(g){
 const errors=[],n=(g.vertices||[]).length;
 (g.edges||[]).forEach((e,i)=>{if(e.length!==2||e.some(v=>!Number.isInteger(v)||v<0||v>=n))errors.push('edge:'+i)});
 (g.faces||[]).forEach((f,i)=>{if(f.length<3||f.some(v=>!Number.isInteger(v)||v<0||v>=n))errors.push('face:'+i)});
 return{valid:errors.length===0,vertexCount:n,edgeCount:(g.edges||[]).length,faceCount:(g.faces||[]).length,errors};
}

function faceNormal(g,face){
 if(!Array.isArray(face)||face.length<3||face.some(i=>!Number.isInteger(i)||i<0||i>=g.vertices.length))throw new RangeError('Invalid face index');
 const a=g.vertices[face[0]],b=g.vertices[face[1]],d=g.vertices[face[2]],u=b.map((v,i)=>v-a[i]),v=d.map((x,i)=>x-a[i]);
 const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n);
 if(len<=1e-12)throw new RangeError('Cannot operate on a degenerate face');
 return n.map(x=>x/len);
}
function appendEdge(g,a,b){
 if(a===b)return;
 if(!g.edges.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)))g.edges.push([a,b]);
}
function extrudeFace(entity,faceIndex,distanceValue){
 if(!entity||!Array.isArray(entity.vertices)||!Array.isArray(entity.faces))throw new TypeError('A mesh entity is required');
 const distanceValueNumber=Number(distanceValue);
 if(!Number.isFinite(distanceValueNumber)||Math.abs(distanceValueNumber)<=1e-9)throw new RangeError('Extrusion distance must be finite and non-zero');
 const g=clone(entity),face=g.faces[faceIndex];
 if(!face)throw new RangeError('Face index does not exist');
 const normal=faceNormal(g,face),newIndices=[];
 face.forEach(index=>{const p=g.vertices[index];newIndices.push(g.vertices.length);g.vertices.push(p.map((v,i)=>v+normal[i]*distanceValueNumber))});
 const sides=[];
 for(let i=0;i<face.length;i++){const j=(i+1)%face.length,a=face[i],b=face[j],na=newIndices[i],nb=newIndices[j];sides.push([a,b,nb,na]);appendEdge(g,a,b);appendEdge(g,a,na);appendEdge(g,na,nb)}
 g.faces.splice(faceIndex,1);
 g.faces.push(...sides,newIndices.slice().reverse());
 return {entity:g,extrudedFaceIndex:g.faces.length-1,createdVertices:newIndices,normal,validation:validate(g)};
}
function moveVertex(entity,vertexIndex,position){
 if(!entity||!Array.isArray(entity.vertices)||!Number.isInteger(vertexIndex)||!entity.vertices[vertexIndex])throw new RangeError('Vertex index does not exist');
 if(!point3(position))throw new TypeError('Vertex position must be finite XYZ');
 const g=clone(entity);g.vertices[vertexIndex]=position.slice();return {entity:g,validation:validate(g)};
}
function translateMesh(entity,delta){
 if(!entity||!Array.isArray(entity.vertices)||!point3(delta))throw new TypeError('A mesh and finite XYZ translation are required');
 const g=clone(entity);g.vertices=g.vertices.map(p=>p.map((v,i)=>v+delta[i]));return {entity:g,validation:validate(g)};
}
function subdivideFace(entity,faceIndex){
 if(!entity||!Array.isArray(entity.vertices)||!Array.isArray(entity.faces))throw new TypeError('A mesh entity is required');
 const g=clone(entity),face=g.faces[faceIndex];
 if(!face||face.length<3)throw new RangeError('Face index does not exist');
 const center=face.reduce((p,index)=>p.map((v,i)=>v+g.vertices[index][i]/face.length),[0,0,0]),centerIndex=g.vertices.length;
 g.vertices.push(center);g.faces.splice(faceIndex,1);
 for(let i=0;i<face.length;i++){const a=face[i],b=face[(i+1)%face.length];g.faces.push([a,b,centerIndex]);appendEdge(g,a,b);appendEdge(g,a,centerIndex)}
 return {entity:g,centerVertex:centerIndex,validation:validate(g)};
}

function validateHierarchy(nodes){
 const ids=new Set(),errors=[];
 nodes.forEach(n=>{if(ids.has(n.id))errors.push('duplicate:'+n.id);ids.add(n.id)});
 nodes.forEach(n=>{if(n.parentId&&!nodes.some(p=>p.id===n.parentId))errors.push('orphan:'+n.id)});
 return{valid:errors.length===0,nodeCount:nodes.length,errors};
}
function serialize(entity){return JSON.stringify({schema:'NUSpatialDocument/1',engineVersion:VERSION,entity:clone(entity)},null,2)}
global.NUSpatialCore=Object.freeze({version:VERSION,create,validate,validateHierarchy,serialize,distance,createPrimitive,pointAt,validatePrimitive,extrudeFace,moveVertex,translateMesh,subdivideFace,orientation2D,angleBetween2D,classifyLineRelation2D,intersectSegments2D,polygonSignedArea,buildPolygon,validatePolygon});
})(window);
