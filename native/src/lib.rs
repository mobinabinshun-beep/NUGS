//! N.U native runtime foundation.
//! Deterministic simulation primitives; no network, OS, renderer, or third-party dependency.

pub mod lighting;

use std::collections::{BTreeMap, BTreeSet};

#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Vec3 { pub x: f32, pub y: f32, pub z: f32 }
impl Vec3 {
    pub fn add(self, rhs: Self) -> Self { Self{x:self.x+rhs.x,y:self.y+rhs.y,z:self.z+rhs.z} }
    pub fn scale(self, k:f32)->Self { Self{x:self.x*k,y:self.y*k,z:self.z*k} }
}
#[derive(Clone, Debug, Default)]
pub struct Transform { pub position: Vec3, pub velocity: Vec3, pub scale: Vec3 }
#[derive(Clone, Debug)]
pub struct Body { pub mass:f32, pub gravity_scale:f32, pub restitution:f32, pub is_static:bool }
impl Default for Body { fn default()->Self { Self{mass:1.0,gravity_scale:1.0,restitution:0.0,is_static:false} } }
#[derive(Clone, Copy, Debug)]
pub struct Aabb { pub min:Vec3, pub max:Vec3 }
impl Aabb { pub fn intersects(&self, b:&Self)->bool {
    self.min.x<=b.max.x && self.max.x>=b.min.x &&
    self.min.y<=b.max.y && self.max.y>=b.min.y &&
    self.min.z<=b.max.z && self.max.z>=b.min.z
}}
#[derive(Clone, Debug)]
pub struct Entity { pub id:u64, pub name:String, pub active:bool, pub tags:BTreeSet<String>, pub transform:Option<Transform>, pub body:Option<Body>, pub collider:Option<Aabb> }
#[derive(Default)]
pub struct World { next_id:u64, entities:BTreeMap<u64,Entity> }
impl World {
    pub fn spawn(&mut self,name:impl Into<String>)->u64 { self.next_id+=1;let id=self.next_id;self.entities.insert(id,Entity{id,name:name.into(),active:true,tags:BTreeSet::new(),transform:None,body:None,collider:None});id }
    pub fn get(&self,id:u64)->Option<&Entity>{self.entities.get(&id)}
    pub fn get_mut(&mut self,id:u64)->Option<&mut Entity>{self.entities.get_mut(&id)}
    pub fn despawn(&mut self,id:u64)->bool{self.entities.remove(&id).is_some()}
    pub fn iter(&self)->impl Iterator<Item=&Entity>{self.entities.values()}
    pub fn len(&self)->usize{self.entities.len()}
    pub fn is_empty(&self)->bool{self.entities.is_empty()}
}
#[derive(Clone,Copy,Debug)]
pub struct ClockConfig { pub hz:u32, pub max_catch_up_steps:u32 }
impl Default for ClockConfig { fn default()->Self{Self{hz:60,max_catch_up_steps:5}} }
pub struct FixedClock { config:ClockConfig, accumulator:f64, pub tick:u64 }
impl FixedClock {
    pub fn new(config:ClockConfig)->Self{assert!(config.hz>0);Self{config,accumulator:0.0,tick:0}}
    pub fn advance(&mut self,elapsed:f64)->u32{
        if !elapsed.is_finite() || elapsed<0.0{return 0}
        let dt=1.0/self.config.hz as f64;
        self.accumulator+=(elapsed.min(dt*self.config.max_catch_up_steps as f64));
        let mut steps=0;
        while self.accumulator>=dt && steps<self.config.max_catch_up_steps {self.accumulator-=dt;self.tick+=1;steps+=1;}
        steps
    }
    pub fn alpha(&self)->f64{self.accumulator/(1.0/self.config.hz as f64)}
    pub fn dt(&self)->f32{1.0/self.config.hz as f32}
}
#[derive(Clone,Copy,Debug)]
pub struct PhysicsConfig { pub gravity:Vec3 }
impl Default for PhysicsConfig {fn default()->Self{Self{gravity:Vec3{x:0.0,y:-9.81,z:0.0}}}}
pub struct PhysicsWorld { pub config:PhysicsConfig }
impl PhysicsWorld {
    pub fn step(&self,world:&mut World,dt:f32){
        for e in world.entities.values_mut(){
            if !e.active {continue}
            if let (Some(body),Some(t))=(&e.body,&mut e.transform){
                if body.is_static || body.mass<=0.0 {continue}
                t.velocity=t.velocity.add(self.config.gravity.scale(body.gravity_scale*dt));
                t.position=t.position.add(t.velocity.scale(dt));
            }
        }
    }
    pub fn overlaps(&self,world:&World)->Vec<(u64,u64)>{
        let items:Vec<_>=world.entities.values().filter_map(|e|e.collider.map(|c|(e.id,c))).collect();
        let mut hits=Vec::new();
        for i in 0..items.len(){for j in (i+1)..items.len(){if items[i].1.intersects(&items[j].1){hits.push((items[i].0,items[j].0));}}}
        hits
    }
}
#[derive(Clone,Debug,PartialEq)]
pub struct Objective { pub id:String, pub target:u32, pub progress:u32 }
#[derive(Clone,Debug,PartialEq)]
pub struct Mission { pub id:String, pub objectives:Vec<Objective> }
impl Mission { pub fn is_complete(&self)->bool{self.objectives.iter().all(|o|o.progress>=o.target)} pub fn advance(&mut self,id:&str,amount:u32)->bool{if let Some(o)=self.objectives.iter_mut().find(|o|o.id==id){o.progress=o.progress.saturating_add(amount).min(o.target);true}else{false}} }
#[derive(Default)]
pub struct MissionBook { pub missions:BTreeMap<String,Mission> }
impl MissionBook {pub fn insert(&mut self,m:Mission){self.missions.insert(m.id.clone(),m);}pub fn progress(&mut self,mission:&str,objective:&str,n:u32)->bool{self.missions.get_mut(mission).map(|m|m.advance(objective,n)).unwrap_or(false)}}
#[derive(Clone,Debug,PartialEq,Eq)]
pub struct AssetRecord { pub id:String, pub relative_path:String, pub sha256:String, pub bytes:u64 }
#[derive(Default)]
pub struct AssetManifest { records:BTreeMap<String,AssetRecord> }
impl AssetManifest {
    pub fn register(&mut self,r:AssetRecord)->Result<(), &'static str>{
        let p=r.relative_path.replace('\\',"/");
        if p.starts_with('/') || p.split('/').any(|s|s==".."||s.is_empty()) || p.contains("://"){return Err("asset path must remain inside the local package")}
        self.records.insert(r.id.clone(),r);Ok(())
    }
    pub fn get(&self,id:&str)->Option<&AssetRecord>{self.records.get(id)}
    pub fn iter(&self)->impl Iterator<Item=&AssetRecord>{self.records.values()}
}
#[derive(Clone,Debug,PartialEq)]
pub struct Camera { pub position:Vec3,pub target:Vec3,pub vertical_fov_degrees:f32,pub near:f32,pub far:f32 }
impl Default for Camera {fn default()->Self{Self{position:Vec3::default(),target:Vec3{x:0.0,y:0.0,z:-1.0},vertical_fov_degrees:70.0,near:0.1,far:1000.0}}}
impl Camera {pub fn validate(&self)->bool{self.near>0.0&&self.far>self.near&&self.vertical_fov_degrees>1.0&&self.vertical_fov_degrees<179.0}}


#[derive(Clone, Debug)]
pub struct BudgetRequest { pub id:String, pub weight:f32, pub minimum:f32, pub priority:i32 }
#[derive(Default)]
pub struct BudgetPlan { pub total:f32, pub allocations:BTreeMap<String,f32> }
/// Cooperative N.U workload budget. This is a policy value, not an OS hardware reservation.
pub fn allocate_budget(capacity:f32, ratio:f32, requests:&[BudgetRequest])->BudgetPlan {
    let total=(capacity.max(0.0)*ratio.clamp(0.0,0.5)).clamp(0.0,0.5);
    let min_sum:f32=requests.iter().map(|r|r.minimum.max(0.0)).sum();
    let min_scale=if min_sum>total && min_sum>0.0 {total/min_sum}else{1.0};
    let remaining=(total-min_sum*min_scale).max(0.0);
    let weights:f32=requests.iter().map(|r|r.weight.max(0.0)).sum();
    let mut allocations=BTreeMap::new();
    for r in requests {
        let base=r.minimum.max(0.0)*min_scale;
        let extra=if weights>0.0 {remaining*r.weight.max(0.0)/weights}else{0.0};
        allocations.insert(r.id.clone(),base+extra);
    }
    BudgetPlan{total,allocations}
}
/// Owns authoritative simulation state; presentation backends only read this world.
pub struct NativeRuntime {
    pub world:World,
    pub clock:FixedClock,
    pub physics:PhysicsWorld,
    pub missions:MissionBook,
    pub camera:Camera,
}
impl Default for NativeRuntime {
    fn default()->Self { Self{world:World::default(),clock:FixedClock::new(ClockConfig::default()),physics:PhysicsWorld{config:PhysicsConfig::default()},missions:MissionBook::default(),camera:Camera::default()} }
}
impl NativeRuntime {
    pub fn advance(&mut self,elapsed_seconds:f64)->u32 {
        let steps=self.clock.advance(elapsed_seconds);
        for _ in 0..steps { self.physics.step(&mut self.world,self.clock.dt()); }
        steps
    }
}
/// Save-slot contract. Implementations must write atomically and reject path traversal.
pub trait SaveStore {
    fn write_slot(&self, slot:&str, schema_version:u32, payload:&[u8])->Result<(),String>;
    fn read_slot(&self, slot:&str)->Result<Option<(u32,Vec<u8>)>,String>;
}

/// Host boundary: native OS backends implement these traits. The core never performs network I/O.
pub trait LocalFileStore {
    fn read(&self, relative_path: &str) -> Result<Vec<u8>, String>;
    fn write_atomic(&self, relative_path: &str, bytes: &[u8]) -> Result<(), String>;
}
pub trait GraphicsDevice {
    fn backend_name(&self) -> &'static str;
    fn resize(&mut self, width:u32, height:u32) -> Result<(), String>;
    fn render(&mut self, world:&World, camera:&Camera) -> Result<(), String>;
}
pub trait AudioDevice {
    fn backend_name(&self) -> &'static str;
    fn set_master_gain(&mut self, gain:f32);
    fn update(&mut self, delta_seconds:f32);
}
pub trait InputDevice {
    fn poll_events(&mut self) -> Vec<InputEvent>;
}
#[derive(Clone, Debug, PartialEq)]
pub enum InputEvent { Key { code:String, pressed:bool }, Pointer { x:f32, y:f32, pressed:bool }, Axis { name:String, value:f32 }, Action { name:String, pressed:bool } }
pub trait XrDevice {
    fn runtime_name(&self) -> &'static str;
    fn is_session_active(&self) -> bool;
}
/// Renderer-facing output choice. All modes consume the same authoritative World.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ViewMode { Mono, Stereo, Anaglyph, ImmersiveXr }

#[cfg(test)]
mod tests {
 use super::*;
 #[test] fn fixed_clock_is_deterministic(){let mut c=FixedClock::new(ClockConfig::default());assert_eq!(c.advance(1.0/30.0),2);assert_eq!(c.tick,2);}
 #[test] fn world_entities_and_physics(){let mut w=World::default();let id=w.spawn("player");let e=w.get_mut(id).unwrap();e.transform=Some(Transform::default());e.body=Some(Body::default());PhysicsWorld{config:PhysicsConfig::default()}.step(&mut w,1.0/60.0);assert!(w.get(id).unwrap().transform.as_ref().unwrap().velocity.y<0.0);}
 #[test] fn aabb_overlap(){let a=Aabb{min:Vec3::default(),max:Vec3{x:1.0,y:1.0,z:1.0}};assert!(a.intersects(&a));}
 #[test] fn mission_progress(){let mut m=Mission{id:"intro".into(),objectives:vec![Objective{id:"walk".into(),target:2,progress:0}]};m.advance("walk",2);assert!(m.is_complete());}
 #[test] fn budget_never_exceeds_stable_half_capacity(){let req=vec![BudgetRequest{id:"render".into(),weight:3.0,minimum:0.1,priority:5},BudgetRequest{id:"core".into(),weight:1.0,minimum:0.1,priority:10}];let p=allocate_budget(1.0,0.5,&req);assert!((p.total-0.5).abs()<0.0001);assert!((p.allocations.values().sum::<f32>()-0.5).abs()<0.0001);}
 #[test] fn runtime_advances_fixed_physics(){let mut r=NativeRuntime::default();let id=r.world.spawn("test");let e=r.world.get_mut(id).unwrap();e.transform=Some(Transform::default());e.body=Some(Body::default());r.advance(1.0/60.0);assert_eq!(r.clock.tick,1);assert!(r.world.get(id).unwrap().transform.as_ref().unwrap().velocity.y<0.0);}
 #[test] fn asset_paths_cannot_escape_package(){let mut m=AssetManifest::default();assert!(m.register(AssetRecord{id:"x".into(),relative_path:"../../secret".into(),sha256:"".into(),bytes:0}).is_err());}
}
