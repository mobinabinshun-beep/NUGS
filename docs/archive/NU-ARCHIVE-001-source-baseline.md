# NU-ARCHIVE-001 — Baseline source snapshot

- Archive ID: `NU-ARCHIVE-001`
- Baseline commit: `c6e9486ec7080e63694c59698c19a7ae4ca4fc7c`
- Branch: `mission/world-experience-001`
- Capture: verbatim UTF-8 source; no normalization or edits.
- Coverage: all executable source/config/test assets, continued in this same file in the next archive append.
- Important: this in-repository copy is not an independent disaster-recovery backup.

## Manifest (part 1)

| Path | Original blob SHA | Characters |
|---|---|---:|
| `.github/workflows/native-core.yml` | `1f61bf7d4fe12b50ab5bf5a38d5a885b499009ad` | 2614 |
| `index.html` | `e67127f90cac5204f0fe433e070dd8b1e99b5d54` | 3872 |
| `native/Cargo.lock` | `7963d1f8a4eaa3df360ac2104c35fa4b6d3829dc` | 158 |
| `native/Cargo.toml` | `b264be60e0a6d2ef5872733f59aba9cafa1584c9` | 236 |
| `native/src/lib.rs` | `a4d185dda15aa9842053202a85fcd11a48a6d496` | 10972 |
| `native/src/lighting.rs` | `1c9e78d7dcc273c0205df1df96e10a589bc91d83` | 6446 |
| `src/atmosphere/atmosphere-engine.js` | `6bff339d55ed8bf074abb4812bd0293c7e2fbe96` | 13733 |
| `src/atmosphere/atmosphere.css` | `64c198331826a6c8d5ee0b91db4e79836b0a9d11` | 2938 |
| `src/celestial/celestial-engine.js` | `8897ac28a9925e229f2cc18884fe18449918284e` | 6476 |
| `src/celestial/celestial-layer-preview.svg` | `171019e5c20c9d33718f0ba3d3cb0b48ed89b825` | 105380 |
| `src/celestial/celestial.css` | `4a426e9202b3c60e86dc0a98065e1b8ff4227892` | 832 |
| `src/core/nu-game-kernel.js` | `b74ca9dcf0c65c9e599a4cd1e6a5aaea483e209f` | 9077 |
| `src/engines/nu-anaglyph-engine.js` | `5e7d8012eacd238684ec30ff2a7470545acdc47d` | 1187 |
| `src/engines/nu-audio-engine.js` | `fa0ba42563cf2538ac2f2e6f505852253eef3d63` | 1296 |
| `src/engines/nu-graphics-engine.js` | `0050c8451010d254c903d51e02ffcf1d0ba9f76d` | 1557 |
| `src/engines/nu-interaction-engine.js` | `d57cf9b58d005b45f3bc4c41d43e73da8159c445` | 1832 |
| `src/engines/nu-lighting-engine.js` | `f805c46191fe0ed61b81291ab66bc902c4be0c7b` | 11087 |

## Verbatim source records (part 1)

### .github/workflows/native-core.yml

- Original blob: `1f61bf7d4fe12b50ab5bf5a38d5a885b499009ad`

```yaml
name: N.U Native Core
on:
  push:
    paths:
      - "native/**"
      - "src/**/*.js"
      - "src/celestial/**/*.svg"
      - "index.html"
      - "tests/**"
      - ".github/workflows/native-core.yml"
  pull_request:
    paths:
      - "native/**"
      - "src/celestial/**/*.svg"
      - ".github/workflows/native-core.yml"
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dtolnay/rust-toolchain@stable
      - name: Check JavaScript runtime syntax
        run: |
          node --check src/core/nu-game-kernel.js
          node --check src/runtime/nu-resource-manager.js
          node --check src/runtime/nu-engine-hub.js
          node --check src/runtime/nu-language-engine.js
          node --check src/platform/nu-platform-adapter.js
          node --check src/engines/nu-vr-engine.js
          node --check src/engines/nu-stereo-engine.js
          node --check src/engines/nu-anaglyph-engine.js
          node --check src/engines/nu-audio-engine.js
          node --check src/engines/nu-graphics-engine.js
          node --check src/engines/nu-interaction-engine.js
          node --check src/engines/nu-lighting-engine.js
          node tests/nu-lighting-engine.test.js
          node -e "const fs=require('fs');const s=fs.readFileSync('index.html','utf8');const m=s.match(/<script>([\\s\\S]*?)<\\/script>/);if(!m)process.exit(1);fs.writeFileSync('/tmp/nugs-inline.js',m[1]);"
          node --check /tmp/nugs-inline.js
      - name: Validate celestial preview XML
        run: |
          python - <<'PY'
          import xml.etree.ElementTree as ET
          path = "src/celestial/celestial-layer-preview.svg"
          root = ET.parse(path).getroot()
          assert root.tag.endswith("svg"), "Root element must be SVG"
          ns = {"nu": "urn:nu:engine:celestial:7"}
          engine = root.find(".//nu:nu-engine", ns)
          assert engine is not None, "Missing NU-CE-001 metadata"
          assert engine.get("id") == "NU-CE-001"
          assert engine.get("horizontal-span-deg") == "360"
          assert engine.get("vertical-span-deg") == "180"
          camera = root.find(".//nu:camera", ns)
          assert camera is not None and camera.get("forward-axis") == "-Z"
          assert root.find(".//*[@id='nu-ce-sky-hemisphere']") is not None
          print("Celestial SVG XML and core metadata: PASS")
          PY
      - name: Run native core tests
        working-directory: native
        run: cargo test --locked
      - name: Build release library
        working-directory: native
        run: cargo build --release --locked
```

### index.html

- Original blob: `e67127f90cac5204f0fe433e070dd8b1e99b5d54`

```html
<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">
  <meta name="color-scheme" content="dark">
  <title>N.U</title>
  <link rel="stylesheet" href="./src/atmosphere/atmosphere.css">
  <link rel="stylesheet" href="./src/celestial/celestial.css">
  <link rel="stylesheet" href="./src/runtime/nu-scene-experience.css">
  <style>
    html,body{width:100%;height:100%;margin:0;padding:0;overflow:hidden;background:#000}
    body{min-height:100vh}
  </style>
</head>
<body>
<script src="./src/runtime/nu-resource-manager.js"></script>
<script src="./src/runtime/nu-engine-hub.js"></script>
<script src="./src/runtime/nu-language-engine.js"></script>
<script src="./src/world/nu-time-engine.js"></script>
<script src="./src/world/nu-earth-engine.js"></script>
<script src="./src/core/nu-game-kernel.js"></script>
<script src="./src/platform/nu-platform-adapter.js"></script>
<script src="./src/engines/nu-vr-engine.js"></script>
<script src="./src/engines/nu-stereo-engine.js"></script>
<script src="./src/engines/nu-anaglyph-engine.js"></script>
<script src="./src/engines/nu-audio-engine.js"></script>
<script src="./src/engines/nu-graphics-engine.js"></script>
<script src="./src/engines/nu-interaction-engine.js"></script>
<script src="./src/engines/nu-lighting-engine.js"></script>
<script src="./src/atmosphere/atmosphere-engine.js"></script>
<script src="./src/celestial/celestial-engine.js"></script>
<script src="./src/runtime/nu-scene-experience.js"></script>
<script>
(async function bootNU(){
  "use strict";
  const manager=window.NUResourceManager;
  const hub=window.NUEngineHub;
  const language=window.NULanguageEngine;
  language.start();
  language.setLanguage("en");
  hub.register("language",language,{weight:2,min:0,priority:70});
  hub.register("world-time",window.NUTimeEngine,{weight:1,min:0,priority:95});
  hub.register("earth-environment",window.NUEarthEngine,{weight:5,min:0,priority:62});
  hub.register("game-kernel",{
    start:()=>{window.NUGameKernel.simulation.start();return window.NUGameKernel;},
    stop:()=>window.NUGameKernel.simulation.pause(),
    setBudget:()=>{}
  },{weight:20,min:0,priority:100,resourceManaged:false});
  hub.register("vr",window.NUVREngine,{weight:8,min:0,priority:65});
  hub.register("stereo",window.NUStereoEngine,{weight:5,min:0,priority:45});
  hub.register("anaglyph",window.NUAnaglyphEngine,{weight:3,min:0,priority:25});
  hub.register("audio",window.NUAudioEngine,{weight:8,min:0,priority:55});
  hub.register("graphics",window.NUGraphicsEngine,{weight:12,min:0,priority:80});
  hub.register("interaction",window.NUInteractionEngine,{weight:8,min:0,priority:85});
  hub.register("lighting",window.NULightingEngine,{weight:12,min:0,priority:78});
  hub.register("atmosphere",{
    start:()=>window.NUAtmosphere.start(manager,{profile:"A00"}),
    stop:()=>window.NUAtmosphere.destroy(),
    setBudget:budget=>{window.NUAtmosphere.budget=budget;window.NUAtmosphere.refresh();}
  },{weight:15,min:0,priority:60,resourceManaged:false});
  hub.register("celestial",{
    start:()=>window.NUCelestial.start(manager),
    stop:()=>window.NUCelestial.destroy(),
    setBudget:()=>window.NUCelestial.refreshQuality()
  },{weight:5,min:0,priority:52,resourceManaged:false});
  hub.register("scene-experience",window.NUSceneExperience,{weight:10,min:0,priority:88});
  await manager.calibrate();
  await hub.startAll();
  window.NU_RUNTIME_READY=true;
  window.dispatchEvent(new CustomEvent("nu:runtime-ready",{detail:{version:"0.2.0",mode:"blank-first-contact",offlineCapableCore:true}}));
})().catch(error=>{
  window.NU_RUNTIME_ERROR=String(error);
  window.dispatchEvent(new CustomEvent("nu:runtime-error",{detail:{message:String(error)}}));
});
</script>
</body>
</html>
```

### native/Cargo.lock

- Original blob: `7963d1f8a4eaa3df360ac2104c35fa4b6d3829dc`

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "nu-native-core"
version = "0.1.0"
```

### native/Cargo.toml

- Original blob: `b264be60e0a6d2ef5872733f59aba9cafa1584c9`

```toml
[package]
name = "nu-native-core"
version = "0.1.0"
edition = "2021"
license = "MIT"
description = "Dependency-free native foundation for the N.U game runtime"

[lib]
name = "nu_native_core"
path = "src/lib.rs"

[features]
default = []
```

### native/src/lib.rs

- Original blob: `a4d185dda15aa9842053202a85fcd11a48a6d496`

```rust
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
```

### native/src/lighting.rs

- Original blob: `1c9e78d7dcc273c0205df1df96e10a589bc91d83`

```rust
//! N.U native lighting policy core.
//! Renderer-agnostic, deterministic and dependency-free. GPU backends consume LightPacket.
use std::collections::BTreeMap;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum LightKind { Directional, Point, Spot, Hemisphere, Area }

#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Rgb { pub r:f32, pub g:f32, pub b:f32 }
#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Vec3 { pub x:f32, pub y:f32, pub z:f32 }
impl Vec3 { fn distance_squared(self, rhs:Self)->f32 { let x=self.x-rhs.x;let y=self.y-rhs.y;let z=self.z-rhs.z;x*x+y*y+z*z } }

#[derive(Clone, Debug, PartialEq)]
pub struct Light {
    pub id:String, pub kind:LightKind, pub enabled:bool, pub position:Vec3, pub direction:Vec3,
    pub color:Rgb, pub intensity:f32, pub range:f32, pub decay:f32, pub priority:i32,
    pub layer_mask:u32, pub casts_shadow:bool, pub shadow_resolution:u16, pub shadow_bias:f32,
}
impl Light {
    pub fn validate(&self)->Result<(), &'static str> {
        if self.id.is_empty(){return Err("light id cannot be empty")}
        if !self.intensity.is_finite()||self.intensity<0.0{return Err("intensity must be finite and non-negative")}
        if !self.range.is_finite()||self.range<=0.0{return Err("range must be finite and positive")}
        if !self.decay.is_finite()||self.decay<0.0{return Err("decay must be finite and non-negative")}
        if ![self.color.r,self.color.g,self.color.b,self.position.x,self.position.y,self.position.z,self.direction.x,self.direction.y,self.direction.z,self.shadow_bias].iter().all(|v|v.is_finite()){return Err("light vectors and color must be finite")}
        Ok(())
    }
    fn score(&self,camera:Vec3)->f32 {
        if matches!(self.kind,LightKind::Directional|LightKind::Hemisphere){return 1.0e12+self.priority as f32*1.0e6+self.intensity}
        let d=self.position.distance_squared(camera).sqrt();
        let edge=(1.0-(d/self.range).powi(4)).max(0.0).powi(2);
        self.priority as f32*1.0e6+self.intensity*edge/(1.0+d*d/self.range.max(1.0).powi(2))*1.0e3
    }
}
#[derive(Clone, Debug, PartialEq)]
pub struct ShadowSlot { pub light_id:String, pub slot:u16, pub resolution:u16, pub bias:f32 }
#[derive(Clone, Debug, PartialEq)]
pub struct LightPacket { pub ambient:Rgb, pub exposure:f32, pub lights:Vec<Light>, pub shadows:Vec<ShadowSlot> }
#[derive(Clone, Copy, Debug)]
pub struct LightingConfig { pub max_lights:usize, pub max_directional:usize, pub max_shadowed:usize, pub shadow_budget:usize, pub min_budget:f32, pub shadow_budget_scale:f32 }
impl Default for LightingConfig { fn default()->Self {Self{max_lights:256,max_directional:4,max_shadowed:8,shadow_budget:8,min_budget:0.002,shadow_budget_scale:64.0}} }

pub struct LightingEngine { lights:BTreeMap<String,Light>, pub config:LightingConfig, pub budget:f32, pub ambient:Rgb, pub exposure:f32 }
impl LightingEngine {
    pub fn new(config:LightingConfig)->Self {Self{lights:BTreeMap::new(),config,budget:0.0,ambient:Rgb{r:0.025,g:0.025,b:0.025},exposure:1.0}}
    pub fn set_budget(&mut self,value:f32)->Result<(), &'static str>{if !value.is_finite()||value<0.0{return Err("budget must be finite and non-negative")}self.budget=value.min(1.0);Ok(())}
    pub fn add_light(&mut self,light:Light)->Result<(), &'static str>{light.validate()?;if !self.lights.contains_key(&light.id)&&self.lights.len()>=self.config.max_lights{return Err("maximum light count reached")}self.lights.insert(light.id.clone(),light);Ok(())}
    pub fn remove_light(&mut self,id:&str)->bool{self.lights.remove(id).is_some()}
    pub fn get_light(&self,id:&str)->Option<&Light>{self.lights.get(id)}
    pub fn len(&self)->usize{self.lights.len()}
    pub fn is_empty(&self)->bool{self.lights.is_empty()}
    pub fn select(&self,camera:Vec3,layer_mask:u32)->LightPacket {
        let mut active:Vec<&Light>=self.lights.values().filter(|l|l.enabled&&(l.layer_mask&layer_mask)!=0).collect();
        active.sort_by(|a,b|b.score(camera).total_cmp(&a.score(camera)).then_with(||a.id.cmp(&b.id)));
        let cap=if self.budget<self.config.min_budget{0}else{((self.config.max_lights as f32*(self.budget/0.12).clamp(0.0,1.0)).floor() as usize).max(1).min(self.config.max_lights)};
        let mut dirs=0usize;
        let selected:Vec<Light>=active.into_iter().filter(|l|{if l.kind==LightKind::Directional{dirs+=1;dirs<=self.config.max_directional}else{true}}).take(cap).cloned().collect();
        let shadow_cap=self.config.max_shadowed.min(self.config.shadow_budget).min((self.budget*self.config.shadow_budget_scale).floor() as usize);
        let mut shadow_candidates:Vec<&Light>=selected.iter().filter(|l|l.casts_shadow).collect();
        shadow_candidates.sort_by(|a,b|b.score(camera).total_cmp(&a.score(camera)).then_with(||a.id.cmp(&b.id)));
        let shadows=shadow_candidates.into_iter().take(shadow_cap).enumerate().map(|(slot,l)|ShadowSlot{light_id:l.id.clone(),slot:slot as u16,resolution:l.shadow_resolution.clamp(128,4096).next_power_of_two().min(4096),bias:l.shadow_bias}).collect();
        LightPacket{ambient:self.ambient,exposure:self.exposure.clamp(0.0,16.0),lights:selected,shadows}
    }
}
impl Default for LightingEngine { fn default()->Self{Self::new(LightingConfig::default())} }

#[cfg(test)]
mod tests {
 use super::*;
 fn point(id:&str,x:f32)->Light {Light{id:id.into(),kind:LightKind::Point,enabled:true,position:Vec3{x,y:0.0,z:0.0},direction:Vec3::default(),color:Rgb{r:1.0,g:1.0,b:1.0},intensity:2.0,range:20.0,decay:2.0,priority:0,layer_mask:u32::MAX,casts_shadow:true,shadow_resolution:512,shadow_bias:0.001}}
 #[test] fn budget_zero_disables_light_work(){let mut e=LightingEngine::default();e.add_light(point("p",0.0)).unwrap();let p=e.select(Vec3::default(),u32::MAX);assert!(p.lights.is_empty());}
 #[test] fn deterministic_selection_prefers_near_and_stable_id(){let mut e=LightingEngine::default();e.config.max_lights=1;e.set_budget(0.12).unwrap();e.add_light(point("z",2.0)).unwrap();e.add_light(point("a",2.0)).unwrap();let p=e.select(Vec3::default(),u32::MAX);assert_eq!(p.lights[0].id,"a");}
 #[test] fn shadow_work_obeys_budget(){let mut e=LightingEngine::default();e.set_budget(0.015).unwrap();e.add_light(point("a",0.0)).unwrap();let p=e.select(Vec3::default(),u32::MAX);assert!(p.shadows.len()<=((0.015_f32*64.0).floor() as usize));}
 #[test] fn rejects_invalid_light_values(){let mut l=point("bad",0.0);l.intensity=f32::NAN;assert!(l.validate().is_err());}
}
```

### src/atmosphere/atmosphere-engine.js

- Original blob: `6bff339d55ed8bf074abb4812bd0293c7e2fbe96`

```javascript
/* N.U Atmospheric Foundation Engine V6.3.0
 * Ten-layer SVG atmosphere renderer; controlled by NUResourceManager.
 * No celestial objects or visible light sources are rendered.
 */
(function(root){
  "use strict";
  const NS="http://www.w3.org/2000/svg";
  const PROFILES={
    A00:{top:"#071321",mid:"#18334c",bottom:"#526a7c",far:.30,midCloud:.52,near:.34,haze:.20,shadow:.32,weather:"clear"},
    A01:{top:"#17283a",mid:"#344b60",bottom:"#71808a",far:.20,midCloud:.30,near:.12,haze:.12,shadow:.16,weather:"clear"},
    A02:{top:"#030914",mid:"#10243a",bottom:"#354b62",far:.44,midCloud:.66,near:.46,haze:.12,shadow:.52,weather:"clear"},
    A03:{top:"#526d83",mid:"#9aaeb9",bottom:"#d2c9b7",far:.16,midCloud:.24,near:.12,haze:.32,shadow:.08,weather:"clear"},
    A04:{top:"#344657",mid:"#667783",bottom:"#a2a9a7",far:.52,midCloud:.72,near:.38,haze:.26,shadow:.28,weather:"overcast"},
    A05:{top:"#111a29",mid:"#293646",bottom:"#58616a",far:.62,midCloud:.82,near:.56,haze:.18,shadow:.68,weather:"storm"},
    A06:{top:"#526879",mid:"#879da7",bottom:"#c0c6c2",far:.12,midCloud:.18,near:.08,haze:.62,shadow:.06,weather:"mist"},
    A07:{top:"#020712",mid:"#09182b",bottom:"#1c3046",far:.24,midCloud:.30,near:.18,haze:.08,shadow:.48,weather:"clear"},
    A08:{top:"#263443",mid:"#526575",bottom:"#89969b",far:.32,midCloud:.46,near:.22,haze:.18,shadow:.30,weather:"overcast"},
    A09:{top:"#101e2e",mid:"#24394c",bottom:"#40576a",far:.08,midCloud:.08,near:.02,haze:.08,shadow:.10,weather:"clear"}
  };
  const QUALITY={
    1:{texture:0,far:.55,mid:.55,near:0,blur:2.8,drift:0},
    2:{texture:.08,far:.62,mid:.62,near:.08,blur:2.5,drift:0},
    3:{texture:.12,far:.70,mid:.70,near:.12,blur:2.2,drift:0},
    4:{texture:.16,far:.76,mid:.76,near:.16,blur:1.9,drift:240},
    5:{texture:.20,far:.82,mid:.82,near:.20,blur:1.6,drift:220},
    6:{texture:.24,far:.88,mid:.88,near:.24,blur:1.3,drift:200},
    7:{texture:.28,far:.94,mid:.94,near:.28,blur:1.1,drift:180},
    8:{texture:.32,far:1,mid:1,near:.32,blur:.9,drift:160},
    9:{texture:.36,far:1,mid:1,near:.36,blur:.7,drift:145},
    10:{texture:.40,far:1,mid:1,near:.40,blur:.5,drift:130}
  };
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const svgMarkup=`
  <svg xmlns="${NS}" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" role="presentation" aria-hidden="true">
    <defs>
      <linearGradient id="nu-sky" x1="0" y1="0" x2="0" y2="1"><stop id="nu-stop-top" offset="0"/><stop id="nu-stop-mid" offset=".56"/><stop id="nu-stop-bottom" offset="1"/></linearGradient>
      <linearGradient id="nu-depth" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".55" stop-color="#071321" stop-opacity=".02"/><stop offset="1" stop-color="#071321" stop-opacity=".42"/></linearGradient>
      <linearGradient id="nu-haze" x2="0" y2="1"><stop offset="0" stop-color="#d5e0e5" stop-opacity="0"/><stop offset="1" stop-color="#d5e0e5" stop-opacity=".72"/></linearGradient>
      <filter id="nu-soft" x="-15%" y="-30%" width="130%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="nu-cloud-blur"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="nu-grain"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .10"/></feComponentTransfer></filter>
      <!-- Seamless 360-degree equirectangular cloud tile: left/right edges share identical contours. -->
      <pattern id="nu-cloud-tile" patternUnits="userSpaceOnUse" width="3840" height="1080">
        <rect width="1920" height="1080" fill="transparent"/>
        <path d="M0 390 C240 330 420 410 640 360 S1040 410 1280 355 S1680 405 1920 390 L1920 570 C1680 550 1500 590 1280 560 S880 590 640 560 S240 590 0 570Z" fill="#c1d0d6" opacity=".30" filter="url(#nu-soft)"/>
        <path d="M0 550 C220 480 420 570 640 510 S1040 570 1280 510 S1700 570 1920 530 L1920 740 C1680 700 1500 760 1280 720 S880 760 640 720 S220 760 0 730Z" fill="#d0d8dc" opacity=".30" filter="url(#nu-soft)"/>
        <path d="M0 740 C240 680 420 760 640 710 S1040 770 1280 710 S1680 760 1920 740 L1920 940 C1680 900 1500 950 1280 920 S880 950 640 920 S240 950 0 930Z" fill="#dce3e5" opacity=".18" filter="url(#nu-soft)"/>
        <path d="M0 470 C240 430 420 490 640 450 S1040 490 1280 450 S1680 490 1920 470" fill="none" stroke="#e1e8ed" stroke-width="42" stroke-opacity=".055" filter="url(#nu-soft)"/>
        <!-- Second distinct 180-degree sector: avoid a 1920-unit repeating cloud tile that made yaw look stationary. -->
        <path d="M1920 390 C2160 330 2340 410 2560 360 S2960 410 3200 355 S3600 405 3840 390 L3840 570 C3600 550 3420 590 3200 560 S2800 590 2560 560 S2160 590 1920 570Z" fill="#c1d0d6" opacity=".24" filter="url(#nu-soft)"/>
        <path d="M1920 550 C2140 480 2340 570 2560 510 S2960 570 3200 510 S3620 570 3840 530 L3840 740 C3600 700 3420 760 3200 720 S2800 760 2560 720 S2140 760 1920 730Z" fill="#d0d8dc" opacity=".25" filter="url(#nu-soft)"/>
        <path d="M1920 740 C2160 680 2340 760 2560 710 S2960 770 3200 710 S3600 760 3840 740 L3840 940 C3600 900 3420 950 3200 920 S2800 950 2560 920 S2160 950 1920 930Z" fill="#dce3e5" opacity=".16" filter="url(#nu-soft)"/>
        <path d="M1920 470 C2160 430 2340 490 2560 450 S2960 490 3200 450 S3600 490 3840 470" fill="none" stroke="#e1e8ed" stroke-width="42" stroke-opacity=".045" filter="url(#nu-soft)"/>
      </pattern>
    </defs>
    <g id="L01" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-sky)"/></g>
    <g id="L02" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-depth)"/></g>
    <g id="L03" class="nu-layer"><rect width="1920" height="1080" fill="#8299ae" opacity=".08" filter="url(#nu-soft)"/></g>
    <g id="L04" class="nu-layer nu-cloud-far"><g class="nu-panorama"><rect x="0" y="0" width="3840" height="1080" fill="url(#nu-cloud-tile)"/></g></g>
    <g id="L05" class="nu-layer nu-cloud-mid"><g class="nu-panorama nu-panorama-reverse"><rect x="0" y="0" width="3840" height="1080" fill="url(#nu-cloud-tile)" transform="translate(0 90)" opacity=".72"/></g></g>
    <g id="L06" class="nu-layer nu-cloud-near"><path d="M-80 820 Q140 680 340 790 Q540 660 760 790 Q960 670 1160 790 Q1370 660 1580 790 Q1780 680 2000 800 L2000 1120 H-80Z" fill="#dce3e5" opacity=".16" filter="url(#nu-soft)"/></g>
    <g id="L07" class="nu-layer"><rect width="1920" height="1080" fill="#020914" opacity=".32" id="nu-shadow"/></g>
    <g id="L08" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-haze)" id="nu-haze-layer" opacity=".2"/></g>
    <g id="L09" class="nu-layer nu-texture" opacity=".20"><rect width="1920" height="1080" filter="url(#nu-grain)" opacity=".32"/></g>
    <g id="L10" class="nu-layer"><rect width="1920" height="1080" fill="none" stroke="#020812" stroke-width="100" opacity=".10"/></g>
    <!-- Celestial layer intentionally absent: no sun, moon, stars, planets or visible light source. -->
  </svg>`
  class NUAtmosphereEngine{
    constructor(options){
      this.options=Object.assign({profile:"A00",quality:null,motion:"auto",role:"default"},options||{});
      this.root=null;this.svg=null;this.panorama=null;this.manager=null;this.budget=0;this.listeners=[];this.started=false;
      this.profileName="A00";this.quality=7;this.destroyed=false;this.cameraYawDeg=0;this.cameraPitchDeg=0;
    }
    resolve(context){
      const c=Object.assign({},this.options,context||{});
      const profile=PROFILES[c.profile]?c.profile:(c.role==="content"?"A01":c.role==="cinematic"?"A02":c.role==="landing"?"A00":"A00");
      const env=this.manager&&this.manager.getProfile()?this.manager.getProfile().environment:{};
      const budget=Number.isFinite(this.budget)?this.budget:0;
      const budgetQuality=clamp(Math.round(1+(budget/.075)*6),1,10);
      const quality=clamp(Math.round(c.quality==null?budgetQuality:Number(c.quality)||budgetQuality),1,10);
      const reduced=!!(env&&env.reducedMotion)||c.motion==="off"||(c.motion==="auto"&&root.matchMedia&&root.matchMedia("(prefers-reduced-motion: reduce)").matches);
      return {profile,quality,motion:reduced?"off":"on",weather:c.weather||PROFILES[profile].weather,celestialObjects:false};
    }
    apply(config){
      if(!this.root)return;
      const p=PROFILES[config.profile],q=QUALITY[config.quality];
      this.profileName=config.profile;this.quality=config.quality;
      this.root.dataset.profile=config.profile;
      this.root.dataset.quality=String(config.quality);
      this.root.dataset.motion=config.motion;
      this.root.dataset.weather=config.weather;
      const stops=this.root.querySelectorAll("#nu-stop-top,#nu-stop-mid,#nu-stop-bottom");
      [p.top,p.mid,p.bottom].forEach((color,i)=>stops[i].setAttribute("stop-color",color));
      this.root.style.setProperty("--nu-far",String(p.far*q.far));
      this.root.style.setProperty("--nu-mid",String(p.midCloud*q.mid));
      this.root.style.setProperty("--nu-near",String(p.near*q.near));
      this.root.style.setProperty("--nu-weather",p.weather==="clear"?"0":String(p.haze));
      this.root.style.setProperty("--nu-drift",q.drift+"s");
      this.root.querySelector("#nu-shadow").setAttribute("opacity",String(p.shadow));
      this.root.querySelector("#nu-haze-layer").setAttribute("opacity",String(p.haze));
      this.root.querySelector("#L03").setAttribute("opacity",String(p.haze));
      const blur=this.root.querySelector("#nu-cloud-blur feGaussianBlur");
      blur.setAttribute("stdDeviation",String(q.blur));
    }
    start(manager,options){
      if(this.started)return this;
      this.manager=manager||root.NUResourceManager;
      Object.assign(this.options,options||{});
      this.root=root.document.createElement("div");
      this.root.id="nu-atmosphere-root";
      this.root.setAttribute("aria-hidden","true");
      this.root.innerHTML=svgMarkup;
      this.svg=this.root.querySelector("svg");
      this.preparePanorama();
      root.document.body.prepend(this.root);
      this.applyCamera();
      if(this.manager){
        this.manager.registerSubsystem("sky",{weight:15,min:0,priority:60,onBudget:(budget)=>{this.budget=budget;this.refresh();}});
        this.listeners.push(this.manager.on("network",()=>this.refresh()));
        this.listeners.push(this.manager.on("budget",()=>{const sub=this.manager.getSubsystem("sky");if(sub){this.budget=sub.budget;this.refresh();}}));
        this.listeners.push(this.manager.on("visibility",e=>{if(this.root)this.root.dataset.paused=String(!!e.hidden);}));
        const env=this.manager.getProfile()&&this.manager.getProfile().environment;
        if(env&&env.reducedMotion)this.options.motion="off";
      }
      this.refresh();
      if(root.matchMedia){
        const media=root.matchMedia("(prefers-reduced-motion: reduce)");
        const handler=()=>{this.options.motion="auto";this.refresh();};
        if(media.addEventListener){media.addEventListener("change",handler);this.listeners.push(()=>media.removeEventListener("change",handler));}
      }
      this.started=true;
      return this;
    }
    preparePanorama(){
      if(!this.svg||this.panorama)return;
      const layers=Array.from(this.svg.children).filter(node=>node.classList&&node.classList.contains("nu-layer"));
      if(!layers.length)return;
      const wrap=this.svg.ownerDocument.createElementNS(NS,"g");
      wrap.setAttribute("id","nu-atmosphere-panorama");
      this.svg.insertBefore(wrap,layers[0]);
      const stripIds=node=>{
        node.removeAttribute("id");
        node.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
      };
      layers.forEach(layer=>{
        const left=layer.cloneNode(true),right=layer.cloneNode(true);
        stripIds(left);stripIds(right);
        left.setAttribute("transform","translate(-1920 0)");
        layer.setAttribute("transform","translate(0 0)");
        right.setAttribute("transform","translate(1920 0)");
        wrap.append(left,layer,right);
      });
      this.panorama=wrap;
    }
    setCamera(camera){
      const yaw=Number(camera&&camera.yawDeg),pitch=Number(camera&&camera.pitchDeg);
      if(Number.isFinite(yaw))this.cameraYawDeg=((yaw%360)+360)%360;
      if(Number.isFinite(pitch))this.cameraPitchDeg=clamp(pitch,-89,89);
      this.applyCamera();
      return this.getStatus();
    }
    applyCamera(){
      if(!this.root||!this.svg)return;
      const offset=this.cameraYawDeg/360*1920;
      const vertical=-(this.cameraPitchDeg/180*1080);
      this.svg.setAttribute("viewBox",offset+" "+vertical+" 1920 1080");
      this.root.dataset.cameraYaw=String(this.cameraYawDeg);
      this.root.dataset.cameraPitch=String(this.cameraPitchDeg);
    }
    refresh(context){this.apply(this.resolve(context));}
    setProfile(profile){if(PROFILES[profile]){this.options.profile=profile;this.refresh();}}
    setQuality(level){this.options.quality=clamp(Math.round(Number(level)||7),1,10);this.refresh();}
    destroy(){
      this.listeners.forEach(fn=>{try{fn();}catch(_){}});this.listeners=[];
      if(this.manager)this.manager.unregisterSubsystem("sky");
      if(this.root)this.root.remove();
      this.root=null;this.svg=null;this.panorama=null;this.started=false;this.destroyed=true;this.budget=0;
    }
    getStatus(){return {version:"6.3.0",cameraYawDeg:this.cameraYawDeg,cameraPitchDeg:this.cameraPitchDeg,projection:"equirectangular-360x180",profile:this.profileName,quality:this.quality,layers:10,celestialObjects:false,budget:this.budget};}
  }
  root.NUAtmosphereEngine=NUAtmosphereEngine;
  root.NUAtmosphere=root.NUAtmosphere||new NUAtmosphereEngine();
})(typeof window!=="undefined"?window:globalThis);
```

### src/atmosphere/atmosphere.css

- Original blob: `64c198331826a6c8d5ee0b91db4e79836b0a9d11`

```css
/* N.U Atmospheric Foundation Engine V6.2 — shared 360×180 camera panorama */
#nu-atmosphere-root{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:0;overflow:hidden;pointer-events:none;background:#071321;isolation:isolate;contain:strict}
#nu-atmosphere-root svg{display:block;width:100%;height:100%;min-width:100%;min-height:100%;overflow:hidden}
#nu-atmosphere-root .nu-layer{transition:opacity 900ms ease}
#nu-atmosphere-root .nu-cloud-far{opacity:var(--nu-far,.30)}
#nu-atmosphere-root .nu-cloud-mid{opacity:var(--nu-mid,.52)}
#nu-atmosphere-root .nu-cloud-near{opacity:var(--nu-near,.34)}
#nu-atmosphere-root .nu-panorama{width:200%;animation:nu-360-wrap var(--nu-drift,240s) linear infinite}
#nu-atmosphere-root .nu-panorama-reverse{animation-name:nu-360-wrap-reverse}
#nu-atmosphere-root[data-paused="true"] .nu-panorama{animation-play-state:paused!important}
#nu-atmosphere-root[data-motion="off"] .nu-panorama{animation:none!important;transform:translateX(-25%)}
#nu-atmosphere-root[data-quality="1"] .nu-texture{display:none}
#nu-atmosphere-root[data-quality="2"] .nu-texture{opacity:.08}
#nu-atmosphere-root[data-quality="3"] .nu-texture{opacity:.12}
#nu-atmosphere-root[data-quality="4"] .nu-texture{opacity:.16}
#nu-atmosphere-root[data-quality="5"] .nu-texture{opacity:.20}
#nu-atmosphere-root[data-quality="6"] .nu-texture{opacity:.24}
#nu-atmosphere-root[data-quality="7"] .nu-texture{opacity:.28}
#nu-atmosphere-root[data-quality="8"] .nu-texture{opacity:.32}
#nu-atmosphere-root[data-quality="9"] .nu-texture{opacity:.36}
#nu-atmosphere-root[data-quality="10"] .nu-texture{opacity:.40}
#nu-atmosphere-root[data-quality="1"] .nu-cloud-near{display:none}
@keyframes nu-360-wrap{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes nu-360-wrap-reverse{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@media(prefers-reduced-motion:reduce){#nu-atmosphere-root .nu-panorama{animation:none!important;transform:translateX(-25%)}}
@media(max-width:640px){#nu-atmosphere-root .nu-panorama{animation-duration:300s}}

/* Atmosphere is visible under the approved interactive scene preview. */
#nu-atmosphere-root{visibility:visible}


/* Camera coupling: atmospheric depth layers follow the shared world yaw.
   translate is separate from transform so the existing slow cloud drift remains active. */
#nu-atmosphere-root .nu-cloud-far .nu-panorama{translate:var(--nu-camera-shift-far,0px) 0}
#nu-atmosphere-root .nu-cloud-mid .nu-panorama{translate:var(--nu-camera-shift-mid,0px) 0}
#nu-atmosphere-root .nu-cloud-near{translate:var(--nu-camera-shift-near,0px) 0}


/* Shared camera projection: the complete SVG panorama is moved by viewBox.
   Avoid a second cloud-only camera translation; cloud drift stays independent. */
#nu-atmosphere-root .nu-cloud-far .nu-panorama,
#nu-atmosphere-root .nu-cloud-mid .nu-panorama,
#nu-atmosphere-root .nu-cloud-near{translate:none!important}
```

### src/celestial/celestial-engine.js

- Original blob: `8897ac28a9925e229f2cc18884fe18449918284e`

```javascript
/* N.U Celestial Engine V8.6
 * Transparent first-person celestial overlay for NUAtmosphereEngine.
 * Preview artwork is not ephemeris data. No sky/cloud/haze ownership.
 */
(function(root){
  "use strict";
  const NS="http://www.w3.org/2000/svg";
  const WIDTH=1920, HEIGHT=1080, HALF=540;
  const DEFAULTS={x:0.5609,y:0,z:2.0,latitude:null,longitude:null,yawDeg:0,pitchDeg:0,rollDeg:0};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const norm=(v)=>((v%360)+360)%360;
  class NUCelestialEngine{
    constructor(options){
      this.options=Object.assign({},DEFAULTS,options||{});
      this.root=null;this.svg=null;this.manager=null;this.started=false;
      this.listeners=[];this.budget=0;this.destroyed=false;
    }
    async start(manager,options){
      if(this.started)return this;
      Object.assign(this.options,options||{});
      this.manager=manager||root.NUResourceManager||null;
      const response=await root.fetch("./src/celestial/celestial-layer-preview.svg",{cache:"no-cache"});
      if(!response.ok)throw new Error("NU celestial preview failed to load: "+response.status);
      const source=await response.text();
      const parsed=new root.DOMParser().parseFromString(source,"image/svg+xml");
      if(parsed.querySelector("parsererror"))throw new Error("NU celestial SVG is not valid XML");
      const svg=parsed.documentElement;
      if(svg.namespaceURI!==NS||svg.localName!=="svg")throw new Error("NU celestial asset must be an SVG document");
      this.root=root.document.createElement("div");
      this.root.id="nu-celestial-root";
      this.root.setAttribute("aria-hidden","true");
      this.root.dataset.engine="NUCelestialEngine";
      this.root.appendChild(root.document.importNode(svg,true));
      root.document.body.appendChild(this.root);
      this.svg=this.root.querySelector("svg");
      this.preparePanorama();
      if(this.manager){
        this.manager.registerSubsystem("celestial",{weight:5,min:0,priority:52,onBudget:b=>{this.budget=b;this.refreshQuality();}});
        this.listeners.push(this.manager.on("visibility",e=>{if(this.root)this.root.dataset.paused=String(!!e.hidden);}));
      }
      this.applyCamera();
      this.refreshQuality();
      this.started=true;
      return this;
    }
    preparePanorama(){
      const layer=this.svg.querySelector("#nu-celestial-layer");
      if(!layer)return;
      const parent=layer.parentNode;
      const wrap=this.svg.ownerDocument.createElementNS(NS,"g");
      wrap.id="nu-ce-panorama";
      parent.insertBefore(wrap,layer);
      const left=layer.cloneNode(true),right=layer.cloneNode(true);
      [left,layer,right].forEach((node,i)=>{
        if(i!==1){
          node.removeAttribute("id");
          node.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
        }
        node.setAttribute("data-panorama-copy",String(i-1));
        node.setAttribute("transform","translate("+((i-1)*WIDTH)+" 0)");
        wrap.appendChild(node);
      });
      this.panorama=wrap;
      this.polaris=this.svg.querySelectorAll('[data-object-type="reference-star"]');
    }
    setObserver(position){
      Object.assign(this.options,position||{});
      this.applyCamera();
      return this.getStatus();
    }
    setCamera(camera){
      Object.assign(this.options,camera||{});
      this.applyCamera();
      return this.getStatus();
    }
    applyCamera(){
      if(!this.svg)return;
      const o=this.options;
      const yaw=norm(Number(o.yawDeg)||0),pitch=clamp(Number(o.pitchDeg)||0,-89,89);
      const latitude=Number.isFinite(Number(o.latitude))&&o.latitude!==null?clamp(Number(o.latitude),-90,90):null;
      // Move the camera viewport through a three-tile panorama. This is more
      // reliable than translating the clipped celestial group itself.
      const offset=yaw/360*WIDTH;
      const viewY=-(pitch/180*HEIGHT);
      this.svg.setAttribute("viewBox",offset+" "+viewY+" "+WIDTH+" "+HEIGHT);
      if(this.root){this.root.dataset.cameraYaw=String(yaw);this.root.dataset.cameraPitch=String(pitch);}
      if(this.panorama)this.panorama.removeAttribute("transform");
      this.svg.querySelector("#nu-celestial-layer")?.setAttribute("data-camera-yaw-deg",String(yaw));
      this.svg.querySelector("#nu-celestial-layer")?.setAttribute("data-camera-pitch-deg",String(pitch));
      this.svg.querySelector("#nu-celestial-layer")?.setAttribute("data-camera-forward",yaw===0?"north":"rotated-from-north");
      if(latitude!==null){
        const y=HALF*(90-latitude)/90;
        this.svg.querySelectorAll('[data-object-type="reference-star"]').forEach(el=>{
          el.setAttribute("transform","translate(960 "+y+")");
          el.setAttribute("data-runtime-elevation-deg",String(latitude));
          el.setAttribute("data-position-mode","latitude-derived-preview");
          el.setAttribute("data-preview-only","true");
        });
      }
      this.svg.querySelectorAll('[data-position-mode="art-direction-preview"]').forEach(el=>{
        el.setAttribute("data-runtime-position","ephemeris-required");
      });
      this.svg.dataset.observerX=String(o.x);
      this.svg.dataset.observerY=String(o.y);
      this.svg.dataset.observerZ=String(o.z);
      this.svg.dataset.seaLevelY="0";
      this.svg.dataset.northAxis="-Z";
    }
    refreshQuality(){
      if(!this.root)return;
      const level=this.manager&&this.manager.getProfile?this.manager.getProfile().quality: null;
      const q=clamp(Math.round(Number(level)||7),1,10);
      this.root.dataset.quality=String(q);
      this.root.style.setProperty("--nu-ce-opacity",String(.55+q*.045));
    }
    getStatus(){
      return {version:"8.6",started:this.started,projection:"equirectangular-360x180",camera:"first-person",forward:"north",yawDeg:norm(Number(this.options.yawDeg)||0),pitchDeg:Number(this.options.pitchDeg)||0,observer:{x:this.options.x,y:this.options.y,z:this.options.z,seaLevelY:0},latitude:this.options.latitude,ephemeris:"not-implemented",previewOnly:true,budget:this.budget};
    }
    destroy(){
      this.listeners.forEach(fn=>{try{fn();}catch(_){}});this.listeners=[];
      if(this.manager)this.manager.unregisterSubsystem("celestial");
      if(this.root)this.root.remove();
      this.root=null;this.svg=null;this.panorama=null;this.started=false;this.destroyed=true;
    }
  }
  root.NUCelestialEngine=NUCelestialEngine;
  root.NUCelestial=root.NUCelestial||new NUCelestialEngine();
})(typeof window!=="undefined"?window:globalThis);
```

### src/celestial/celestial-layer-preview.svg

- Original blob: `171019e5c20c9d33718f0ba3d3cb0b48ed89b825`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"
 viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"
 role="img" aria-labelledby="nu-ce-title nu-ce-desc">
 <title id="nu-ce-title">N.U Celestial Layer — Natural Dark-Sky Panorama</title>
 <desc id="nu-ce-desc">A restrained, transparent 360-degree night-sky star field with a subtle Milky Way band and a north reference. No atmospheric sky, clouds, haze, horizon, or lighting are rendered here. Celestial coordinates remain a visual approximation until connected to the ephemeris and a real star catalogue.</desc>
 <metadata>
  <nu-engine xmlns="urn:nu:engine:celestial:9" id="NU-CE-009" version="9.0"
   status="catalog-ready-visual-foundation" projection="equirectangular"
   horizontal-span-deg="360" vertical-span-deg="180"
   render-contract="transparent-celestial-overlay" preview-hemisphere="upper">
   <coordinate-system axes="XYZ" handedness="right-handed" unit="meter"
    x-axis="east" y-axis="up" z-axis="south" north-direction="-Z"/>
   <camera type="first-person" default-forward="north" forward-axis="-Z"
    yaw-deg="0" pitch-deg="0" roll-deg="0" north-screen-x="960"/>
   <north-reference bearing="true-north" azimuth-deg="0" anchor="Polaris"/>
   <ephemeris status="external-runtime-required"
    requires="observer-latitude,observer-longitude,date-time"/>
   <compositing base="NUAtmosphereEngine" mode="transparent-overlay"
    owns-sky="false" owns-clouds="false" owns-haze="false"
    owns-scattering="false" owns-horizon="false" owns-lighting="false"/>
   <visual-model star-field="procedural-naturalistic-not-catalogue"
    milky-way="subtle-galactic-plane-art-direction"
    moon="ephemeris-runtime-required" planets="ephemeris-runtime-required"/>
   <preview-note>Star positions and Milky Way curvature are a visual foundation, not astrometric data. Do not interpret decorative stars as a verified sky for a specific location or date.</preview-note>
  </nu-engine>
 </metadata>
 <defs>
  <clipPath id="nu-ce-upper-hemisphere"><rect x="0" y="0" width="1920" height="540"/></clipPath>
  <radialGradient id="nu-ce-star-halo">
   <stop offset="0" stop-color="#f8fbff" stop-opacity=".55"/>
   <stop offset=".18" stop-color="#dcecff" stop-opacity=".16"/>
   <stop offset=".58" stop-color="#a8c9ec" stop-opacity=".035"/>
   <stop offset="1" stop-color="#a8c9ec" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="nu-ce-galactic-cloud">
   <stop offset="0" stop-color="#e4e9f3" stop-opacity=".105"/>
   <stop offset=".34" stop-color="#b9c9df" stop-opacity=".072"/>
   <stop offset=".72" stop-color="#7f9bbd" stop-opacity=".028"/>
   <stop offset="1" stop-color="#607b9c" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="nu-ce-dust" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0" stop-color="#050b17" stop-opacity="0"/>
   <stop offset=".5" stop-color="#020713" stop-opacity=".46"/>
   <stop offset="1" stop-color="#050b17" stop-opacity="0"/>
  </linearGradient>
  <filter id="nu-ce-soft-18" x="-60%" y="-100%" width="220%" height="300%">
   <feGaussianBlur stdDeviation="18"/>
  </filter>
  <filter id="nu-ce-soft-42" x="-60%" y="-120%" width="220%" height="340%">
   <feGaussianBlur stdDeviation="42"/>
  </filter>
  <filter id="nu-ce-cloud-texture" x="-30%" y="-30%" width="160%" height="160%">
   <feTurbulence type="fractalNoise" baseFrequency=".012 .026" numOctaves="3"
    seed="31" stitchTiles="stitch" result="noise"/>
   <feDisplacementMap in="SourceGraphic" in2="noise" scale="10"
    xChannelSelector="R" yChannelSelector="G"/>
  </filter>
 </defs>
 <g id="nu-celestial-layer" data-engine="N.U" data-layer="celestial"
  data-version="9.0" data-projection="equirectangular-360x180"
  data-camera-mode="first-person" data-camera-forward="north"
  data-camera-forward-axis="-Z" data-camera-yaw-deg="0"
  data-camera-pitch-deg="0" data-camera-roll-deg="0"
  data-north-screen-x="960" data-horizon-screen-y="540"
  data-sea-level-y="0" data-preview-only="true"
  pointer-events="none" clip-path="url(#nu-ce-upper-hemisphere)">
  <g id="nu-ce-galactic-plane" data-depth="far" opacity=".8">
   <path d="M-80 250 C110 130 250 120 430 206 S760 410 960 340
    S1280 135 1480 205 S1780 390 2000 250"
    fill="none" stroke="#aebfd7" stroke-width="178" stroke-opacity=".085"
    filter="url(#nu-ce-soft-42)"/>
   <path d="M-80 250 C110 130 250 120 430 206 S760 410 960 340
    S1280 135 1480 205 S1780 390 2000 250"
    fill="none" stroke="#d7dfed" stroke-width="74" stroke-opacity=".07"
    filter="url(#nu-ce-soft-18)"/>
   <g filter="url(#nu-ce-cloud-texture)" opacity=".72">
    <ellipse cx="240" cy="170" rx="270" ry="115" fill="url(#nu-ce-galactic-cloud)"/>
    <ellipse cx="590" cy="280" rx="330" ry="145" fill="url(#nu-ce-galactic-cloud)"/>
    <ellipse cx="930" cy="338" rx="300" ry="128" fill="url(#nu-ce-galactic-cloud)"/>
    <ellipse cx="1260" cy="205" rx="310" ry="135" fill="url(#nu-ce-galactic-cloud)"/>
    <ellipse cx="1640" cy="235" rx="340" ry="140" fill="url(#nu-ce-galactic-cloud)"/>
   </g>
   <path d="M-60 270 C150 145 300 160 465 238 S760 430 955 355
    S1270 170 1450 230 S1770 410 1980 285"
    fill="none" stroke="url(#nu-ce-dust)" stroke-width="36"
    opacity=".64" filter="url(#nu-ce-soft-18)"/>
   <path d="M-50 220 C145 115 295 130 455 208 S760 390 950 320
    S1260 135 1455 195 S1760 365 1980 245"
    fill="none" stroke="#e4e8f0" stroke-width="13" stroke-opacity=".025"
    filter="url(#nu-ce-soft-18)"/>
  </g>
  <g id="nu-ce-star-dust" data-depth="far" opacity=".82"><circle cx="1707.30" cy="533.25" r="0.63" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1036.14" cy="433.33" r="0.38" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="502.23" cy="495.36" r="0.67" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="381.62" cy="297.11" r="0.71" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="337.01" cy="231.34" r="0.31" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1348.18" cy="379.54" r="0.38" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1914.30" cy="312.21" r="0.66" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="318.08" cy="262.93" r="0.35" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1781.87" cy="478.28" r="0.61" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1025.56" cy="0.92" r="0.28" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="1456.37" cy="57.93" r="0.51" fill="#eaf1ff" opacity="0.12"/>
   <circle cx="220.59" cy="81.62" r="0.23" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1307.07" cy="445.04" r="0.42" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="332.67" cy="209.36" r="0.40" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="319.58" cy="455.22" r="0.20" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="1134.50" cy="145.37" r="0.28" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1739.66" cy="220.73" r="0.48" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1125.80" cy="447.03" r="0.60" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1556.92" cy="124.25" r="0.68" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="957.02" cy="406.04" r="0.39" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="148.59" cy="171.30" r="0.59" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1213.10" cy="205.16" r="0.59" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="603.26" cy="341.45" r="0.55" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="317.24" cy="273.90" r="0.68" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1404.66" cy="298.30" r="0.42" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="234.61" cy="2.76" r="0.21" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="755.36" cy="78.19" r="0.46" fill="#eaf1ff" opacity="0.12"/>
   <circle cx="776.13" cy="136.39" r="0.24" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1020.56" cy="137.65" r="0.30" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="1702.22" cy="205.38" r="0.22" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="1771.83" cy="219.61" r="0.36" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="1106.53" cy="176.87" r="0.55" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="630.85" cy="278.37" r="0.46" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1599.71" cy="383.87" r="0.55" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="1913.18" cy="223.30" r="0.23" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1253.16" cy="273.37" r="0.56" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="431.97" cy="101.33" r="0.35" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="22.75" cy="293.13" r="0.55" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1901.77" cy="178.10" r="0.45" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="532.61" cy="437.33" r="0.65" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="1222.23" cy="378.00" r="0.42" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1298.86" cy="310.84" r="0.38" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1201.86" cy="162.82" r="0.46" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="1593.35" cy="172.36" r="0.28" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="681.80" cy="469.23" r="0.36" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="667.44" cy="256.23" r="0.71" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="59.56" cy="145.00" r="0.67" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="935.72" cy="533.01" r="0.40" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1172.76" cy="383.96" r="0.45" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="1679.77" cy="368.82" r="0.49" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1542.88" cy="419.67" r="0.64" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="551.93" cy="243.46" r="0.60" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="259.03" cy="137.97" r="0.27" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="959.01" cy="127.18" r="0.30" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="141.69" cy="428.09" r="0.41" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="366.08" cy="456.33" r="0.45" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="426.44" cy="192.67" r="0.53" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1760.19" cy="307.66" r="0.59" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="1087.74" cy="276.48" r="0.33" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="274.13" cy="331.41" r="0.31" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1522.66" cy="273.82" r="0.33" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="650.21" cy="183.15" r="0.41" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="1274.64" cy="94.81" r="0.20" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="263.94" cy="174.39" r="0.61" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="877.25" cy="350.28" r="0.45" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="1067.84" cy="121.87" r="0.30" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="897.90" cy="475.54" r="0.21" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="535.20" cy="255.66" r="0.52" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1101.65" cy="532.77" r="0.62" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="3.76" cy="406.03" r="0.52" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="1654.90" cy="212.32" r="0.62" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="1619.52" cy="169.00" r="0.38" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="609.17" cy="432.61" r="0.31" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1560.47" cy="50.68" r="0.26" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1104.87" cy="518.83" r="0.52" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="660.36" cy="350.36" r="0.42" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="1415.00" cy="140.47" r="0.54" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1712.40" cy="482.38" r="0.57" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="468.95" cy="67.46" r="0.24" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="1133.06" cy="356.63" r="0.51" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1576.20" cy="125.15" r="0.57" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1865.81" cy="37.99" r="0.50" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="910.12" cy="288.05" r="0.53" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1444.84" cy="384.34" r="0.47" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1071.70" cy="52.28" r="0.29" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1298.86" cy="343.43" r="0.46" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1733.27" cy="406.73" r="0.32" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="814.80" cy="88.45" r="0.37" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="2.31" cy="303.10" r="0.45" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1121.58" cy="272.39" r="0.50" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="505.14" cy="44.56" r="0.62" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="1313.89" cy="101.10" r="0.29" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="630.72" cy="253.22" r="0.44" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="555.88" cy="165.13" r="0.54" fill="#eaf1ff" opacity="0.44"/>
   <circle cx="854.35" cy="196.35" r="0.63" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="304.96" cy="310.32" r="0.61" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1741.48" cy="331.34" r="0.56" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="895.53" cy="107.16" r="0.71" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1071.41" cy="429.40" r="0.71" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="162.73" cy="298.84" r="0.22" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="681.05" cy="298.02" r="0.32" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1786.20" cy="368.09" r="0.57" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1908.68" cy="402.22" r="0.49" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="713.79" cy="322.79" r="0.48" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1157.71" cy="224.44" r="0.25" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="1345.40" cy="220.28" r="0.47" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="940.41" cy="303.32" r="0.29" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="1276.61" cy="130.46" r="0.28" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1841.67" cy="391.11" r="0.64" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="122.54" cy="537.63" r="0.27" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="362.73" cy="209.92" r="0.32" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="781.52" cy="481.08" r="0.51" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="324.98" cy="106.65" r="0.28" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="1218.90" cy="454.38" r="0.66" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="1353.64" cy="526.74" r="0.48" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1730.75" cy="343.53" r="0.70" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="921.57" cy="306.56" r="0.37" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="807.64" cy="503.75" r="0.35" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="353.00" cy="264.71" r="0.64" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="718.39" cy="35.11" r="0.37" fill="#eaf1ff" opacity="0.12"/>
   <circle cx="1347.27" cy="211.92" r="0.67" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1693.79" cy="356.81" r="0.51" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="702.57" cy="179.78" r="0.40" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="70.39" cy="40.31" r="0.34" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="519.74" cy="468.18" r="0.34" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1914.24" cy="341.13" r="0.40" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1245.97" cy="511.57" r="0.45" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="284.62" cy="369.50" r="0.46" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="598.56" cy="343.88" r="0.25" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="617.79" cy="259.60" r="0.24" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="288.69" cy="342.24" r="0.26" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="150.77" cy="457.75" r="0.37" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1345.16" cy="329.43" r="0.71" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="105.07" cy="369.15" r="0.49" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1478.11" cy="195.13" r="0.42" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="710.45" cy="143.53" r="0.34" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="242.84" cy="415.84" r="0.22" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="188.63" cy="199.48" r="0.55" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="483.49" cy="313.61" r="0.37" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1537.11" cy="107.49" r="0.56" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="296.80" cy="533.48" r="0.40" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="232.87" cy="71.85" r="0.63" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="475.93" cy="19.73" r="0.23" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="856.11" cy="151.19" r="0.31" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="554.10" cy="450.81" r="0.59" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1194.06" cy="457.83" r="0.49" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="728.44" cy="313.06" r="0.58" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1424.66" cy="175.86" r="0.41" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="63.67" cy="213.17" r="0.22" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1900.36" cy="258.00" r="0.25" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="575.89" cy="529.39" r="0.67" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1051.85" cy="81.15" r="0.34" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1836.32" cy="41.49" r="0.64" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1091.80" cy="480.75" r="0.65" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="1455.03" cy="399.48" r="0.29" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="398.64" cy="203.87" r="0.63" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="1444.73" cy="231.05" r="0.27" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1380.29" cy="361.02" r="0.28" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="1264.49" cy="487.82" r="0.54" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1177.89" cy="136.76" r="0.58" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="583.48" cy="510.25" r="0.52" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1689.60" cy="499.03" r="0.51" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="244.75" cy="471.39" r="0.54" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="514.30" cy="247.22" r="0.59" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1428.99" cy="479.33" r="0.47" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1215.38" cy="59.04" r="0.57" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1098.21" cy="118.41" r="0.26" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="664.47" cy="496.08" r="0.39" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="999.57" cy="49.16" r="0.70" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1465.18" cy="448.13" r="0.51" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="1429.09" cy="267.05" r="0.36" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1456.86" cy="336.31" r="0.38" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="875.41" cy="419.93" r="0.55" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="618.38" cy="354.88" r="0.38" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1543.53" cy="24.24" r="0.33" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="411.82" cy="231.82" r="0.34" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1558.57" cy="199.97" r="0.43" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1326.28" cy="508.19" r="0.55" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="729.52" cy="444.38" r="0.41" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="541.57" cy="476.19" r="0.29" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="672.98" cy="164.45" r="0.59" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1232.02" cy="336.01" r="0.46" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1216.93" cy="108.10" r="0.27" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="870.18" cy="11.41" r="0.70" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="764.46" cy="454.14" r="0.34" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="770.63" cy="24.07" r="0.45" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="617.52" cy="421.00" r="0.39" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="393.64" cy="106.64" r="0.28" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="1740.69" cy="474.17" r="0.45" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1369.02" cy="414.64" r="0.49" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1644.91" cy="112.43" r="0.22" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="119.79" cy="476.96" r="0.37" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="991.24" cy="412.79" r="0.32" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1725.97" cy="205.29" r="0.49" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="714.60" cy="534.21" r="0.60" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1268.33" cy="262.12" r="0.55" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1187.53" cy="60.07" r="0.34" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="1772.13" cy="167.63" r="0.59" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1503.95" cy="159.39" r="0.37" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1550.87" cy="85.27" r="0.53" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="802.88" cy="326.73" r="0.64" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="870.03" cy="346.07" r="0.40" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1632.22" cy="420.99" r="0.34" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1050.86" cy="331.75" r="0.43" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="1912.47" cy="442.81" r="0.30" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1774.08" cy="496.54" r="0.33" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="460.53" cy="210.80" r="0.46" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="423.66" cy="507.80" r="0.51" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="713.37" cy="16.48" r="0.31" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1150.55" cy="525.30" r="0.35" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="1131.87" cy="98.03" r="0.59" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1016.47" cy="219.36" r="0.49" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="1084.51" cy="12.74" r="0.68" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="1217.60" cy="387.63" r="0.24" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1091.13" cy="68.18" r="0.32" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="1148.39" cy="150.74" r="0.33" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1266.70" cy="492.22" r="0.24" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="265.26" cy="526.60" r="0.44" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="1805.04" cy="501.70" r="0.29" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="70.39" cy="343.46" r="0.50" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1662.62" cy="509.89" r="0.60" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="455.44" cy="151.82" r="0.27" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1202.24" cy="452.76" r="0.38" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="5.31" cy="94.94" r="0.24" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1116.84" cy="173.84" r="0.65" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="261.90" cy="378.22" r="0.24" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1473.22" cy="248.03" r="0.54" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="507.86" cy="17.27" r="0.40" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="875.79" cy="4.00" r="0.57" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="350.31" cy="344.74" r="0.33" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="1510.35" cy="305.41" r="0.58" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="504.64" cy="315.95" r="0.67" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="867.79" cy="290.91" r="0.51" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1778.20" cy="353.14" r="0.26" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="867.88" cy="492.78" r="0.44" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="334.11" cy="148.66" r="0.34" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1743.01" cy="454.46" r="0.39" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="354.97" cy="146.70" r="0.27" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="1801.93" cy="26.73" r="0.47" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1866.61" cy="223.99" r="0.71" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1153.52" cy="22.67" r="0.70" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="201.89" cy="429.02" r="0.44" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1710.51" cy="71.36" r="0.71" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="944.37" cy="0.20" r="0.68" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="1553.25" cy="150.39" r="0.71" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="432.13" cy="62.70" r="0.40" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="933.48" cy="396.99" r="0.66" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="941.47" cy="283.98" r="0.70" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="718.02" cy="278.08" r="0.34" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1030.71" cy="288.18" r="0.69" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="952.59" cy="358.91" r="0.60" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1363.89" cy="429.17" r="0.42" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="1465.51" cy="190.56" r="0.43" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1054.54" cy="302.42" r="0.44" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="671.47" cy="416.14" r="0.32" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="1809.45" cy="395.54" r="0.62" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="255.28" cy="455.75" r="0.45" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="672.40" cy="397.67" r="0.31" fill="#eaf1ff" opacity="0.44"/>
   <circle cx="375.62" cy="410.20" r="0.47" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="167.89" cy="107.52" r="0.32" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="748.77" cy="163.45" r="0.34" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="1284.93" cy="240.23" r="0.60" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1852.40" cy="3.83" r="0.23" fill="#eaf1ff" opacity="0.12"/>
   <circle cx="420.78" cy="432.96" r="0.72" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="489.29" cy="64.02" r="0.30" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1804.68" cy="389.20" r="0.63" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="831.07" cy="199.75" r="0.22" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1241.60" cy="381.88" r="0.30" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="622.01" cy="307.22" r="0.54" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="696.04" cy="35.20" r="0.50" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="542.74" cy="539.40" r="0.71" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1875.69" cy="245.21" r="0.35" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="254.01" cy="340.89" r="0.54" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1855.29" cy="139.17" r="0.35" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="320.42" cy="81.71" r="0.35" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="340.27" cy="413.57" r="0.50" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="414.22" cy="429.73" r="0.40" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1290.59" cy="91.07" r="0.20" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1478.99" cy="1.86" r="0.61" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1224.43" cy="195.98" r="0.66" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="333.44" cy="474.05" r="0.59" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="681.97" cy="308.67" r="0.69" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1675.17" cy="249.97" r="0.39" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="449.13" cy="418.62" r="0.20" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="1404.37" cy="448.50" r="0.68" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1741.33" cy="516.27" r="0.27" fill="#eaf1ff" opacity="0.34"/>
   <circle cx="787.61" cy="529.92" r="0.43" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="747.22" cy="83.61" r="0.39" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1541.57" cy="300.87" r="0.71" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="572.45" cy="183.48" r="0.20" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1036.80" cy="198.07" r="0.49" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="263.41" cy="47.72" r="0.47" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1061.47" cy="390.77" r="0.40" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="1230.98" cy="43.94" r="0.67" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1345.11" cy="321.99" r="0.70" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="354.30" cy="221.15" r="0.57" fill="#eaf1ff" opacity="0.44"/>
   <circle cx="882.38" cy="308.43" r="0.49" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="484.46" cy="374.08" r="0.53" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1296.79" cy="339.25" r="0.30" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1868.35" cy="6.26" r="0.47" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="724.48" cy="393.44" r="0.45" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1372.29" cy="351.87" r="0.26" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="1257.96" cy="116.13" r="0.51" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="1425.90" cy="356.33" r="0.35" fill="#eaf1ff" opacity="0.38"/>
   <circle cx="1149.84" cy="13.49" r="0.32" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="1805.75" cy="115.60" r="0.64" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="576.62" cy="386.43" r="0.64" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1139.17" cy="434.31" r="0.63" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1762.40" cy="163.12" r="0.50" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="447.99" cy="122.57" r="0.47" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1542.64" cy="490.14" r="0.54" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="1052.26" cy="211.57" r="0.64" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="1327.95" cy="122.48" r="0.45" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="674.04" cy="507.90" r="0.49" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1827.78" cy="432.24" r="0.28" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1181.12" cy="366.64" r="0.53" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1734.20" cy="56.08" r="0.56" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="1090.80" cy="443.23" r="0.56" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="365.65" cy="241.45" r="0.53" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="1633.61" cy="23.98" r="0.48" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="430.70" cy="371.53" r="0.39" fill="#eaf1ff" opacity="0.44"/>
   <circle cx="1417.06" cy="195.50" r="0.49" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="1311.76" cy="408.97" r="0.69" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="809.43" cy="432.71" r="0.49" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="148.88" cy="538.31" r="0.46" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="683.47" cy="485.71" r="0.29" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="723.47" cy="167.22" r="0.29" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1280.19" cy="5.36" r="0.67" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1342.06" cy="66.47" r="0.53" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1192.56" cy="227.62" r="0.50" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="120.03" cy="88.62" r="0.28" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="309.34" cy="156.64" r="0.49" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="385.42" cy="25.46" r="0.35" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="958.73" cy="206.57" r="0.38" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="842.58" cy="364.29" r="0.22" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1492.22" cy="342.18" r="0.64" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1216.02" cy="242.80" r="0.53" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="1508.27" cy="278.16" r="0.29" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="334.09" cy="162.85" r="0.66" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1436.07" cy="117.26" r="0.72" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="92.79" cy="282.89" r="0.72" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="319.32" cy="347.06" r="0.44" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1859.46" cy="229.17" r="0.27" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1399.96" cy="115.61" r="0.56" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1076.56" cy="425.71" r="0.41" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="541.92" cy="265.72" r="0.64" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1185.42" cy="83.05" r="0.38" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1654.86" cy="328.09" r="0.54" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="790.00" cy="485.63" r="0.30" fill="#eaf1ff" opacity="0.27"/>
   <circle cx="1517.96" cy="273.13" r="0.58" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="140.60" cy="78.06" r="0.47" fill="#eaf1ff" opacity="0.44"/>
   <circle cx="1603.62" cy="1.51" r="0.29" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="57.67" cy="250.09" r="0.49" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="821.24" cy="353.57" r="0.69" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="975.50" cy="220.25" r="0.67" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1820.95" cy="237.33" r="0.56" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="186.01" cy="458.40" r="0.25" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="137.40" cy="135.38" r="0.30" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="722.49" cy="66.88" r="0.40" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="333.45" cy="110.43" r="0.39" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="1163.33" cy="0.49" r="0.40" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1543.97" cy="409.68" r="0.58" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="915.81" cy="245.20" r="0.25" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="419.58" cy="347.86" r="0.53" fill="#eaf1ff" opacity="0.36"/>
   <circle cx="1779.82" cy="135.62" r="0.49" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="1870.36" cy="329.13" r="0.63" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="31.60" cy="191.20" r="0.22" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1129.67" cy="527.60" r="0.59" fill="#eaf1ff" opacity="0.13"/>
   <circle cx="1667.53" cy="71.18" r="0.63" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="497.85" cy="6.70" r="0.39" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1287.85" cy="208.33" r="0.49" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1245.96" cy="57.27" r="0.41" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="1420.40" cy="101.39" r="0.25" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="1399.59" cy="414.38" r="0.43" fill="#eaf1ff" opacity="0.19"/>
   <circle cx="1244.43" cy="286.29" r="0.71" fill="#eaf1ff" opacity="0.15"/>
   <circle cx="1322.53" cy="232.93" r="0.32" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="794.25" cy="426.10" r="0.44" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1740.60" cy="41.97" r="0.66" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1443.09" cy="539.75" r="0.25" fill="#eaf1ff" opacity="0.28"/>
   <circle cx="1885.35" cy="357.80" r="0.39" fill="#eaf1ff" opacity="0.35"/>
   <circle cx="746.76" cy="509.49" r="0.64" fill="#eaf1ff" opacity="0.42"/>
   <circle cx="1597.81" cy="195.81" r="0.62" fill="#eaf1ff" opacity="0.20"/>
   <circle cx="847.45" cy="27.11" r="0.62" fill="#eaf1ff" opacity="0.23"/>
   <circle cx="1632.26" cy="341.04" r="0.24" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="1637.48" cy="58.87" r="0.45" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="239.97" cy="37.53" r="0.31" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1723.02" cy="429.26" r="0.52" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1392.97" cy="56.43" r="0.31" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="1427.86" cy="3.40" r="0.50" fill="#eaf1ff" opacity="0.43"/>
   <circle cx="87.76" cy="262.80" r="0.47" fill="#eaf1ff" opacity="0.30"/>
   <circle cx="157.16" cy="8.31" r="0.34" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="409.08" cy="321.21" r="0.68" fill="#eaf1ff" opacity="0.37"/>
   <circle cx="1561.20" cy="232.83" r="0.59" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1073.69" cy="300.09" r="0.29" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1539.12" cy="526.35" r="0.31" fill="#eaf1ff" opacity="0.39"/>
   <circle cx="294.06" cy="94.78" r="0.23" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="1322.69" cy="36.28" r="0.57" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="762.17" cy="369.40" r="0.26" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1480.03" cy="124.22" r="0.34" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="1313.25" cy="157.44" r="0.64" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1799.39" cy="160.96" r="0.59" fill="#eaf1ff" opacity="0.29"/>
   <circle cx="229.49" cy="301.04" r="0.45" fill="#eaf1ff" opacity="0.31"/>
   <circle cx="1292.88" cy="240.20" r="0.25" fill="#eaf1ff" opacity="0.18"/>
   <circle cx="583.86" cy="309.17" r="0.40" fill="#eaf1ff" opacity="0.40"/>
   <circle cx="240.23" cy="10.97" r="0.36" fill="#eaf1ff" opacity="0.14"/>
   <circle cx="343.79" cy="514.37" r="0.20" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="432.55" cy="108.85" r="0.64" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1794.98" cy="348.38" r="0.34" fill="#eaf1ff" opacity="0.44"/>
   <circle cx="1696.04" cy="245.97" r="0.52" fill="#eaf1ff" opacity="0.16"/>
   <circle cx="1885.10" cy="296.50" r="0.58" fill="#eaf1ff" opacity="0.24"/>
   <circle cx="455.78" cy="439.68" r="0.52" fill="#eaf1ff" opacity="0.25"/>
   <circle cx="1887.59" cy="510.63" r="0.25" fill="#eaf1ff" opacity="0.22"/>
   <circle cx="1859.48" cy="520.02" r="0.25" fill="#eaf1ff" opacity="0.26"/>
   <circle cx="1825.34" cy="401.13" r="0.45" fill="#eaf1ff" opacity="0.21"/>
   <circle cx="1301.21" cy="75.93" r="0.28" fill="#eaf1ff" opacity="0.32"/>
   <circle cx="774.52" cy="287.40" r="0.23" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="625.13" cy="460.24" r="0.26" fill="#eaf1ff" opacity="0.17"/>
   <circle cx="1128.27" cy="247.23" r="0.43" fill="#eaf1ff" opacity="0.41"/>
   <circle cx="1409.31" cy="213.33" r="0.35" fill="#eaf1ff" opacity="0.33"/>
   <circle cx="1460.49" cy="484.85" r="0.45" fill="#eaf1ff" opacity="0.20"/></g>
  <g id="nu-ce-stars" data-depth="far" opacity=".94"><circle cx="1232.05" cy="379.32" r="0.30" fill="#f5f3ed" opacity="0.66"/>
   <circle cx="1140.26" cy="338.13" r="1.11" fill="#e8efff" opacity="0.71"/>
   <circle cx="1393.78" cy="47.34" r="0.42" fill="#d8e6ff" opacity="0.45"/>
   <circle cx="272.54" cy="146.68" r="1.08" fill="#dce9ff" opacity="0.73"/>
   <circle cx="115.50" cy="286.76" r="0.41" fill="#f5f3ed" opacity="0.76"/>
   <circle cx="1228.08" cy="407.83" r="1.29" fill="#d8e6ff" opacity="0.41"/>
   <circle cx="1150.02" cy="342.52" r="0.66" fill="#dce9ff" opacity="0.32"/>
   <circle cx="470.44" cy="242.87" r="1.35" fill="#d8e6ff" opacity="0.29"/>
   <circle cx="1027.39" cy="314.98" r="0.33" fill="#f5f3ed" opacity="0.37"/>
   <circle cx="1526.72" cy="150.49" r="0.38" fill="#d8e6ff" opacity="0.82"/>
   <circle cx="468.34" cy="522.79" r="0.32" fill="#d8e6ff" opacity="0.31"/>
   <circle cx="1349.89" cy="299.94" r="0.31" fill="#dce9ff" opacity="0.49"/>
   <circle cx="1065.67" cy="258.90" r="0.29" fill="#fff0d6" opacity="0.74"/>
   <circle cx="734.51" cy="366.57" r="1.51" fill="#fff0d6" opacity="0.27"/>
   <circle cx="1199.91" cy="43.50" r="0.28" fill="#e8efff" opacity="0.19"/>
   <circle cx="771.30" cy="134.65" r="0.68" fill="#dce9ff" opacity="0.22"/>
   <circle cx="646.96" cy="388.81" r="0.71" fill="#dce9ff" opacity="0.78"/>
   <circle cx="639.81" cy="425.18" r="1.14" fill="#d8e6ff" opacity="0.63"/>
   <circle cx="1802.91" cy="358.09" r="0.31" fill="#d8e6ff" opacity="0.69"/>
   <circle cx="1862.45" cy="351.07" r="0.85" fill="#fff0d6" opacity="0.78"/>
   <circle cx="1581.61" cy="15.82" r="0.86" fill="#f5f3ed" opacity="0.18"/>
   <circle cx="1731.73" cy="195.32" r="0.28" fill="#dce9ff" opacity="0.77"/>
   <circle cx="628.11" cy="363.05" r="0.80" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="1078.80" cy="379.83" r="0.45" fill="#e8efff" opacity="0.36"/>
   <circle cx="1338.79" cy="345.60" r="1.40" fill="#e8efff" opacity="0.27"/>
   <circle cx="547.27" cy="396.81" r="0.93" fill="#e8efff" opacity="0.51"/>
   <circle cx="231.73" cy="155.99" r="0.45" fill="#f5f3ed" opacity="0.62"/>
   <circle cx="1821.90" cy="93.31" r="0.71" fill="#fff0d6" opacity="0.44"/>
   <circle cx="1020.28" cy="332.87" r="0.28" fill="#fff0d6" opacity="0.29"/>
   <circle cx="1815.56" cy="256.18" r="0.42" fill="#fff0d6" opacity="0.38"/>
   <circle cx="1779.62" cy="74.41" r="0.31" fill="#f5f3ed" opacity="0.73"/>
   <circle cx="1840.08" cy="269.51" r="0.28" fill="#f5f3ed" opacity="0.43"/>
   <circle cx="1686.80" cy="125.42" r="0.36" fill="#e8efff" opacity="0.59"/>
   <circle cx="692.20" cy="208.65" r="0.29" fill="#d8e6ff" opacity="0.61"/>
   <circle cx="1145.42" cy="429.26" r="0.80" fill="#fff0d6" opacity="0.77"/>
   <circle cx="804.41" cy="374.47" r="0.28" fill="#f5f3ed" opacity="0.76"/>
   <circle cx="963.59" cy="359.76" r="0.30" fill="#fff0d6" opacity="0.22"/>
   <circle cx="639.10" cy="353.45" r="1.30" fill="#f5f3ed" opacity="0.41"/>
   <circle cx="1203.53" cy="7.83" r="0.42" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="878.77" cy="259.29" r="0.37" fill="#f5f3ed" opacity="0.74"/>
   <circle cx="812.83" cy="450.91" r="0.69" fill="#f5f3ed" opacity="0.23"/>
   <circle cx="477.36" cy="519.11" r="0.29" fill="#dce9ff" opacity="0.57"/>
   <circle cx="342.54" cy="395.48" r="0.29" fill="#f5f3ed" opacity="0.77"/>
   <circle cx="360.75" cy="171.04" r="0.45" fill="#e8efff" opacity="0.74"/>
   <circle cx="372.36" cy="359.07" r="0.30" fill="#d8e6ff" opacity="0.69"/>
   <circle cx="395.30" cy="266.81" r="0.50" fill="#dce9ff" opacity="0.57"/>
   <circle cx="472.32" cy="267.66" r="0.49" fill="#fff0d6" opacity="0.20"/>
   <circle cx="1520.21" cy="133.05" r="1.08" fill="#dce9ff" opacity="0.18"/>
   <circle cx="206.99" cy="344.76" r="0.28" fill="#dce9ff" opacity="0.35"/>
   <circle cx="102.44" cy="258.75" r="0.77" fill="#dce9ff" opacity="0.58"/>
   <circle cx="822.28" cy="309.99" r="0.31" fill="#d8e6ff" opacity="0.66"/>
   <circle cx="1857.09" cy="292.27" r="0.32" fill="#f5f3ed" opacity="0.72"/>
   <circle cx="1556.75" cy="163.12" r="0.38" fill="#fff0d6" opacity="0.75"/>
   <circle cx="1139.59" cy="161.90" r="0.80" fill="#dce9ff" opacity="0.23"/>
   <circle cx="125.27" cy="278.83" r="0.30" fill="#dce9ff" opacity="0.61"/>
   <circle cx="141.31" cy="185.66" r="0.29" fill="#f5f3ed" opacity="0.45"/>
   <circle cx="1380.78" cy="342.29" r="1.25" fill="#fff0d6" opacity="0.79"/>
   <circle cx="433.45" cy="464.39" r="0.56" fill="#f5f3ed" opacity="0.28"/>
   <circle cx="113.46" cy="408.84" r="0.47" fill="#f5f3ed" opacity="0.59"/>
   <circle cx="412.59" cy="215.61" r="1.29" fill="#dce9ff" opacity="0.33"/>
   <circle cx="981.89" cy="203.33" r="0.32" fill="#dce9ff" opacity="0.49"/>
   <circle cx="459.69" cy="454.20" r="0.44" fill="#f5f3ed" opacity="0.34"/>
   <circle cx="351.51" cy="496.38" r="0.28" fill="#dce9ff" opacity="0.67"/>
   <circle cx="1830.27" cy="363.32" r="0.28" fill="#d8e6ff" opacity="0.73"/>
   <circle cx="100.13" cy="295.73" r="0.28" fill="#f5f3ed" opacity="0.68"/>
   <circle cx="1915.91" cy="311.52" r="0.70" fill="#d8e6ff" opacity="0.47"/>
   <circle cx="229.78" cy="328.78" r="0.42" fill="#f5f3ed" opacity="0.47"/>
   <circle cx="137.40" cy="380.63" r="0.35" fill="#e8efff" opacity="0.32"/>
   <circle cx="1687.71" cy="104.91" r="0.59" fill="#f5f3ed" opacity="0.75"/>
   <circle cx="305.99" cy="247.62" r="0.71" fill="#f5f3ed" opacity="0.19"/>
   <circle cx="1171.60" cy="230.48" r="0.35" fill="#f5f3ed" opacity="0.52"/>
   <circle cx="372.86" cy="62.71" r="0.76" fill="#fff0d6" opacity="0.26"/>
   <circle cx="786.39" cy="176.52" r="0.28" fill="#e8efff" opacity="0.49"/>
   <circle cx="1428.75" cy="20.16" r="0.90" fill="#dce9ff" opacity="0.37"/>
   <circle cx="784.43" cy="295.01" r="0.40" fill="#d8e6ff" opacity="0.49"/>
   <circle cx="780.65" cy="430.94" r="0.42" fill="#d8e6ff" opacity="0.38"/>
   <circle cx="257.48" cy="356.12" r="1.03" fill="#f5f3ed" opacity="0.70"/>
   <circle cx="215.09" cy="91.20" r="0.41" fill="#e8efff" opacity="0.48"/>
   <circle cx="1061.82" cy="311.92" r="0.30" fill="#d8e6ff" opacity="0.69"/>
   <circle cx="1822.29" cy="194.84" r="1.42" fill="#e8efff" opacity="0.77"/>
   <circle cx="1509.95" cy="335.91" r="0.44" fill="#fff0d6" opacity="0.56"/>
   <circle cx="820.32" cy="419.96" r="0.28" fill="#e8efff" opacity="0.66"/>
   <circle cx="803.76" cy="219.16" r="0.42" fill="#e8efff" opacity="0.47"/>
   <circle cx="757.53" cy="367.48" r="0.30" fill="#f5f3ed" opacity="0.71"/>
   <circle cx="1235.64" cy="437.55" r="0.41" fill="#f5f3ed" opacity="0.21"/>
   <circle cx="1350.53" cy="293.76" r="1.30" fill="#f5f3ed" opacity="0.26"/>
   <circle cx="1203.73" cy="151.54" r="0.29" fill="#e8efff" opacity="0.64"/>
   <circle cx="222.84" cy="213.73" r="0.90" fill="#fff0d6" opacity="0.65"/>
   <circle cx="1608.41" cy="80.36" r="0.75" fill="#d8e6ff" opacity="0.64"/>
   <circle cx="1564.40" cy="94.32" r="0.40" fill="#d8e6ff" opacity="0.61"/>
   <circle cx="1629.65" cy="66.92" r="0.94" fill="#d8e6ff" opacity="0.25"/>
   <circle cx="514.30" cy="435.89" r="0.28" fill="#f5f3ed" opacity="0.54"/>
   <circle cx="116.04" cy="109.83" r="1.37" fill="#e8efff" opacity="0.37"/>
   <circle cx="270.22" cy="454.78" r="0.40" fill="#f5f3ed" opacity="0.43"/>
   <circle cx="1677.59" cy="343.47" r="0.34" fill="#fff0d6" opacity="0.76"/>
   <circle cx="1577.32" cy="61.72" r="0.78" fill="#d8e6ff" opacity="0.23"/>
   <circle cx="1633.39" cy="16.44" r="0.97" fill="#e8efff" opacity="0.76"/>
   <circle cx="1702.83" cy="131.31" r="0.41" fill="#e8efff" opacity="0.71"/>
   <circle cx="1622.54" cy="101.29" r="0.28" fill="#dce9ff" opacity="0.45"/>
   <circle cx="1121.73" cy="328.23" r="0.46" fill="#fff0d6" opacity="0.40"/>
   <circle cx="1886.96" cy="12.31" r="1.16" fill="#fff0d6" opacity="0.64"/>
   <circle cx="489.76" cy="464.26" r="0.61" fill="#d8e6ff" opacity="0.30"/>
   <circle cx="688.10" cy="372.89" r="0.32" fill="#d8e6ff" opacity="0.72"/>
   <circle cx="1245.05" cy="247.69" r="0.30" fill="#e8efff" opacity="0.18"/>
   <circle cx="493.54" cy="359.14" r="0.34" fill="#f5f3ed" opacity="0.67"/>
   <circle cx="34.98" cy="260.88" r="0.28" fill="#f5f3ed" opacity="0.55"/>
   <circle cx="476.78" cy="217.79" r="0.34" fill="#e8efff" opacity="0.61"/>
   <circle cx="116.69" cy="474.94" r="0.28" fill="#e8efff" opacity="0.37"/>
   <circle cx="1481.33" cy="103.17" r="1.53" fill="#d8e6ff" opacity="0.74"/>
   <circle cx="135.27" cy="185.95" r="0.33" fill="#dce9ff" opacity="0.52"/>
   <circle cx="1469.33" cy="213.65" r="0.46" fill="#e8efff" opacity="0.67"/>
   <circle cx="1237.53" cy="249.00" r="0.29" fill="#e8efff" opacity="0.37"/>
   <circle cx="1035.96" cy="436.13" r="0.28" fill="#d8e6ff" opacity="0.60"/>
   <circle cx="851.34" cy="450.92" r="0.50" fill="#dce9ff" opacity="0.37"/>
   <circle cx="822.22" cy="483.94" r="0.28" fill="#dce9ff" opacity="0.67"/>
   <circle cx="718.11" cy="4.80" r="0.28" fill="#fff0d6" opacity="0.65"/>
   <circle cx="1659.67" cy="115.68" r="0.30" fill="#fff0d6" opacity="0.69"/>
   <circle cx="452.68" cy="506.73" r="0.28" fill="#dce9ff" opacity="0.43"/>
   <circle cx="448.28" cy="507.46" r="0.28" fill="#fff0d6" opacity="0.65"/>
   <circle cx="1378.22" cy="185.53" r="0.56" fill="#d8e6ff" opacity="0.48"/>
   <circle cx="905.99" cy="306.03" r="1.53" fill="#fff0d6" opacity="0.66"/>
   <circle cx="1151.65" cy="193.24" r="0.28" fill="#f5f3ed" opacity="0.79"/>
   <circle cx="1045.85" cy="19.70" r="0.29" fill="#e8efff" opacity="0.83"/>
   <circle cx="527.69" cy="324.17" r="0.28" fill="#fff0d6" opacity="0.74"/>
   <circle cx="569.64" cy="488.27" r="0.28" fill="#e8efff" opacity="0.36"/>
   <circle cx="1769.64" cy="236.35" r="1.42" fill="#fff0d6" opacity="0.78"/>
   <circle cx="553.25" cy="53.62" r="0.28" fill="#dce9ff" opacity="0.58"/>
   <circle cx="1338.42" cy="240.42" r="0.44" fill="#e8efff" opacity="0.72"/>
   <circle cx="1735.33" cy="166.01" r="0.32" fill="#d8e6ff" opacity="0.80"/>
   <circle cx="337.68" cy="414.07" r="1.00" fill="#d8e6ff" opacity="0.65"/>
   <circle cx="726.48" cy="389.22" r="1.34" fill="#e8efff" opacity="0.68"/>
   <circle cx="1289.49" cy="349.89" r="0.48" fill="#dce9ff" opacity="0.48"/>
   <circle cx="592.76" cy="391.13" r="0.34" fill="#d8e6ff" opacity="0.40"/>
   <circle cx="1496.49" cy="215.85" r="1.01" fill="#e8efff" opacity="0.82"/>
   <circle cx="1034.59" cy="184.48" r="0.82" fill="#e8efff" opacity="0.52"/>
   <circle cx="614.15" cy="6.39" r="0.35" fill="#e8efff" opacity="0.36"/>
   <circle cx="647.44" cy="268.41" r="0.93" fill="#fff0d6" opacity="0.28"/>
   <circle cx="1694.83" cy="232.28" r="0.37" fill="#f5f3ed" opacity="0.33"/>
   <circle cx="1824.18" cy="32.52" r="0.63" fill="#fff0d6" opacity="0.36"/>
   <circle cx="494.61" cy="342.22" r="1.15" fill="#fff0d6" opacity="0.48"/>
   <circle cx="1361.80" cy="205.85" r="0.98" fill="#d8e6ff" opacity="0.44"/>
   <circle cx="1240.88" cy="239.82" r="0.28" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="1392.95" cy="137.09" r="1.23" fill="#fff0d6" opacity="0.38"/>
   <circle cx="60.41" cy="82.47" r="0.71" fill="#dce9ff" opacity="0.62"/>
   <circle cx="886.06" cy="182.97" r="0.53" fill="#d8e6ff" opacity="0.64"/>
   <circle cx="1610.36" cy="133.86" r="0.32" fill="#e8efff" opacity="0.48"/>
   <circle cx="1666.92" cy="4.55" r="0.43" fill="#d8e6ff" opacity="0.18"/>
   <circle cx="872.73" cy="474.98" r="0.28" fill="#e8efff" opacity="0.45"/>
   <circle cx="33.86" cy="184.90" r="0.44" fill="#dce9ff" opacity="0.35"/>
   <circle cx="354.13" cy="232.43" r="0.28" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="1837.80" cy="423.54" r="1.41" fill="#fff0d6" opacity="0.56"/>
   <circle cx="1324.15" cy="213.33" r="0.28" fill="#dce9ff" opacity="0.48"/>
   <circle cx="482.80" cy="145.32" r="1.05" fill="#e8efff" opacity="0.31"/>
   <circle cx="153.36" cy="295.75" r="0.29" fill="#dce9ff" opacity="0.26"/>
   <circle cx="1265.21" cy="229.46" r="0.55" fill="#e8efff" opacity="0.32"/>
   <circle cx="726.06" cy="150.11" r="0.31" fill="#fff0d6" opacity="0.31"/>
   <circle cx="1723.32" cy="231.90" r="0.52" fill="#f5f3ed" opacity="0.72"/>
   <circle cx="152.16" cy="59.84" r="0.32" fill="#dce9ff" opacity="0.66"/>
   <circle cx="1162.00" cy="320.61" r="0.28" fill="#f5f3ed" opacity="0.32"/>
   <circle cx="943.83" cy="264.07" r="0.28" fill="#dce9ff" opacity="0.70"/>
   <circle cx="784.82" cy="8.12" r="0.32" fill="#dce9ff" opacity="0.27"/>
   <circle cx="1615.87" cy="327.33" r="0.28" fill="#f5f3ed" opacity="0.61"/>
   <circle cx="564.73" cy="403.96" r="0.30" fill="#dce9ff" opacity="0.70"/>
   <circle cx="550.10" cy="415.03" r="0.44" fill="#e8efff" opacity="0.22"/>
   <circle cx="999.64" cy="398.54" r="0.62" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="1396.45" cy="356.05" r="0.28" fill="#dce9ff" opacity="0.49"/>
   <circle cx="1296.71" cy="208.20" r="0.52" fill="#e8efff" opacity="0.45"/>
   <circle cx="374.03" cy="242.59" r="0.44" fill="#e8efff" opacity="0.71"/>
   <circle cx="1333.27" cy="197.47" r="0.90" fill="#e8efff" opacity="0.40"/>
   <circle cx="1769.36" cy="61.41" r="0.43" fill="#f5f3ed" opacity="0.71"/>
   <circle cx="907.99" cy="478.61" r="0.28" fill="#fff0d6" opacity="0.26"/>
   <circle cx="1684.80" cy="153.79" r="0.62" fill="#f5f3ed" opacity="0.66"/>
   <circle cx="1075.69" cy="302.16" r="0.28" fill="#dce9ff" opacity="0.52"/>
   <circle cx="1565.08" cy="195.59" r="1.22" fill="#f5f3ed" opacity="0.39"/>
   <circle cx="1521.47" cy="312.43" r="0.29" fill="#e8efff" opacity="0.28"/>
   <circle cx="59.35" cy="182.27" r="0.34" fill="#e8efff" opacity="0.59"/>
   <circle cx="124.35" cy="92.35" r="0.33" fill="#f5f3ed" opacity="0.61"/>
   <circle cx="731.28" cy="343.81" r="0.48" fill="#fff0d6" opacity="0.63"/>
   <circle cx="77.04" cy="473.57" r="0.51" fill="#dce9ff" opacity="0.71"/>
   <circle cx="655.55" cy="486.54" r="1.16" fill="#f5f3ed" opacity="0.43"/>
   <circle cx="1682.65" cy="257.56" r="0.28" fill="#fff0d6" opacity="0.51"/>
   <circle cx="452.00" cy="112.32" r="1.26" fill="#d8e6ff" opacity="0.41"/>
   <circle cx="593.21" cy="507.33" r="1.14" fill="#d8e6ff" opacity="0.54"/>
   <circle cx="1680.97" cy="230.18" r="0.62" fill="#e8efff" opacity="0.19"/>
   <circle cx="1025.14" cy="336.91" r="0.87" fill="#e8efff" opacity="0.77"/>
   <circle cx="504.53" cy="303.80" r="0.33" fill="#d8e6ff" opacity="0.57"/>
   <circle cx="526.38" cy="253.37" r="0.28" fill="#d8e6ff" opacity="0.44"/>
   <circle cx="491.03" cy="192.51" r="0.57" fill="#e8efff" opacity="0.55"/>
   <circle cx="293.08" cy="354.18" r="0.38" fill="#d8e6ff" opacity="0.72"/>
   <circle cx="82.94" cy="337.85" r="0.28" fill="#dce9ff" opacity="0.69"/>
   <circle cx="1886.56" cy="170.72" r="1.15" fill="#f5f3ed" opacity="0.57"/>
   <circle cx="1211.00" cy="172.94" r="0.28" fill="#f5f3ed" opacity="0.55"/>
   <circle cx="357.23" cy="418.29" r="0.28" fill="#f5f3ed" opacity="0.71"/>
   <circle cx="899.46" cy="226.54" r="0.96" fill="#d8e6ff" opacity="0.50"/>
   <circle cx="1819.19" cy="445.73" r="0.51" fill="#dce9ff" opacity="0.73"/>
   <circle cx="1184.29" cy="374.94" r="0.34" fill="#e8efff" opacity="0.53"/>
   <circle cx="398.21" cy="218.47" r="0.28" fill="#dce9ff" opacity="0.44"/>
   <circle cx="777.04" cy="325.78" r="0.47" fill="#fff0d6" opacity="0.77"/>
   <circle cx="53.66" cy="157.67" r="1.33" fill="#e8efff" opacity="0.66"/>
   <circle cx="171.31" cy="378.93" r="0.43" fill="#f5f3ed" opacity="0.50"/>
   <circle cx="865.88" cy="240.46" r="0.39" fill="#e8efff" opacity="0.63"/>
   <circle cx="1731.14" cy="212.19" r="0.29" fill="#d8e6ff" opacity="0.27"/>
   <circle cx="177.95" cy="210.88" r="0.30" fill="#fff0d6" opacity="0.31"/>
   <circle cx="919.88" cy="379.19" r="0.29" fill="#d8e6ff" opacity="0.79"/>
   <circle cx="722.79" cy="343.18" r="0.28" fill="#e8efff" opacity="0.54"/>
   <circle cx="108.60" cy="202.34" r="0.28" fill="#fff0d6" opacity="0.22"/>
   <circle cx="1454.94" cy="251.18" r="0.33" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="145.82" cy="213.08" r="0.63" fill="#d8e6ff" opacity="0.78"/>
   <circle cx="750.24" cy="463.64" r="0.28" fill="#fff0d6" opacity="0.53"/>
   <circle cx="954.70" cy="180.68" r="0.29" fill="#f5f3ed" opacity="0.35"/>
   <circle cx="1730.74" cy="152.93" r="0.31" fill="#e8efff" opacity="0.26"/>
   <circle cx="1680.46" cy="245.36" r="0.48" fill="#dce9ff" opacity="0.43"/>
   <circle cx="568.62" cy="171.24" r="0.30" fill="#dce9ff" opacity="0.56"/>
   <circle cx="89.24" cy="154.84" r="0.56" fill="#d8e6ff" opacity="0.44"/>
   <circle cx="434.92" cy="330.43" r="0.62" fill="#dce9ff" opacity="0.61"/>
   <circle cx="499.45" cy="209.80" r="0.51" fill="#fff0d6" opacity="0.78"/>
   <circle cx="694.69" cy="321.18" r="0.40" fill="#d8e6ff" opacity="0.82"/>
   <circle cx="1245.12" cy="305.52" r="0.81" fill="#f5f3ed" opacity="0.55"/>
   <circle cx="197.03" cy="206.61" r="0.81" fill="#d8e6ff" opacity="0.51"/>
   <circle cx="724.13" cy="284.16" r="0.47" fill="#dce9ff" opacity="0.46"/>
   <circle cx="1683.56" cy="191.24" r="0.59" fill="#d8e6ff" opacity="0.31"/>
   <circle cx="892.24" cy="60.00" r="1.11" fill="#d8e6ff" opacity="0.25"/>
   <circle cx="1217.18" cy="234.82" r="0.31" fill="#e8efff" opacity="0.28"/>
   <circle cx="528.55" cy="390.41" r="0.28" fill="#dce9ff" opacity="0.47"/>
   <circle cx="1737.35" cy="166.59" r="0.53" fill="#e8efff" opacity="0.56"/>
   <circle cx="515.16" cy="475.28" r="0.73" fill="#f5f3ed" opacity="0.76"/>
   <circle cx="1883.42" cy="146.46" r="0.31" fill="#dce9ff" opacity="0.51"/>
   <circle cx="637.46" cy="318.94" r="0.61" fill="#e8efff" opacity="0.20"/>
   <circle cx="1122.56" cy="444.85" r="0.59" fill="#e8efff" opacity="0.50"/>
   <circle cx="647.66" cy="409.07" r="0.28" fill="#f5f3ed" opacity="0.55"/>
   <circle cx="36.60" cy="86.65" r="0.36" fill="#fff0d6" opacity="0.70"/>
   <circle cx="1410.39" cy="94.39" r="0.28" fill="#fff0d6" opacity="0.82"/>
   <circle cx="1629.37" cy="107.01" r="0.28" fill="#d8e6ff" opacity="0.49"/>
   <circle cx="396.23" cy="319.95" r="0.76" fill="#f5f3ed" opacity="0.30"/>
   <circle cx="1355.26" cy="119.99" r="0.31" fill="#dce9ff" opacity="0.18"/>
   <circle cx="1484.77" cy="46.55" r="0.53" fill="#dce9ff" opacity="0.60"/>
   <circle cx="1908.57" cy="180.10" r="0.56" fill="#e8efff" opacity="0.76"/>
   <circle cx="1097.60" cy="257.73" r="0.29" fill="#fff0d6" opacity="0.22"/>
   <circle cx="226.54" cy="97.48" r="1.26" fill="#e8efff" opacity="0.79"/>
   <circle cx="24.42" cy="132.14" r="0.68" fill="#e8efff" opacity="0.59"/>
   <circle cx="1175.17" cy="297.57" r="0.28" fill="#f5f3ed" opacity="0.28"/>
   <circle cx="244.78" cy="247.17" r="0.29" fill="#dce9ff" opacity="0.46"/>
   <circle cx="725.40" cy="150.56" r="0.89" fill="#fff0d6" opacity="0.69"/>
   <circle cx="699.83" cy="523.11" r="0.60" fill="#e8efff" opacity="0.82"/>
   <circle cx="789.96" cy="160.41" r="0.28" fill="#dce9ff" opacity="0.45"/>
   <circle cx="1828.95" cy="274.69" r="0.28" fill="#e8efff" opacity="0.27"/>
   <circle cx="1861.50" cy="172.86" r="0.34" fill="#d8e6ff" opacity="0.25"/>
   <circle cx="1558.46" cy="326.61" r="0.28" fill="#fff0d6" opacity="0.40"/>
   <circle cx="522.94" cy="498.30" r="1.32" fill="#d8e6ff" opacity="0.73"/>
   <circle cx="1263.46" cy="187.91" r="1.18" fill="#f5f3ed" opacity="0.35"/>
   <circle cx="61.51" cy="408.89" r="0.29" fill="#f5f3ed" opacity="0.78"/>
   <circle cx="1789.12" cy="116.35" r="0.79" fill="#e8efff" opacity="0.41"/>
   <circle cx="1472.23" cy="252.93" r="0.76" fill="#f5f3ed" opacity="0.73"/>
   <circle cx="1766.98" cy="55.85" r="0.81" fill="#d8e6ff" opacity="0.60"/>
   <circle cx="1334.39" cy="245.11" r="0.29" fill="#f5f3ed" opacity="0.57"/>
   <circle cx="1635.10" cy="121.80" r="0.28" fill="#e8efff" opacity="0.19"/>
   <circle cx="743.32" cy="167.84" r="0.35" fill="#f5f3ed" opacity="0.31"/>
   <circle cx="262.50" cy="206.35" r="0.28" fill="#dce9ff" opacity="0.66"/>
   <circle cx="976.83" cy="420.96" r="0.28" fill="#f5f3ed" opacity="0.29"/>
   <circle cx="137.18" cy="243.98" r="1.15" fill="#dce9ff" opacity="0.57"/>
   <circle cx="1520.04" cy="110.50" r="0.43" fill="#dce9ff" opacity="0.24"/>
   <circle cx="910.18" cy="282.17" r="0.31" fill="#fff0d6" opacity="0.76"/>
   <circle cx="1149.33" cy="476.32" r="0.28" fill="#e8efff" opacity="0.50"/>
   <circle cx="689.72" cy="182.76" r="0.33" fill="#fff0d6" opacity="0.60"/>
   <circle cx="186.13" cy="255.63" r="0.31" fill="#f5f3ed" opacity="0.20"/>
   <circle cx="1140.62" cy="122.73" r="0.32" fill="#dce9ff" opacity="0.42"/>
   <circle cx="941.26" cy="233.89" r="0.28" fill="#e8efff" opacity="0.20"/>
   <circle cx="348.93" cy="386.53" r="0.89" fill="#fff0d6" opacity="0.43"/>
   <circle cx="352.07" cy="418.37" r="0.50" fill="#fff0d6" opacity="0.77"/>
   <circle cx="881.90" cy="182.00" r="0.29" fill="#fff0d6" opacity="0.78"/>
   <circle cx="1391.03" cy="273.33" r="0.43" fill="#e8efff" opacity="0.42"/>
   <circle cx="351.66" cy="370.68" r="0.30" fill="#f5f3ed" opacity="0.36"/>
   <circle cx="1339.94" cy="384.94" r="0.37" fill="#d8e6ff" opacity="0.63"/>
   <circle cx="116.16" cy="274.95" r="0.58" fill="#fff0d6" opacity="0.70"/>
   <circle cx="1753.77" cy="176.68" r="0.28" fill="#dce9ff" opacity="0.51"/>
   <circle cx="848.31" cy="90.43" r="0.40" fill="#e8efff" opacity="0.77"/>
   <circle cx="72.92" cy="182.99" r="0.68" fill="#f5f3ed" opacity="0.39"/>
   <circle cx="1037.17" cy="401.67" r="0.28" fill="#fff0d6" opacity="0.40"/>
   <circle cx="430.60" cy="190.98" r="0.71" fill="#fff0d6" opacity="0.65"/>
   <circle cx="1213.97" cy="230.17" r="0.68" fill="#d8e6ff" opacity="0.30"/>
   <circle cx="250.66" cy="303.44" r="0.28" fill="#d8e6ff" opacity="0.53"/>
   <circle cx="475.46" cy="335.28" r="0.39" fill="#fff0d6" opacity="0.75"/>
   <circle cx="1778.47" cy="278.64" r="0.37" fill="#e8efff" opacity="0.73"/>
   <circle cx="1486.11" cy="292.16" r="0.29" fill="#fff0d6" opacity="0.42"/>
   <circle cx="563.27" cy="371.63" r="0.65" fill="#e8efff" opacity="0.77"/>
   <circle cx="1517.86" cy="101.38" r="1.13" fill="#fff0d6" opacity="0.19"/>
   <circle cx="1621.42" cy="93.29" r="1.31" fill="#fff0d6" opacity="0.30"/>
   <circle cx="976.64" cy="464.23" r="0.72" fill="#d8e6ff" opacity="0.58"/>
   <circle cx="1274.54" cy="234.02" r="0.29" fill="#d8e6ff" opacity="0.27"/>
   <circle cx="624.96" cy="314.25" r="1.52" fill="#dce9ff" opacity="0.69"/>
   <circle cx="1012.09" cy="403.61" r="0.28" fill="#e8efff" opacity="0.24"/>
   <circle cx="1137.88" cy="432.49" r="0.36" fill="#f5f3ed" opacity="0.40"/>
   <circle cx="1031.04" cy="455.84" r="1.32" fill="#e8efff" opacity="0.73"/>
   <circle cx="314.55" cy="414.41" r="0.46" fill="#fff0d6" opacity="0.73"/>
   <circle cx="1783.89" cy="178.90" r="0.28" fill="#fff0d6" opacity="0.59"/>
   <circle cx="1677.94" cy="181.25" r="0.36" fill="#d8e6ff" opacity="0.61"/>
   <circle cx="378.29" cy="87.17" r="0.84" fill="#d8e6ff" opacity="0.19"/>
   <circle cx="986.71" cy="386.94" r="0.28" fill="#fff0d6" opacity="0.52"/>
   <circle cx="94.36" cy="307.70" r="0.78" fill="#e8efff" opacity="0.46"/>
   <circle cx="1298.31" cy="228.08" r="0.37" fill="#dce9ff" opacity="0.63"/>
   <circle cx="57.90" cy="405.20" r="0.29" fill="#e8efff" opacity="0.52"/>
   <circle cx="371.23" cy="490.34" r="0.28" fill="#f5f3ed" opacity="0.59"/>
   <circle cx="111.22" cy="204.57" r="0.59" fill="#fff0d6" opacity="0.76"/>
   <circle cx="1719.02" cy="84.13" r="1.41" fill="#d8e6ff" opacity="0.51"/>
   <circle cx="486.29" cy="263.82" r="0.37" fill="#e8efff" opacity="0.57"/>
   <circle cx="728.86" cy="168.02" r="0.47" fill="#fff0d6" opacity="0.44"/>
   <circle cx="1608.09" cy="361.09" r="1.50" fill="#d8e6ff" opacity="0.34"/>
   <circle cx="134.95" cy="273.74" r="0.28" fill="#e8efff" opacity="0.40"/>
   <circle cx="1229.36" cy="352.20" r="0.36" fill="#dce9ff" opacity="0.31"/>
   <circle cx="1217.88" cy="213.12" r="0.53" fill="#d8e6ff" opacity="0.71"/>
   <circle cx="175.15" cy="324.72" r="1.09" fill="#fff0d6" opacity="0.74"/>
   <circle cx="45.01" cy="197.00" r="1.44" fill="#d8e6ff" opacity="0.44"/>
   <circle cx="1886.17" cy="299.48" r="0.28" fill="#dce9ff" opacity="0.83"/>
   <circle cx="1855.60" cy="69.17" r="0.55" fill="#dce9ff" opacity="0.69"/>
   <circle cx="1515.48" cy="45.00" r="0.28" fill="#dce9ff" opacity="0.44"/>
   <circle cx="1889.83" cy="403.70" r="0.28" fill="#dce9ff" opacity="0.61"/>
   <circle cx="1093.24" cy="388.07" r="0.29" fill="#e8efff" opacity="0.69"/>
   <circle cx="16.40" cy="70.77" r="0.28" fill="#e8efff" opacity="0.25"/>
   <circle cx="119.49" cy="228.96" r="0.53" fill="#e8efff" opacity="0.33"/>
   <circle cx="329.86" cy="441.43" r="0.29" fill="#dce9ff" opacity="0.58"/>
   <circle cx="260.65" cy="362.93" r="0.41" fill="#f5f3ed" opacity="0.68"/>
   <circle cx="1555.75" cy="218.14" r="0.67" fill="#f5f3ed" opacity="0.68"/>
   <circle cx="481.98" cy="323.25" r="0.35" fill="#d8e6ff" opacity="0.38"/>
   <circle cx="1012.08" cy="396.30" r="0.28" fill="#e8efff" opacity="0.31"/>
   <circle cx="1913.83" cy="156.94" r="0.28" fill="#d8e6ff" opacity="0.71"/>
   <circle cx="1049.88" cy="293.27" r="0.35" fill="#fff0d6" opacity="0.45"/>
   <circle cx="83.47" cy="245.77" r="1.09" fill="#dce9ff" opacity="0.52"/>
   <circle cx="1558.42" cy="160.69" r="1.24" fill="#e8efff" opacity="0.23"/>
   <circle cx="881.63" cy="19.91" r="1.40" fill="#dce9ff" opacity="0.34"/>
   <circle cx="1095.86" cy="249.10" r="0.28" fill="#fff0d6" opacity="0.27"/>
   <circle cx="418.16" cy="220.43" r="0.35" fill="#dce9ff" opacity="0.68"/>
   <circle cx="841.02" cy="273.63" r="0.88" fill="#fff0d6" opacity="0.49"/>
   <circle cx="1620.65" cy="212.34" r="0.55" fill="#dce9ff" opacity="0.82"/>
   <circle cx="71.98" cy="158.62" r="0.28" fill="#f5f3ed" opacity="0.73"/>
   <circle cx="993.47" cy="132.05" r="0.73" fill="#d8e6ff" opacity="0.36"/>
   <circle cx="903.55" cy="279.88" r="0.86" fill="#dce9ff" opacity="0.30"/>
   <circle cx="289.36" cy="117.36" r="0.29" fill="#dce9ff" opacity="0.76"/>
   <circle cx="1061.88" cy="439.92" r="0.28" fill="#d8e6ff" opacity="0.25"/>
   <circle cx="1255.21" cy="296.62" r="0.28" fill="#f5f3ed" opacity="0.32"/>
   <circle cx="1780.16" cy="299.11" r="0.28" fill="#f5f3ed" opacity="0.73"/>
   <circle cx="1909.15" cy="239.95" r="0.37" fill="#fff0d6" opacity="0.23"/>
   <circle cx="185.71" cy="172.25" r="0.43" fill="#fff0d6" opacity="0.53"/>
   <circle cx="281.73" cy="193.32" r="1.15" fill="#d8e6ff" opacity="0.30"/>
   <circle cx="224.30" cy="216.30" r="0.28" fill="#e8efff" opacity="0.45"/>
   <circle cx="1313.84" cy="280.49" r="0.29" fill="#e8efff" opacity="0.46"/>
   <circle cx="500.35" cy="316.90" r="1.00" fill="#e8efff" opacity="0.61"/>
   <circle cx="1156.86" cy="195.45" r="0.28" fill="#e8efff" opacity="0.73"/>
   <circle cx="373.71" cy="348.69" r="1.47" fill="#dce9ff" opacity="0.46"/>
   <circle cx="812.65" cy="340.71" r="0.56" fill="#f5f3ed" opacity="0.58"/>
   <circle cx="813.82" cy="361.42" r="0.28" fill="#f5f3ed" opacity="0.56"/>
   <circle cx="1901.27" cy="281.21" r="0.31" fill="#f5f3ed" opacity="0.66"/>
   <circle cx="187.07" cy="175.47" r="1.15" fill="#dce9ff" opacity="0.30"/>
   <circle cx="827.50" cy="308.51" r="0.28" fill="#e8efff" opacity="0.58"/>
   <circle cx="1681.90" cy="196.29" r="0.28" fill="#e8efff" opacity="0.29"/>
   <circle cx="1708.72" cy="200.23" r="0.93" fill="#d8e6ff" opacity="0.38"/>
   <circle cx="1025.52" cy="243.39" r="0.30" fill="#dce9ff" opacity="0.68"/>
   <circle cx="1426.03" cy="275.72" r="0.28" fill="#dce9ff" opacity="0.71"/>
   <circle cx="1090.98" cy="246.65" r="0.34" fill="#dce9ff" opacity="0.79"/>
   <circle cx="1096.34" cy="369.21" r="0.34" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="1026.20" cy="257.98" r="0.28" fill="#fff0d6" opacity="0.28"/>
   <circle cx="1706.19" cy="229.07" r="0.28" fill="#f5f3ed" opacity="0.55"/>
   <circle cx="1234.44" cy="226.85" r="0.31" fill="#e8efff" opacity="0.54"/>
   <circle cx="862.74" cy="191.32" r="0.30" fill="#f5f3ed" opacity="0.57"/>
   <circle cx="905.56" cy="528.68" r="1.28" fill="#dce9ff" opacity="0.27"/>
   <circle cx="1679.13" cy="80.86" r="0.28" fill="#d8e6ff" opacity="0.55"/>
   <circle cx="1523.90" cy="315.80" r="0.34" fill="#d8e6ff" opacity="0.50"/>
   <circle cx="1290.58" cy="385.16" r="0.28" fill="#e8efff" opacity="0.27"/>
   <circle cx="472.42" cy="18.15" r="0.29" fill="#fff0d6" opacity="0.26"/>
   <circle cx="1662.52" cy="27.84" r="0.29" fill="#fff0d6" opacity="0.43"/>
   <circle cx="1261.96" cy="334.53" r="0.29" fill="#fff0d6" opacity="0.56"/>
   <circle cx="157.44" cy="527.80" r="0.60" fill="#f5f3ed" opacity="0.75"/>
   <circle cx="927.46" cy="348.34" r="1.40" fill="#fff0d6" opacity="0.58"/>
   <circle cx="100.82" cy="267.53" r="0.57" fill="#fff0d6" opacity="0.28"/>
   <circle cx="1040.38" cy="421.08" r="0.58" fill="#dce9ff" opacity="0.49"/>
   <circle cx="1292.12" cy="517.22" r="0.65" fill="#e8efff" opacity="0.24"/>
   <circle cx="454.58" cy="326.69" r="0.53" fill="#d8e6ff" opacity="0.33"/>
   <circle cx="234.94" cy="273.87" r="0.54" fill="#e8efff" opacity="0.61"/>
   <circle cx="1854.61" cy="83.39" r="1.13" fill="#d8e6ff" opacity="0.55"/>
   <circle cx="355.12" cy="262.00" r="0.57" fill="#e8efff" opacity="0.23"/>
   <circle cx="1118.51" cy="293.02" r="0.29" fill="#dce9ff" opacity="0.34"/>
   <circle cx="643.36" cy="265.09" r="0.28" fill="#e8efff" opacity="0.47"/>
   <circle cx="1789.72" cy="273.13" r="0.28" fill="#f5f3ed" opacity="0.50"/>
   <circle cx="284.73" cy="91.39" r="0.29" fill="#fff0d6" opacity="0.80"/>
   <circle cx="594.15" cy="470.94" r="0.50" fill="#d8e6ff" opacity="0.43"/>
   <circle cx="1794.33" cy="103.88" r="0.67" fill="#d8e6ff" opacity="0.64"/>
   <circle cx="902.99" cy="93.14" r="0.30" fill="#d8e6ff" opacity="0.70"/>
   <circle cx="1441.25" cy="109.31" r="1.01" fill="#d8e6ff" opacity="0.39"/>
   <circle cx="1454.24" cy="137.16" r="0.31" fill="#d8e6ff" opacity="0.31"/>
   <circle cx="149.14" cy="457.84" r="0.55" fill="#fff0d6" opacity="0.26"/>
   <circle cx="1223.15" cy="253.64" r="0.35" fill="#f5f3ed" opacity="0.31"/>
   <circle cx="1352.10" cy="432.82" r="0.28" fill="#dce9ff" opacity="0.30"/>
   <circle cx="681.01" cy="320.58" r="0.54" fill="#e8efff" opacity="0.82"/>
   <circle cx="1695.15" cy="162.38" r="0.43" fill="#e8efff" opacity="0.19"/>
   <circle cx="1104.44" cy="196.76" r="1.05" fill="#d8e6ff" opacity="0.79"/>
   <circle cx="832.98" cy="182.41" r="1.47" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="1335.77" cy="178.07" r="0.60" fill="#e8efff" opacity="0.20"/>
   <circle cx="1227.67" cy="124.36" r="0.67" fill="#e8efff" opacity="0.22"/>
   <circle cx="884.05" cy="387.44" r="0.29" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="1774.74" cy="163.66" r="1.06" fill="#e8efff" opacity="0.45"/>
   <circle cx="1704.26" cy="172.22" r="1.46" fill="#dce9ff" opacity="0.42"/>
   <circle cx="1088.11" cy="265.55" r="1.13" fill="#d8e6ff" opacity="0.83"/>
   <circle cx="1304.77" cy="193.14" r="0.38" fill="#fff0d6" opacity="0.40"/>
   <circle cx="911.47" cy="253.23" r="0.28" fill="#fff0d6" opacity="0.19"/>
   <circle cx="257.86" cy="326.78" r="0.28" fill="#fff0d6" opacity="0.52"/>
   <circle cx="1217.38" cy="374.83" r="0.64" fill="#fff0d6" opacity="0.68"/>
   <circle cx="1833.93" cy="245.15" r="0.28" fill="#fff0d6" opacity="0.69"/>
   <circle cx="567.35" cy="355.94" r="0.30" fill="#dce9ff" opacity="0.32"/>
   <circle cx="97.57" cy="334.31" r="0.38" fill="#e8efff" opacity="0.74"/>
   <circle cx="1148.40" cy="349.90" r="0.29" fill="#dce9ff" opacity="0.82"/>
   <circle cx="1486.31" cy="146.14" r="0.28" fill="#d8e6ff" opacity="0.76"/>
   <circle cx="1573.52" cy="148.35" r="0.29" fill="#fff0d6" opacity="0.50"/>
   <circle cx="1402.29" cy="198.47" r="0.28" fill="#d8e6ff" opacity="0.73"/>
   <circle cx="1108.66" cy="223.99" r="1.27" fill="#e8efff" opacity="0.51"/>
   <circle cx="1366.06" cy="179.47" r="0.71" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="1665.81" cy="87.86" r="1.00" fill="#e8efff" opacity="0.53"/>
   <circle cx="745.27" cy="452.85" r="0.39" fill="#fff0d6" opacity="0.72"/>
   <circle cx="332.48" cy="490.33" r="0.48" fill="#e8efff" opacity="0.64"/>
   <circle cx="230.43" cy="405.23" r="1.53" fill="#fff0d6" opacity="0.76"/>
   <circle cx="629.29" cy="507.75" r="0.76" fill="#f5f3ed" opacity="0.51"/>
   <circle cx="1481.83" cy="51.08" r="0.44" fill="#d8e6ff" opacity="0.40"/>
   <circle cx="425.20" cy="444.72" r="0.32" fill="#e8efff" opacity="0.42"/>
   <circle cx="1487.86" cy="244.12" r="0.34" fill="#f5f3ed" opacity="0.41"/>
   <circle cx="1093.08" cy="373.72" r="0.29" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="447.09" cy="208.49" r="0.42" fill="#dce9ff" opacity="0.63"/>
   <circle cx="1829.44" cy="193.26" r="0.28" fill="#dce9ff" opacity="0.41"/>
   <circle cx="767.45" cy="403.31" r="0.29" fill="#d8e6ff" opacity="0.19"/>
   <circle cx="1242.28" cy="46.83" r="0.78" fill="#fff0d6" opacity="0.41"/>
   <circle cx="1891.09" cy="326.65" r="0.29" fill="#d8e6ff" opacity="0.81"/>
   <circle cx="1230.19" cy="255.37" r="1.51" fill="#dce9ff" opacity="0.18"/>
   <circle cx="1416.16" cy="449.29" r="0.68" fill="#f5f3ed" opacity="0.32"/>
   <circle cx="186.99" cy="111.70" r="0.29" fill="#f5f3ed" opacity="0.80"/>
   <circle cx="1280.01" cy="113.91" r="0.28" fill="#e8efff" opacity="0.45"/>
   <circle cx="1630.78" cy="307.21" r="0.29" fill="#e8efff" opacity="0.19"/>
   <circle cx="1033.72" cy="321.47" r="0.34" fill="#e8efff" opacity="0.64"/>
   <circle cx="38.84" cy="184.79" r="1.32" fill="#f5f3ed" opacity="0.32"/>
   <circle cx="327.63" cy="477.80" r="0.28" fill="#fff0d6" opacity="0.59"/>
   <circle cx="1375.68" cy="372.94" r="0.63" fill="#dce9ff" opacity="0.54"/>
   <circle cx="1789.02" cy="297.65" r="0.28" fill="#d8e6ff" opacity="0.67"/>
   <circle cx="1428.69" cy="189.21" r="1.17" fill="#d8e6ff" opacity="0.44"/>
   <circle cx="879.20" cy="287.81" r="0.30" fill="#fff0d6" opacity="0.72"/>
   <circle cx="533.38" cy="299.35" r="0.83" fill="#f5f3ed" opacity="0.49"/>
   <circle cx="1199.69" cy="372.94" r="0.28" fill="#d8e6ff" opacity="0.33"/>
   <circle cx="1017.50" cy="298.45" r="0.96" fill="#fff0d6" opacity="0.38"/>
   <circle cx="1061.18" cy="350.65" r="0.29" fill="#dce9ff" opacity="0.66"/>
   <circle cx="690.44" cy="412.60" r="0.34" fill="#f5f3ed" opacity="0.53"/>
   <circle cx="1448.04" cy="120.41" r="0.28" fill="#fff0d6" opacity="0.82"/>
   <circle cx="533.40" cy="114.76" r="0.48" fill="#e8efff" opacity="0.54"/>
   <circle cx="837.08" cy="333.71" r="0.63" fill="#e8efff" opacity="0.83"/>
   <circle cx="860.69" cy="358.03" r="0.57" fill="#d8e6ff" opacity="0.65"/>
   <circle cx="413.35" cy="193.55" r="0.84" fill="#e8efff" opacity="0.20"/>
   <circle cx="495.86" cy="390.72" r="0.32" fill="#f5f3ed" opacity="0.73"/>
   <circle cx="429.34" cy="382.93" r="0.34" fill="#d8e6ff" opacity="0.66"/>
   <circle cx="104.09" cy="168.10" r="0.29" fill="#dce9ff" opacity="0.52"/>
   <circle cx="1729.00" cy="173.80" r="0.97" fill="#e8efff" opacity="0.45"/>
   <circle cx="337.71" cy="448.64" r="0.28" fill="#fff0d6" opacity="0.59"/>
   <circle cx="283.19" cy="322.19" r="0.46" fill="#e8efff" opacity="0.60"/>
   <circle cx="409.83" cy="331.52" r="0.81" fill="#e8efff" opacity="0.65"/>
   <circle cx="1746.56" cy="36.71" r="0.32" fill="#fff0d6" opacity="0.45"/>
   <circle cx="870.37" cy="517.77" r="0.29" fill="#e8efff" opacity="0.52"/>
   <circle cx="1321.02" cy="122.54" r="0.28" fill="#fff0d6" opacity="0.27"/>
   <circle cx="1306.57" cy="60.01" r="0.77" fill="#fff0d6" opacity="0.74"/>
   <circle cx="316.65" cy="211.44" r="0.53" fill="#f5f3ed" opacity="0.79"/>
   <circle cx="1561.37" cy="23.28" r="0.66" fill="#f5f3ed" opacity="0.19"/>
   <circle cx="438.93" cy="270.63" r="0.28" fill="#fff0d6" opacity="0.52"/>
   <circle cx="663.94" cy="463.11" r="0.55" fill="#dce9ff" opacity="0.25"/>
   <circle cx="1520.50" cy="310.10" r="0.52" fill="#dce9ff" opacity="0.58"/>
   <circle cx="607.09" cy="210.04" r="1.22" fill="#dce9ff" opacity="0.63"/>
   <circle cx="946.69" cy="345.95" r="0.30" fill="#d8e6ff" opacity="0.45"/>
   <circle cx="1871.86" cy="59.46" r="0.56" fill="#f5f3ed" opacity="0.79"/>
   <circle cx="504.28" cy="304.78" r="0.28" fill="#e8efff" opacity="0.73"/>
   <circle cx="0.51" cy="182.94" r="0.41" fill="#fff0d6" opacity="0.68"/>
   <circle cx="479.77" cy="414.10" r="0.31" fill="#fff0d6" opacity="0.56"/>
   <circle cx="945.92" cy="418.97" r="0.33" fill="#e8efff" opacity="0.22"/>
   <circle cx="177.25" cy="211.39" r="0.34" fill="#e8efff" opacity="0.37"/>
   <circle cx="1522.02" cy="65.70" r="0.28" fill="#e8efff" opacity="0.69"/>
   <circle cx="581.56" cy="184.20" r="0.28" fill="#e8efff" opacity="0.38"/>
   <circle cx="941.11" cy="317.08" r="0.97" fill="#dce9ff" opacity="0.20"/>
   <circle cx="52.93" cy="80.91" r="0.28" fill="#fff0d6" opacity="0.42"/>
   <circle cx="875.11" cy="443.62" r="0.28" fill="#f5f3ed" opacity="0.29"/>
   <circle cx="1659.89" cy="155.06" r="0.28" fill="#fff0d6" opacity="0.36"/>
   <circle cx="242.44" cy="455.59" r="0.30" fill="#e8efff" opacity="0.18"/>
   <circle cx="1845.53" cy="53.85" r="0.28" fill="#e8efff" opacity="0.22"/>
   <circle cx="764.96" cy="391.82" r="0.43" fill="#dce9ff" opacity="0.58"/>
   <circle cx="326.17" cy="256.56" r="0.63" fill="#d8e6ff" opacity="0.70"/>
   <circle cx="1721.90" cy="128.86" r="0.28" fill="#d8e6ff" opacity="0.72"/>
   <circle cx="1214.08" cy="485.14" r="0.34" fill="#e8efff" opacity="0.49"/>
   <circle cx="948.32" cy="1.04" r="0.28" fill="#d8e6ff" opacity="0.58"/>
   <circle cx="507.93" cy="259.10" r="0.30" fill="#f5f3ed" opacity="0.51"/>
   <circle cx="625.50" cy="229.19" r="1.43" fill="#e8efff" opacity="0.47"/>
   <circle cx="1537.32" cy="4.09" r="0.38" fill="#dce9ff" opacity="0.30"/>
   <circle cx="853.48" cy="325.88" r="0.50" fill="#d8e6ff" opacity="0.60"/>
   <circle cx="136.21" cy="223.95" r="0.86" fill="#d8e6ff" opacity="0.80"/>
   <circle cx="1262.16" cy="342.59" r="0.28" fill="#fff0d6" opacity="0.37"/>
   <circle cx="1917.66" cy="428.00" r="0.33" fill="#dce9ff" opacity="0.22"/>
   <circle cx="125.00" cy="489.67" r="0.50" fill="#d8e6ff" opacity="0.71"/>
   <circle cx="571.88" cy="132.95" r="0.36" fill="#fff0d6" opacity="0.55"/>
   <circle cx="1171.22" cy="406.00" r="0.28" fill="#fff0d6" opacity="0.32"/>
   <circle cx="414.17" cy="316.06" r="0.55" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="511.97" cy="476.63" r="0.29" fill="#f5f3ed" opacity="0.33"/>
   <circle cx="1826.02" cy="67.61" r="0.47" fill="#f5f3ed" opacity="0.48"/>
   <circle cx="1220.26" cy="298.18" r="0.91" fill="#f5f3ed" opacity="0.59"/>
   <circle cx="1270.89" cy="465.67" r="0.28" fill="#dce9ff" opacity="0.41"/>
   <circle cx="1495.98" cy="57.29" r="0.30" fill="#d8e6ff" opacity="0.62"/>
   <circle cx="660.88" cy="273.39" r="0.28" fill="#dce9ff" opacity="0.23"/>
   <circle cx="354.74" cy="455.37" r="0.28" fill="#fff0d6" opacity="0.45"/>
   <circle cx="444.71" cy="70.51" r="0.28" fill="#dce9ff" opacity="0.30"/>
   <circle cx="989.21" cy="262.41" r="0.92" fill="#fff0d6" opacity="0.26"/>
   <circle cx="1596.98" cy="198.42" r="1.45" fill="#d8e6ff" opacity="0.76"/>
   <circle cx="1360.67" cy="134.89" r="0.52" fill="#d8e6ff" opacity="0.82"/>
   <circle cx="583.05" cy="12.22" r="0.29" fill="#d8e6ff" opacity="0.46"/>
   <circle cx="1705.97" cy="331.89" r="0.61" fill="#d8e6ff" opacity="0.61"/>
   <circle cx="696.73" cy="282.94" r="0.29" fill="#dce9ff" opacity="0.20"/>
   <circle cx="1374.81" cy="494.83" r="0.35" fill="#d8e6ff" opacity="0.34"/>
   <circle cx="990.07" cy="350.57" r="0.28" fill="#d8e6ff" opacity="0.24"/>
   <circle cx="740.05" cy="245.61" r="0.73" fill="#fff0d6" opacity="0.55"/>
   <circle cx="889.96" cy="63.04" r="1.35" fill="#d8e6ff" opacity="0.20"/>
   <circle cx="1259.27" cy="124.44" r="0.39" fill="#d8e6ff" opacity="0.30"/>
   <circle cx="497.96" cy="383.01" r="0.29" fill="#fff0d6" opacity="0.49"/>
   <circle cx="1640.11" cy="174.84" r="0.54" fill="#f5f3ed" opacity="0.33"/>
   <circle cx="1148.23" cy="51.26" r="0.28" fill="#e8efff" opacity="0.29"/>
   <circle cx="1179.60" cy="242.00" r="0.77" fill="#d8e6ff" opacity="0.46"/>
   <circle cx="752.67" cy="486.88" r="0.35" fill="#fff0d6" opacity="0.81"/>
   <circle cx="1779.99" cy="276.09" r="0.66" fill="#fff0d6" opacity="0.68"/>
   <circle cx="1674.12" cy="133.68" r="1.13" fill="#f5f3ed" opacity="0.26"/>
   <circle cx="1039.30" cy="500.59" r="0.76" fill="#fff0d6" opacity="0.34"/>
   <circle cx="1523.99" cy="188.26" r="0.34" fill="#fff0d6" opacity="0.49"/>
   <circle cx="1809.67" cy="50.48" r="0.29" fill="#dce9ff" opacity="0.59"/>
   <circle cx="327.76" cy="301.62" r="1.48" fill="#e8efff" opacity="0.46"/>
   <circle cx="1019.66" cy="312.82" r="0.64" fill="#d8e6ff" opacity="0.83"/>
   <circle cx="1262.52" cy="140.41" r="1.26" fill="#f5f3ed" opacity="0.27"/>
   <circle cx="930.56" cy="368.74" r="0.28" fill="#dce9ff" opacity="0.27"/>
   <circle cx="395.54" cy="510.22" r="0.28" fill="#dce9ff" opacity="0.51"/>
   <circle cx="1585.66" cy="121.02" r="0.57" fill="#fff0d6" opacity="0.79"/>
   <circle cx="620.89" cy="371.63" r="0.29" fill="#d8e6ff" opacity="0.79"/>
   <circle cx="232.26" cy="220.20" r="0.60" fill="#fff0d6" opacity="0.24"/>
   <circle cx="204.18" cy="244.98" r="0.32" fill="#fff0d6" opacity="0.50"/>
   <circle cx="1878.51" cy="166.86" r="0.28" fill="#d8e6ff" opacity="0.47"/>
   <circle cx="1533.04" cy="24.64" r="0.28" fill="#d8e6ff" opacity="0.81"/>
   <circle cx="151.14" cy="184.97" r="0.67" fill="#d8e6ff" opacity="0.28"/>
   <circle cx="1914.96" cy="199.78" r="0.31" fill="#dce9ff" opacity="0.41"/>
   <circle cx="168.32" cy="298.28" r="0.28" fill="#f5f3ed" opacity="0.27"/>
   <circle cx="544.49" cy="139.60" r="1.27" fill="#e8efff" opacity="0.62"/>
   <circle cx="904.73" cy="494.56" r="0.29" fill="#d8e6ff" opacity="0.61"/>
   <circle cx="292.65" cy="227.81" r="0.28" fill="#dce9ff" opacity="0.55"/>
   <circle cx="1221.04" cy="164.46" r="0.31" fill="#dce9ff" opacity="0.73"/>
   <circle cx="1056.77" cy="462.06" r="0.28" fill="#e8efff" opacity="0.25"/>
   <circle cx="453.37" cy="532.64" r="0.32" fill="#dce9ff" opacity="0.76"/>
   <circle cx="1252.77" cy="318.59" r="0.54" fill="#f5f3ed" opacity="0.68"/>
   <circle cx="465.45" cy="111.56" r="0.45" fill="#fff0d6" opacity="0.80"/>
   <circle cx="672.35" cy="110.86" r="0.30" fill="#d8e6ff" opacity="0.47"/>
   <circle cx="988.31" cy="369.91" r="0.28" fill="#e8efff" opacity="0.42"/>
   <circle cx="343.77" cy="271.46" r="0.28" fill="#dce9ff" opacity="0.20"/>
   <circle cx="605.78" cy="242.25" r="0.68" fill="#d8e6ff" opacity="0.43"/>
   <circle cx="207.84" cy="526.50" r="1.20" fill="#f5f3ed" opacity="0.57"/>
   <circle cx="1466.56" cy="317.29" r="0.30" fill="#e8efff" opacity="0.81"/>
   <circle cx="560.16" cy="302.31" r="0.29" fill="#d8e6ff" opacity="0.23"/>
   <circle cx="317.23" cy="162.07" r="0.32" fill="#f5f3ed" opacity="0.40"/>
   <circle cx="121.00" cy="292.22" r="0.34" fill="#fff0d6" opacity="0.32"/>
   <circle cx="596.54" cy="460.28" r="0.51" fill="#fff0d6" opacity="0.43"/>
   <circle cx="1840.31" cy="108.34" r="0.28" fill="#f5f3ed" opacity="0.22"/>
   <circle cx="297.17" cy="279.63" r="0.84" fill="#f5f3ed" opacity="0.41"/>
   <circle cx="1112.59" cy="479.09" r="0.35" fill="#fff0d6" opacity="0.19"/>
   <circle cx="1484.09" cy="175.51" r="0.79" fill="#f5f3ed" opacity="0.34"/>
   <circle cx="1796.44" cy="302.73" r="1.39" fill="#d8e6ff" opacity="0.19"/>
   <circle cx="274.14" cy="282.92" r="1.38" fill="#f5f3ed" opacity="0.72"/>
   <circle cx="346.50" cy="103.84" r="0.28" fill="#dce9ff" opacity="0.27"/>
   <circle cx="487.79" cy="480.09" r="0.32" fill="#dce9ff" opacity="0.49"/>
   <circle cx="404.12" cy="158.25" r="0.50" fill="#fff0d6" opacity="0.69"/>
   <circle cx="954.44" cy="258.79" r="0.39" fill="#fff0d6" opacity="0.56"/>
   <circle cx="1817.34" cy="304.18" r="1.37" fill="#dce9ff" opacity="0.56"/>
   <circle cx="661.50" cy="185.33" r="0.28" fill="#dce9ff" opacity="0.29"/>
   <circle cx="397.45" cy="198.20" r="0.29" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="1622.36" cy="210.21" r="0.80" fill="#dce9ff" opacity="0.26"/>
   <circle cx="446.64" cy="314.08" r="0.77" fill="#dce9ff" opacity="0.68"/>
   <circle cx="322.03" cy="122.62" r="0.88" fill="#fff0d6" opacity="0.66"/>
   <circle cx="287.12" cy="16.46" r="0.79" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="1452.18" cy="482.95" r="0.97" fill="#fff0d6" opacity="0.43"/>
   <circle cx="733.15" cy="325.79" r="1.51" fill="#d8e6ff" opacity="0.37"/>
   <circle cx="805.82" cy="524.57" r="0.51" fill="#fff0d6" opacity="0.54"/>
   <circle cx="1868.24" cy="195.14" r="0.28" fill="#d8e6ff" opacity="0.22"/>
   <circle cx="1869.09" cy="168.84" r="0.53" fill="#d8e6ff" opacity="0.30"/>
   <circle cx="749.33" cy="371.45" r="0.32" fill="#f5f3ed" opacity="0.69"/>
   <circle cx="604.87" cy="299.34" r="0.63" fill="#f5f3ed" opacity="0.52"/>
   <circle cx="1069.07" cy="255.43" r="0.28" fill="#f5f3ed" opacity="0.22"/>
   <circle cx="999.40" cy="332.05" r="1.16" fill="#d8e6ff" opacity="0.47"/>
   <circle cx="1711.90" cy="394.16" r="1.50" fill="#d8e6ff" opacity="0.78"/>
   <circle cx="47.20" cy="196.25" r="0.30" fill="#d8e6ff" opacity="0.68"/>
   <circle cx="1870.65" cy="256.44" r="0.28" fill="#fff0d6" opacity="0.81"/>
   <circle cx="1112.97" cy="134.49" r="0.87" fill="#d8e6ff" opacity="0.80"/>
   <circle cx="1211.31" cy="127.23" r="0.87" fill="#fff0d6" opacity="0.58"/>
   <circle cx="1260.58" cy="255.28" r="0.32" fill="#fff0d6" opacity="0.75"/>
   <circle cx="1229.21" cy="281.31" r="0.41" fill="#f5f3ed" opacity="0.75"/>
   <circle cx="9.66" cy="200.86" r="0.98" fill="#f5f3ed" opacity="0.24"/>
   <circle cx="449.19" cy="276.02" r="0.31" fill="#e8efff" opacity="0.31"/>
   <circle cx="1622.38" cy="113.04" r="0.30" fill="#f5f3ed" opacity="0.29"/>
   <circle cx="1393.93" cy="51.52" r="0.28" fill="#f5f3ed" opacity="0.38"/>
   <circle cx="144.13" cy="124.83" r="0.53" fill="#d8e6ff" opacity="0.49"/>
   <circle cx="51.94" cy="517.84" r="0.37" fill="#dce9ff" opacity="0.35"/>
   <circle cx="1257.13" cy="437.16" r="0.44" fill="#d8e6ff" opacity="0.24"/>
   <circle cx="839.34" cy="304.65" r="0.29" fill="#f5f3ed" opacity="0.65"/>
   <circle cx="839.50" cy="214.54" r="0.28" fill="#dce9ff" opacity="0.24"/>
   <circle cx="492.67" cy="233.26" r="0.30" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="1070.03" cy="363.31" r="0.28" fill="#dce9ff" opacity="0.29"/>
   <circle cx="1226.72" cy="351.18" r="0.41" fill="#fff0d6" opacity="0.69"/>
   <circle cx="664.88" cy="396.73" r="0.28" fill="#dce9ff" opacity="0.28"/>
   <circle cx="527.54" cy="489.12" r="0.28" fill="#f5f3ed" opacity="0.73"/>
   <circle cx="1822.18" cy="235.93" r="0.28" fill="#dce9ff" opacity="0.42"/>
   <circle cx="1030.96" cy="368.53" r="0.28" fill="#dce9ff" opacity="0.19"/>
   <circle cx="63.77" cy="284.76" r="0.36" fill="#f5f3ed" opacity="0.41"/>
   <circle cx="1205.68" cy="422.44" r="0.28" fill="#e8efff" opacity="0.80"/>
   <circle cx="582.91" cy="274.65" r="0.28" fill="#fff0d6" opacity="0.63"/>
   <circle cx="336.87" cy="172.31" r="0.31" fill="#dce9ff" opacity="0.64"/>
   <circle cx="1657.44" cy="100.80" r="0.29" fill="#e8efff" opacity="0.27"/>
   <circle cx="1558.50" cy="178.18" r="1.14" fill="#fff0d6" opacity="0.56"/>
   <circle cx="1603.16" cy="68.55" r="0.47" fill="#fff0d6" opacity="0.23"/>
   <circle cx="1808.85" cy="252.72" r="0.32" fill="#d8e6ff" opacity="0.82"/>
   <circle cx="1874.19" cy="303.22" r="0.30" fill="#f5f3ed" opacity="0.66"/>
   <circle cx="1066.89" cy="439.20" r="0.29" fill="#dce9ff" opacity="0.59"/>
   <circle cx="718.88" cy="408.67" r="1.46" fill="#d8e6ff" opacity="0.79"/>
   <circle cx="1678.32" cy="184.58" r="0.31" fill="#dce9ff" opacity="0.56"/>
   <circle cx="1022.44" cy="349.27" r="0.31" fill="#e8efff" opacity="0.65"/>
   <circle cx="233.21" cy="329.24" r="0.37" fill="#dce9ff" opacity="0.34"/>
   <circle cx="525.22" cy="185.83" r="1.48" fill="#fff0d6" opacity="0.32"/>
   <circle cx="1358.48" cy="340.61" r="0.99" fill="#f5f3ed" opacity="0.67"/>
   <circle cx="871.46" cy="387.29" r="0.32" fill="#d8e6ff" opacity="0.76"/>
   <circle cx="1097.78" cy="226.62" r="0.28" fill="#f5f3ed" opacity="0.29"/>
   <circle cx="219.62" cy="118.84" r="0.28" fill="#f5f3ed" opacity="0.27"/>
   <circle cx="415.24" cy="272.47" r="0.31" fill="#e8efff" opacity="0.83"/>
   <circle cx="1275.05" cy="338.31" r="0.28" fill="#d8e6ff" opacity="0.41"/>
   <circle cx="146.24" cy="195.02" r="1.18" fill="#dce9ff" opacity="0.80"/>
   <circle cx="1408.29" cy="264.29" r="0.91" fill="#fff0d6" opacity="0.21"/>
   <circle cx="1586.32" cy="206.55" r="0.30" fill="#dce9ff" opacity="0.19"/>
   <circle cx="260.72" cy="349.65" r="0.30" fill="#e8efff" opacity="0.64"/>
   <circle cx="523.45" cy="381.33" r="0.28" fill="#fff0d6" opacity="0.55"/>
   <circle cx="683.27" cy="348.38" r="1.50" fill="#d8e6ff" opacity="0.36"/>
   <circle cx="302.07" cy="354.50" r="0.37" fill="#d8e6ff" opacity="0.59"/>
   <circle cx="1675.64" cy="116.60" r="0.28" fill="#e8efff" opacity="0.48"/>
   <circle cx="1130.98" cy="54.75" r="0.76" fill="#e8efff" opacity="0.61"/>
   <circle cx="1801.03" cy="34.23" r="1.31" fill="#fff0d6" opacity="0.49"/>
   <circle cx="1044.86" cy="377.07" r="0.32" fill="#e8efff" opacity="0.74"/>
   <circle cx="473.78" cy="337.08" r="0.28" fill="#f5f3ed" opacity="0.55"/>
   <circle cx="1329.03" cy="235.50" r="0.40" fill="#d8e6ff" opacity="0.59"/>
   <circle cx="1868.53" cy="211.09" r="0.30" fill="#d8e6ff" opacity="0.35"/>
   <circle cx="1342.14" cy="91.46" r="0.28" fill="#fff0d6" opacity="0.51"/>
   <circle cx="467.87" cy="39.44" r="0.35" fill="#fff0d6" opacity="0.37"/>
   <circle cx="285.03" cy="476.11" r="0.29" fill="#e8efff" opacity="0.77"/>
   <circle cx="1020.23" cy="471.82" r="0.34" fill="#f5f3ed" opacity="0.59"/>
   <circle cx="1748.77" cy="58.61" r="1.23" fill="#d8e6ff" opacity="0.18"/>
   <circle cx="465.06" cy="68.32" r="0.95" fill="#f5f3ed" opacity="0.40"/>
   <circle cx="764.92" cy="342.57" r="0.33" fill="#e8efff" opacity="0.46"/>
   <circle cx="375.34" cy="84.24" r="0.30" fill="#f5f3ed" opacity="0.37"/>
   <circle cx="1402.19" cy="129.78" r="0.28" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="1356.58" cy="137.93" r="0.52" fill="#e8efff" opacity="0.37"/>
   <circle cx="118.01" cy="53.12" r="0.29" fill="#e8efff" opacity="0.37"/>
   <circle cx="1126.52" cy="276.17" r="0.72" fill="#d8e6ff" opacity="0.38"/>
   <circle cx="1849.95" cy="154.45" r="0.32" fill="#dce9ff" opacity="0.39"/>
   <circle cx="410.66" cy="300.99" r="0.28" fill="#e8efff" opacity="0.37"/>
   <circle cx="497.78" cy="197.09" r="0.36" fill="#d8e6ff" opacity="0.54"/>
   <circle cx="1686.34" cy="192.37" r="0.74" fill="#d8e6ff" opacity="0.59"/>
   <circle cx="1283.27" cy="231.32" r="0.52" fill="#e8efff" opacity="0.79"/>
   <circle cx="335.25" cy="265.85" r="0.43" fill="#dce9ff" opacity="0.33"/>
   <circle cx="559.42" cy="221.27" r="0.30" fill="#d8e6ff" opacity="0.70"/>
   <circle cx="879.90" cy="91.00" r="1.38" fill="#e8efff" opacity="0.19"/>
   <circle cx="1188.99" cy="175.46" r="0.41" fill="#f5f3ed" opacity="0.81"/>
   <circle cx="124.81" cy="298.82" r="1.44" fill="#e8efff" opacity="0.48"/>
   <circle cx="559.17" cy="469.97" r="0.38" fill="#f5f3ed" opacity="0.81"/>
   <circle cx="977.42" cy="496.22" r="0.34" fill="#dce9ff" opacity="0.30"/>
   <circle cx="335.67" cy="354.61" r="0.70" fill="#d8e6ff" opacity="0.30"/>
   <circle cx="524.58" cy="303.24" r="0.43" fill="#fff0d6" opacity="0.62"/>
   <circle cx="868.24" cy="486.80" r="0.28" fill="#f5f3ed" opacity="0.36"/>
   <circle cx="349.54" cy="383.09" r="0.30" fill="#d8e6ff" opacity="0.31"/>
   <circle cx="20.91" cy="469.85" r="0.64" fill="#f5f3ed" opacity="0.61"/>
   <circle cx="989.62" cy="370.95" r="1.33" fill="#dce9ff" opacity="0.19"/>
   <circle cx="1690.64" cy="123.10" r="0.28" fill="#d8e6ff" opacity="0.20"/>
   <circle cx="182.74" cy="357.03" r="0.28" fill="#f5f3ed" opacity="0.67"/>
   <circle cx="1033.87" cy="220.00" r="1.53" fill="#d8e6ff" opacity="0.56"/>
   <circle cx="26.35" cy="208.83" r="0.28" fill="#f5f3ed" opacity="0.62"/>
   <circle cx="431.13" cy="260.38" r="0.30" fill="#dce9ff" opacity="0.82"/>
   <circle cx="47.48" cy="286.43" r="0.33" fill="#f5f3ed" opacity="0.75"/>
   <circle cx="405.66" cy="218.10" r="0.70" fill="#fff0d6" opacity="0.45"/>
   <circle cx="33.10" cy="281.93" r="0.36" fill="#fff0d6" opacity="0.70"/>
   <circle cx="1086.96" cy="218.77" r="0.29" fill="#e8efff" opacity="0.55"/>
   <circle cx="1475.74" cy="138.92" r="0.32" fill="#f5f3ed" opacity="0.72"/>
   <circle cx="1653.21" cy="262.96" r="1.01" fill="#e8efff" opacity="0.22"/>
   <circle cx="894.23" cy="283.82" r="0.28" fill="#f5f3ed" opacity="0.75"/>
   <circle cx="805.18" cy="276.85" r="1.08" fill="#f5f3ed" opacity="0.78"/>
   <circle cx="48.97" cy="228.36" r="0.36" fill="#f5f3ed" opacity="0.60"/>
   <circle cx="1911.37" cy="312.12" r="0.28" fill="#d8e6ff" opacity="0.60"/>
   <circle cx="410.70" cy="444.61" r="0.90" fill="#d8e6ff" opacity="0.59"/>
   <circle cx="636.39" cy="277.49" r="0.28" fill="#e8efff" opacity="0.45"/>
   <circle cx="981.58" cy="488.77" r="0.82" fill="#d8e6ff" opacity="0.44"/>
   <circle cx="1582.03" cy="207.61" r="0.29" fill="#e8efff" opacity="0.62"/>
   <circle cx="1767.88" cy="154.14" r="1.23" fill="#f5f3ed" opacity="0.37"/>
   <circle cx="1392.38" cy="395.29" r="0.31" fill="#dce9ff" opacity="0.77"/>
   <circle cx="238.71" cy="253.88" r="0.34" fill="#dce9ff" opacity="0.31"/>
   <circle cx="1126.56" cy="456.93" r="0.56" fill="#dce9ff" opacity="0.68"/>
   <circle cx="1505.15" cy="169.60" r="1.45" fill="#d8e6ff" opacity="0.72"/>
   <circle cx="282.98" cy="197.91" r="0.70" fill="#d8e6ff" opacity="0.67"/>
   <circle cx="760.79" cy="410.71" r="1.23" fill="#dce9ff" opacity="0.70"/>
   <circle cx="1584.67" cy="507.66" r="0.31" fill="#e8efff" opacity="0.47"/>
   <circle cx="1008.15" cy="380.87" r="0.42" fill="#d8e6ff" opacity="0.20"/>
   <circle cx="1254.72" cy="513.27" r="0.62" fill="#dce9ff" opacity="0.48"/>
   <circle cx="390.83" cy="57.57" r="0.86" fill="#fff0d6" opacity="0.57"/>
   <circle cx="736.20" cy="284.42" r="0.28" fill="#d8e6ff" opacity="0.42"/>
   <circle cx="167.81" cy="214.19" r="0.33" fill="#f5f3ed" opacity="0.40"/>
   <circle cx="602.63" cy="198.44" r="0.29" fill="#fff0d6" opacity="0.62"/>
   <circle cx="1459.36" cy="298.46" r="0.94" fill="#e8efff" opacity="0.40"/>
   <circle cx="477.34" cy="361.22" r="0.68" fill="#dce9ff" opacity="0.52"/>
   <circle cx="135.27" cy="92.27" r="0.34" fill="#dce9ff" opacity="0.82"/>
   <circle cx="1395.06" cy="471.52" r="0.28" fill="#dce9ff" opacity="0.51"/>
   <circle cx="315.46" cy="220.39" r="0.31" fill="#d8e6ff" opacity="0.83"/>
   <circle cx="342.97" cy="18.92" r="0.29" fill="#fff0d6" opacity="0.35"/>
   <circle cx="527.90" cy="279.11" r="0.85" fill="#fff0d6" opacity="0.36"/>
   <circle cx="180.86" cy="363.96" r="0.28" fill="#d8e6ff" opacity="0.22"/>
   <circle cx="1447.20" cy="294.30" r="1.09" fill="#fff0d6" opacity="0.20"/>
   <circle cx="376.65" cy="7.29" r="0.28" fill="#dce9ff" opacity="0.59"/>
   <circle cx="551.64" cy="51.70" r="0.32" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="917.02" cy="238.34" r="0.88" fill="#f5f3ed" opacity="0.35"/>
   <circle cx="145.26" cy="272.03" r="0.40" fill="#d8e6ff" opacity="0.74"/>
   <circle cx="692.64" cy="379.06" r="0.29" fill="#d8e6ff" opacity="0.65"/>
   <circle cx="766.07" cy="408.97" r="0.72" fill="#dce9ff" opacity="0.34"/>
   <circle cx="1591.80" cy="127.26" r="0.28" fill="#fff0d6" opacity="0.59"/>
   <circle cx="487.49" cy="259.30" r="0.28" fill="#dce9ff" opacity="0.83"/>
   <circle cx="708.54" cy="400.42" r="0.28" fill="#dce9ff" opacity="0.71"/>
   <circle cx="1769.02" cy="103.67" r="0.28" fill="#d8e6ff" opacity="0.75"/>
   <circle cx="386.51" cy="268.17" r="0.31" fill="#dce9ff" opacity="0.80"/>
   <circle cx="242.32" cy="427.14" r="0.38" fill="#e8efff" opacity="0.24"/>
   <circle cx="373.76" cy="362.45" r="0.36" fill="#f5f3ed" opacity="0.42"/>
   <circle cx="1095.17" cy="373.38" r="0.29" fill="#dce9ff" opacity="0.37"/>
   <circle cx="1429.36" cy="246.42" r="0.31" fill="#fff0d6" opacity="0.64"/>
   <circle cx="1804.80" cy="443.68" r="0.69" fill="#fff0d6" opacity="0.82"/>
   <circle cx="292.12" cy="383.36" r="0.28" fill="#d8e6ff" opacity="0.54"/>
   <circle cx="34.06" cy="296.53" r="0.43" fill="#e8efff" opacity="0.76"/>
   <circle cx="1097.64" cy="34.59" r="0.60" fill="#e8efff" opacity="0.24"/>
   <circle cx="268.24" cy="383.01" r="0.47" fill="#f5f3ed" opacity="0.22"/>
   <circle cx="412.68" cy="234.67" r="0.85" fill="#dce9ff" opacity="0.56"/>
   <circle cx="671.77" cy="199.29" r="1.06" fill="#d8e6ff" opacity="0.79"/>
   <circle cx="290.08" cy="112.73" r="0.28" fill="#fff0d6" opacity="0.45"/>
   <circle cx="685.05" cy="366.72" r="0.45" fill="#dce9ff" opacity="0.70"/>
   <circle cx="1880.21" cy="319.28" r="0.28" fill="#fff0d6" opacity="0.40"/>
   <circle cx="177.43" cy="301.38" r="1.07" fill="#e8efff" opacity="0.32"/>
   <circle cx="1095.83" cy="241.29" r="0.28" fill="#f5f3ed" opacity="0.45"/>
   <circle cx="695.91" cy="378.98" r="0.61" fill="#e8efff" opacity="0.30"/>
   <circle cx="181.34" cy="324.31" r="0.28" fill="#f5f3ed" opacity="0.21"/>
   <circle cx="1187.13" cy="322.97" r="0.43" fill="#e8efff" opacity="0.69"/>
   <circle cx="37.48" cy="254.84" r="0.44" fill="#d8e6ff" opacity="0.23"/>
   <circle cx="1327.25" cy="108.19" r="0.53" fill="#dce9ff" opacity="0.39"/>
   <circle cx="73.36" cy="110.92" r="0.28" fill="#f5f3ed" opacity="0.26"/>
   <circle cx="1603.55" cy="57.97" r="0.29" fill="#dce9ff" opacity="0.33"/>
   <circle cx="1436.77" cy="210.09" r="0.28" fill="#f5f3ed" opacity="0.48"/>
   <circle cx="1007.19" cy="360.55" r="0.40" fill="#d8e6ff" opacity="0.47"/>
   <circle cx="26.94" cy="362.16" r="0.28" fill="#d8e6ff" opacity="0.58"/>
   <circle cx="382.19" cy="456.99" r="0.33" fill="#d8e6ff" opacity="0.77"/>
   <circle cx="1849.51" cy="457.93" r="0.78" fill="#e8efff" opacity="0.80"/>
   <circle cx="69.69" cy="281.79" r="0.28" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="479.12" cy="336.52" r="0.70" fill="#f5f3ed" opacity="0.77"/>
   <circle cx="1533.47" cy="253.41" r="0.85" fill="#fff0d6" opacity="0.71"/>
   <circle cx="698.63" cy="323.03" r="0.80" fill="#d8e6ff" opacity="0.37"/>
   <circle cx="807.17" cy="294.94" r="0.28" fill="#f5f3ed" opacity="0.76"/>
   <circle cx="1377.72" cy="217.92" r="0.31" fill="#f5f3ed" opacity="0.80"/>
   <circle cx="1711.75" cy="195.60" r="0.42" fill="#d8e6ff" opacity="0.57"/>
   <circle cx="1734.09" cy="99.78" r="0.56" fill="#e8efff" opacity="0.22"/>
   <circle cx="375.51" cy="417.80" r="1.22" fill="#e8efff" opacity="0.59"/>
   <circle cx="296.51" cy="253.21" r="0.92" fill="#dce9ff" opacity="0.29"/>
   <circle cx="1417.96" cy="208.20" r="0.28" fill="#dce9ff" opacity="0.30"/>
   <circle cx="527.62" cy="332.16" r="0.95" fill="#fff0d6" opacity="0.52"/>
   <circle cx="1045.37" cy="310.22" r="0.62" fill="#e8efff" opacity="0.76"/>
   <circle cx="18.54" cy="235.52" r="1.38" fill="#d8e6ff" opacity="0.32"/>
   <circle cx="1842.62" cy="368.72" r="0.30" fill="#f5f3ed" opacity="0.81"/>
   <circle cx="219.33" cy="304.29" r="0.59" fill="#fff0d6" opacity="0.30"/>
   <circle cx="1685.84" cy="150.39" r="0.28" fill="#fff0d6" opacity="0.23"/>
   <circle cx="25.12" cy="120.04" r="0.28" fill="#f5f3ed" opacity="0.47"/>
   <circle cx="1696.28" cy="180.73" r="0.55" fill="#d8e6ff" opacity="0.33"/>
   <circle cx="941.06" cy="33.47" r="1.40" fill="#f5f3ed" opacity="0.40"/>
   <circle cx="632.17" cy="394.08" r="0.28" fill="#e8efff" opacity="0.41"/>
   <circle cx="524.95" cy="378.42" r="0.44" fill="#d8e6ff" opacity="0.31"/>
   <circle cx="9.24" cy="413.72" r="0.29" fill="#e8efff" opacity="0.73"/>
   <circle cx="817.76" cy="194.20" r="0.30" fill="#d8e6ff" opacity="0.53"/>
   <circle cx="1654.41" cy="392.71" r="0.28" fill="#fff0d6" opacity="0.30"/>
   <circle cx="809.04" cy="323.64" r="0.52" fill="#fff0d6" opacity="0.34"/>
   <circle cx="644.34" cy="225.82" r="0.28" fill="#f5f3ed" opacity="0.64"/>
   <circle cx="464.50" cy="453.26" r="0.28" fill="#e8efff" opacity="0.48"/>
   <circle cx="106.46" cy="76.71" r="0.31" fill="#e8efff" opacity="0.48"/>
   <circle cx="595.02" cy="331.09" r="0.50" fill="#f5f3ed" opacity="0.56"/>
   <circle cx="205.77" cy="183.88" r="0.28" fill="#dce9ff" opacity="0.73"/>
   <circle cx="1248.02" cy="352.61" r="0.70" fill="#fff0d6" opacity="0.52"/>
   <circle cx="789.93" cy="237.96" r="0.28" fill="#fff0d6" opacity="0.34"/>
   <circle cx="1005.94" cy="231.31" r="0.31" fill="#f5f3ed" opacity="0.74"/>
   <circle cx="322.14" cy="283.70" r="0.28" fill="#d8e6ff" opacity="0.20"/>
   <circle cx="537.80" cy="235.74" r="0.50" fill="#d8e6ff" opacity="0.38"/>
   <circle cx="951.37" cy="451.22" r="1.48" fill="#e8efff" opacity="0.54"/>
   <circle cx="1176.02" cy="396.34" r="0.29" fill="#f5f3ed" opacity="0.42"/>
   <circle cx="606.80" cy="312.96" r="0.50" fill="#e8efff" opacity="0.52"/>
   <circle cx="1026.66" cy="442.68" r="1.29" fill="#f5f3ed" opacity="0.80"/>
   <circle cx="944.15" cy="255.49" r="0.68" fill="#fff0d6" opacity="0.46"/>
   <circle cx="980.25" cy="136.55" r="0.47" fill="#f5f3ed" opacity="0.51"/>
   <circle cx="703.36" cy="454.70" r="0.86" fill="#e8efff" opacity="0.59"/>
   <circle cx="768.94" cy="507.03" r="1.33" fill="#f5f3ed" opacity="0.79"/>
   <circle cx="1564.30" cy="132.11" r="1.26" fill="#fff0d6" opacity="0.66"/>
   <circle cx="1318.26" cy="51.63" r="1.31" fill="#d8e6ff" opacity="0.22"/>
   <circle cx="695.52" cy="388.76" r="1.39" fill="#d8e6ff" opacity="0.81"/>
   <circle cx="303.45" cy="351.24" r="0.54" fill="#dce9ff" opacity="0.43"/>
   <circle cx="63.28" cy="267.83" r="0.44" fill="#fff0d6" opacity="0.66"/>
   <circle cx="1732.59" cy="259.86" r="0.29" fill="#dce9ff" opacity="0.33"/>
   <circle cx="148.79" cy="195.22" r="0.55" fill="#fff0d6" opacity="0.32"/>
   <circle cx="1285.82" cy="214.86" r="1.10" fill="#fff0d6" opacity="0.27"/>
   <circle cx="1074.47" cy="197.30" r="0.28" fill="#dce9ff" opacity="0.53"/>
   <circle cx="387.02" cy="259.03" r="0.28" fill="#dce9ff" opacity="0.25"/>
   <circle cx="1390.05" cy="65.87" r="0.29" fill="#f5f3ed" opacity="0.48"/>
   <circle cx="1491.10" cy="79.02" r="1.26" fill="#e8efff" opacity="0.31"/>
   <circle cx="1852.96" cy="271.77" r="0.28" fill="#d8e6ff" opacity="0.81"/>
   <circle cx="595.91" cy="403.72" r="0.82" fill="#dce9ff" opacity="0.56"/>
   <circle cx="311.79" cy="217.35" r="0.29" fill="#e8efff" opacity="0.53"/>
   <circle cx="1033.70" cy="495.85" r="0.71" fill="#d8e6ff" opacity="0.77"/>
   <circle cx="1637.85" cy="275.87" r="0.30" fill="#dce9ff" opacity="0.63"/>
   <circle cx="759.94" cy="342.75" r="0.39" fill="#d8e6ff" opacity="0.81"/>
   <circle cx="1628.98" cy="34.11" r="0.58" fill="#f5f3ed" opacity="0.24"/>
   <circle cx="982.24" cy="200.96" r="0.34" fill="#dce9ff" opacity="0.56"/>
   <circle cx="1880.87" cy="107.61" r="0.32" fill="#fff0d6" opacity="0.77"/>
   <circle cx="452.21" cy="425.03" r="0.82" fill="#dce9ff" opacity="0.57"/>
   <circle cx="1747.11" cy="319.34" r="0.49" fill="#d8e6ff" opacity="0.64"/>
   <circle cx="1698.40" cy="102.51" r="1.02" fill="#dce9ff" opacity="0.61"/>
   <circle cx="723.70" cy="415.24" r="0.33" fill="#f5f3ed" opacity="0.61"/>
   <circle cx="1467.64" cy="238.16" r="0.35" fill="#d8e6ff" opacity="0.38"/>
   <circle cx="1742.90" cy="267.31" r="0.28" fill="#f5f3ed" opacity="0.38"/>
   <circle cx="1693.14" cy="158.39" r="0.33" fill="#dce9ff" opacity="0.46"/>
   <circle cx="1530.16" cy="258.39" r="0.59" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="1724.32" cy="221.44" r="0.35" fill="#f5f3ed" opacity="0.46"/>
   <circle cx="1153.55" cy="243.77" r="0.42" fill="#d8e6ff" opacity="0.51"/>
   <circle cx="117.58" cy="449.90" r="1.12" fill="#dce9ff" opacity="0.50"/>
   <circle cx="1526.80" cy="59.14" r="0.28" fill="#fff0d6" opacity="0.63"/>
   <circle cx="1257.49" cy="114.23" r="0.29" fill="#e8efff" opacity="0.55"/>
   <circle cx="1448.10" cy="336.63" r="1.33" fill="#f5f3ed" opacity="0.76"/>
   <circle cx="1273.88" cy="148.08" r="0.28" fill="#e8efff" opacity="0.44"/>
   <circle cx="1658.85" cy="199.64" r="0.36" fill="#e8efff" opacity="0.36"/>
   <circle cx="1782.59" cy="230.93" r="0.30" fill="#dce9ff" opacity="0.22"/>
   <circle cx="66.75" cy="394.63" r="0.28" fill="#e8efff" opacity="0.73"/>
   <circle cx="178.44" cy="311.08" r="0.32" fill="#dce9ff" opacity="0.83"/>
   <circle cx="36.47" cy="253.60" r="0.28" fill="#fff0d6" opacity="0.72"/>
   <circle cx="509.67" cy="472.59" r="0.33" fill="#fff0d6" opacity="0.26"/>
   <circle cx="445.14" cy="347.90" r="0.28" fill="#dce9ff" opacity="0.26"/>
   <circle cx="610.79" cy="484.01" r="0.28" fill="#e8efff" opacity="0.77"/>
   <circle cx="1417.99" cy="112.14" r="0.28" fill="#d8e6ff" opacity="0.21"/>
   <circle cx="31.09" cy="190.60" r="0.99" fill="#fff0d6" opacity="0.27"/>
   <circle cx="524.48" cy="178.14" r="0.29" fill="#fff0d6" opacity="0.40"/>
   <circle cx="924.49" cy="298.81" r="0.39" fill="#f5f3ed" opacity="0.44"/>
   <circle cx="1093.67" cy="488.73" r="0.96" fill="#d8e6ff" opacity="0.20"/>
   <circle cx="1761.18" cy="342.21" r="0.28" fill="#f5f3ed" opacity="0.52"/>
   <circle cx="1722.50" cy="151.85" r="0.34" fill="#fff0d6" opacity="0.70"/>
   <circle cx="98.19" cy="382.27" r="0.33" fill="#e8efff" opacity="0.48"/>
   <circle cx="230.87" cy="313.10" r="0.96" fill="#e8efff" opacity="0.24"/>
   <circle cx="1379.80" cy="103.16" r="0.70" fill="#dce9ff" opacity="0.79"/>
   <circle cx="526.70" cy="241.68" r="0.75" fill="#e8efff" opacity="0.19"/>
   <circle cx="422.56" cy="275.02" r="0.80" fill="#d8e6ff" opacity="0.63"/>
   <circle cx="1245.87" cy="66.97" r="0.31" fill="#f5f3ed" opacity="0.78"/>
   <circle cx="286.70" cy="329.89" r="1.44" fill="#f5f3ed" opacity="0.27"/>
   <circle cx="1565.05" cy="475.42" r="0.33" fill="#e8efff" opacity="0.50"/>
   <circle cx="643.00" cy="341.26" r="0.66" fill="#e8efff" opacity="0.68"/>
   <circle cx="1377.41" cy="339.06" r="0.35" fill="#e8efff" opacity="0.45"/>
   <circle cx="422.60" cy="313.82" r="0.36" fill="#e8efff" opacity="0.47"/>
   <circle cx="540.16" cy="171.71" r="0.29" fill="#fff0d6" opacity="0.75"/>
   <circle cx="149.33" cy="314.62" r="0.28" fill="#dce9ff" opacity="0.77"/>
   <circle cx="668.88" cy="352.78" r="0.28" fill="#dce9ff" opacity="0.58"/>
   <circle cx="1402.30" cy="139.19" r="0.37" fill="#dce9ff" opacity="0.18"/>
   <circle cx="485.36" cy="299.92" r="0.90" fill="#fff0d6" opacity="0.71"/>
   <circle cx="1732.28" cy="20.88" r="1.34" fill="#e8efff" opacity="0.41"/>
   <circle cx="1653.02" cy="272.36" r="0.47" fill="#e8efff" opacity="0.48"/>
   <circle cx="809.03" cy="344.06" r="1.46" fill="#f5f3ed" opacity="0.72"/>
   <circle cx="1296.91" cy="41.95" r="0.35" fill="#e8efff" opacity="0.73"/></g>
  <g id="nu-ce-bright-stars" data-depth="far">
   <circle cx="250" cy="158" r="2.1" fill="#f3f5ff" opacity=".82"/>
   <circle cx="612" cy="315" r="1.8" fill="#fff3df" opacity=".76"/>
   <circle cx="1160" cy="128" r="2.0" fill="#e9f2ff" opacity=".8"/>
   <circle cx="1518" cy="286" r="1.7" fill="#f4f2e9" opacity=".74"/>
   <circle cx="1790" cy="116" r="1.9" fill="#e8f0ff" opacity=".78"/>
  </g>
  <g id="nu-ce-polaris" data-object-type="reference-star"
   data-bearing="true-north" data-azimuth-deg="0"
   data-elevation-source="observer-latitude" data-preview-only="true"
   data-preview-anchor-x="960" data-preview-anchor-y="230"
   transform="translate(960 230)">
   <circle r="25" fill="url(#nu-ce-star-halo)" opacity=".38"/>
   <circle r="2.5" fill="#fffdf4" opacity=".96"/>
   <circle r="1" fill="#ffffff"/>
   <title>Polaris — north reference; apparent altitude is approximately the observer's geographic latitude.</title>
  </g>
  <g id="nu-ce-light-signals" opacity="0" aria-hidden="true">
   <metadata>
    <light-channel name="sun-key" consumer="NUAtmosphereLightingAdapter" enabled="false"/>
    <light-channel name="moon-fill" consumer="NUAtmosphereLightingAdapter" enabled="false"/>
    <light-channel name="reflected-only" consumer="NUAtmosphereLightingAdapter" enabled="false"/>
    <light-channel name="stellar-emission" consumer="NUAtmosphereLightingAdapter" enabled="false"/>
   </metadata>
  </g>
 </g>
</svg>
```

### src/celestial/celestial.css

- Original blob: `4a426e9202b3c60e86dc0a98065e1b8ff4227892`

```css
/* N.U Celestial overlay V8.4 — transparent layer above atmosphere */
#nu-celestial-root{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:1;overflow:hidden;pointer-events:none;isolation:isolate;contain:strict;opacity:var(--nu-ce-opacity,.86)}
#nu-celestial-root svg{display:block;width:100%;height:100%;overflow:hidden}
#nu-celestial-root [data-visual-class="art-direction-only"]{opacity:.42}
#nu-celestial-root [data-position-mode="art-direction-preview"]{opacity:.68}
#nu-celestial-root[data-quality="1"] [data-visual-class="art-direction-only"],
#nu-celestial-root[data-quality="2"] [data-visual-class="art-direction-only"]{display:none}
#nu-celestial-root[data-paused="true"]{visibility:hidden}
@media(prefers-reduced-motion:reduce){#nu-celestial-root *{animation:none!important;transition:none!important}}
```

### src/core/nu-game-kernel.js

- Original blob: `b74ca9dcf0c65c9e599a4cd1e6a5aaea483e209f`

```javascript
/* N.U Native Game Kernel — platform-neutral foundational systems.
 * No DOM, browser globals, network, CDN, or third-party runtime dependency.
 * Host adapters (web/native) are injected by the application shell.
 */
(function(root){"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
class EventBus{constructor(){this.map=new Map();}on(type,fn){if(!this.map.has(type))this.map.set(type,new Set());this.map.get(type).add(fn);return()=>this.map.get(type).delete(fn);}emit(type,data){for(const fn of this.map.get(type)||[])fn(data);}}
class EntityWorld{
 constructor(){this.next=1;this.entities=new Map();this.components=new Map();this.events=new EventBus();}
 create(tags=[]){const id=this.next++;this.entities.set(id,{id,tags:new Set(tags),active:true});this.events.emit("entity:created",{id});return id;}
 destroy(id){if(!this.entities.has(id))return false;this.entities.delete(id);for(const store of this.components.values())store.delete(id);this.events.emit("entity:destroyed",{id});return true;}
 add(id,type,value){if(!this.entities.has(id))throw Error("Unknown entity "+id);if(!this.components.has(type))this.components.set(type,new Map());this.components.get(type).set(id,value);return value;}
 get(id,type){return this.components.get(type)?.get(id);}
 remove(id,type){return this.components.get(type)?.delete(id)||false;}
 query(...types){const ids=[];for(const [id,e] of this.entities){if(e.active&&types.every(t=>this.components.get(t)?.has(id)))ids.push(id);}return ids;}
 snapshot(){return {next:this.next,entities:Array.from(this.entities.values()).map(e=>({id:e.id,tags:[...e.tags],active:e.active})),components:Array.from(this.components.entries()).map(([type,store])=>[type,Array.from(store.entries())])};}
 restore(s){this.next=s.next;this.entities=new Map(s.entities.map(e=>[e.id,{...e,tags:new Set(e.tags)}]));this.components=new Map(s.components.map(([t,rows])=>[t,new Map(rows)]));}
}
class FixedSimulation{
 constructor(opts={}){this.stepHz=opts.stepHz||60;this.dt=1/this.stepHz;this.maxCatchUp=opts.maxCatchUp||5;this.acc=0;this.tick=0;this.systems=[];this.running=false;this.alpha=0;this.events=new EventBus();}
 addSystem(name,fn,priority=0){this.systems.push({name,fn,priority});this.systems.sort((a,b)=>a.priority-b.priority);return()=>{this.systems=this.systems.filter(s=>s.fn!==fn);};}
 advance(realSeconds){if(!this.running||!Number.isFinite(realSeconds)||realSeconds<0)return 0;this.acc+=Math.min(realSeconds,this.dt*this.maxCatchUp);let n=0;while(this.acc>=this.dt&&n<this.maxCatchUp){for(const s of this.systems)s.fn(this.dt,this.tick);this.acc-=this.dt;this.tick++;n++;}this.alpha=this.acc/this.dt;return n;}
 start(){this.running=true;}pause(){this.running=false;}getStatus(){return {stepHz:this.stepHz,tick:this.tick,alpha:this.alpha,running:this.running,systems:this.systems.map(s=>s.name)};}
}
class PhysicsSystem{
 constructor(opts={}){this.gravity=opts.gravity??9.81;this.iterations=opts.iterations||1;}
 step(world,dt){for(const id of world.query("body","transform")){const b=world.get(id,"body"),t=world.get(id,"transform");if(b.kinematic||b.mass<=0)continue;b.vy=(b.vy||0)+this.gravity*(b.gravityScale??1)*dt;t.x+=(b.vx||0)*dt;t.y+=(b.vy||0)*dt;if(b.bounds){const q=b.bounds;if(t.x<q.minX||t.x>q.maxX){t.x=clamp(t.x,q.minX,q.maxX);b.vx=-(b.vx||0)*(b.restitution||0);}if(t.y<q.minY||t.y>q.maxY){t.y=clamp(t.y,q.minY,q.maxY);b.vy=-(b.vy||0)*(b.restitution||0);}}}}
}
class GameplayRules{
 constructor(){this.rules=new Map();this.missions=new Map();this.events=new EventBus();this.score=0;this.inventory=new Map();this.flags=new Map();}
 addRule(id,fn){this.rules.set(id,fn);return()=>this.rules.delete(id);}
 dispatch(event){this.events.emit(event.type,event);for(const [id,fn] of this.rules){if(fn(event,this)===true)this.events.emit("rule:matched",{id,event});}}
 defineMission(id,spec){this.missions.set(id,{id,title:spec.title||id,description:spec.description||"",objectives:(spec.objectives||[]).map(o=>({...o,current:0,complete:false})),complete:false});}
 progress(missionId,objectiveId,amount=1){const m=this.missions.get(missionId);if(!m)return false;const o=m.objectives.find(x=>x.id===objectiveId);if(!o||o.complete)return false;o.current=Math.min(o.target??1,o.current+amount);o.complete=o.current>=(o.target??1);m.complete=m.objectives.every(x=>x.complete);this.events.emit("mission:progress",clone(m));return true;}
 addItem(id,count=1){this.inventory.set(id,(this.inventory.get(id)||0)+count);}
}
class BehaviorAI{
 constructor(){this.behaviors=new Map();}
 register(name,fn){this.behaviors.set(name,fn);}
 update(world,dt,context){for(const id of world.query("ai")){const ai=world.get(id,"ai"),fn=this.behaviors.get(ai.behavior);if(fn)fn({id,ai,world,dt,context});}}
}
class AnimationStateMachine{
 constructor(){this.clips=new Map();this.states=new Map();}
 addClip(id,clip){this.clips.set(id,{duration:clip.duration||0,loop:!!clip.loop,events:clip.events||[]});}
 play(entity,clipId,now=0){if(!this.clips.has(clipId))throw Error("Unknown animation "+clipId);this.states.set(entity,{clipId,time:0,startedAt:now,playing:true});}
 update(dt){for(const [id,s] of this.states){if(!s.playing)continue;const c=this.clips.get(s.clipId);s.time+=dt;if(c.loop&&c.duration>0)s.time%=c.duration;else if(s.time>=c.duration){s.time=c.duration;s.playing=false;}}}
 get(entity){return this.states.get(entity)||null;}
}
class CameraRig{
 constructor(){this.position={x:0,y:0,z:0};this.target={x:0,y:0,z:0};this.fov=70;this.near=.1;this.far=1000;this.mode="perspective";}
 lookAt(position,target){this.position={...position};this.target={...target};}
 setProjection({fov=this.fov,near=this.near,far=this.far,mode=this.mode}){if(near<=0||far<=near)throw Error("Invalid camera clipping planes");Object.assign(this,{fov,near,far,mode});}
 snapshot(){return clone({position:this.position,target:this.target,fov:this.fov,near:this.near,far:this.far,mode:this.mode});}
}
class AssetCatalog{
 constructor(){this.manifest=new Map();this.loaded=new Map();this.adapter=null;}
 define(id,entry){if(!entry||!entry.path||entry.path.includes("://"))throw Error("Assets must use local relative paths");this.manifest.set(id,{...entry});}
 setAdapter(adapter){this.adapter=adapter;}
 async load(id){const e=this.manifest.get(id);if(!e)throw Error("Unknown asset "+id);if(this.loaded.has(id))return this.loaded.get(id);if(!this.adapter||typeof this.adapter.loadLocal!=="function")throw Error("Local asset adapter not configured");const value=await this.adapter.loadLocal(e.path,e);this.loaded.set(id,value);return value;}
 release(id){const v=this.loaded.get(id);if(v&&this.adapter?.release)this.adapter.release(v);return this.loaded.delete(id);}
}
class LocalSaveStore{
 constructor(adapter){this.adapter=adapter||null;this.schema=1;}
 setAdapter(adapter){this.adapter=adapter;}
 async save(slot,data){if(!this.adapter||!this.adapter.write)throw Error("Local save adapter not configured");return this.adapter.write(slot,JSON.stringify({schema:this.schema,savedAt:Date.now(),data}));}
 async load(slot){if(!this.adapter||!this.adapter.read)throw Error("Local save adapter not configured");const raw=await this.adapter.read(slot);if(raw==null)return null;const p=JSON.parse(raw);if(p.schema!==this.schema)throw Error("Unsupported save schema");return p.data;}
}
class UIModel{
 constructor(language="en"){this.language=language;this.strings=new Map();this.state=new Map();this.events=new EventBus();}
 addLocale(code,strings){this.strings.set(code,{...(this.strings.get(code)||{}),...strings});}
 setLanguage(code){this.language=code;this.events.emit("language:changed",{code});}
 t(key,params={}){let s=this.strings.get(this.language)?.[key]??this.strings.get("en")?.[key]??key;for(const [k,v] of Object.entries(params))s=s.replaceAll("{"+k+"}",String(v));return s;}
 set(key,value){this.state.set(key,value);this.events.emit("state:changed",{key,value});}
 get(key){return this.state.get(key);}
}
class NUGameKernel{
 constructor(){this.world=new EntityWorld();this.simulation=new FixedSimulation();this.physics=new PhysicsSystem();this.gameplay=new GameplayRules();this.ai=new BehaviorAI();this.animation=new AnimationStateMachine();this.camera=new CameraRig();this.assets=new AssetCatalog();this.saves=new LocalSaveStore();this.ui=new UIModel("en");this.simulation.addSystem("physics",(dt)=>this.physics.step(this.world,dt),10);this.simulation.addSystem("ai",(dt)=>this.ai.update(this.world,dt,{game:this}),20);this.simulation.addSystem("animation",(dt)=>this.animation.update(dt),30);}
 update(realSeconds){return this.simulation.advance(realSeconds);}
 getStatus(){return {version:"1.0.0",platformIndependent:true,systems:["world","simulation","physics","gameplay","ai","animation","camera","assets","save","ui"],simulation:this.simulation.getStatus(),entities:this.world.entities.size,assets:this.assets.manifest.size};}
}
root.NUGameKernelClass=NUGameKernel;root.NUGameKernel=root.NUGameKernel||new NUGameKernel();
})(typeof globalThis!=="undefined"?globalThis:this);
```

### src/engines/nu-anaglyph-engine.js

- Original blob: `5e7d8012eacd238684ec30ff2a7470545acdc47d`

```javascript
/* N.U Anaglyph Engine v1.0.0 — red/cyan glasses compositing contract. */
(function(root){"use strict";
class NUAnaglyphEngine{
 constructor(){this.enabled=false;this.budget=0;this.renderer=null;this.mode="red-cyan";}
 start(){return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 attachRenderer(renderer){if(!renderer||typeof renderer.compositeAnaglyph!=="function")throw new TypeError("Renderer must implement compositeAnaglyph(left,right,options).");this.renderer=renderer;}
 setMode(mode){if(!["red-cyan","red-blue","green-magenta"].includes(mode))throw new RangeError("Unsupported anaglyph filter.");this.mode=mode;}
 async compose(left,right,options){if(!this.renderer)throw new Error("No compositor attached.");this.enabled=true;return this.renderer.compositeAnaglyph(left,right,Object.assign({mode:this.mode},options||{}));}
 getStatus(){return {id:"anaglyph",enabled:this.enabled,mode:this.mode,rendererAttached:!!this.renderer,budget:this.budget};}
 stop(){this.enabled=false;this.renderer=null;}
}
root.NUAnaglyphEngineClass=NUAnaglyphEngine;root.NUAnaglyphEngine=root.NUAnaglyphEngine||new NUAnaglyphEngine();
})(typeof window!=="undefined"?window:globalThis);
```

### src/engines/nu-audio-engine.js

- Original blob: `fa0ba42563cf2538ac2f2e6f505852253eef3d63`

```javascript
/* N.U Audio Engine v1.0.0 — lazy Web Audio adapter; context starts on user gesture. */
(function(root){"use strict";
class NUAudioEngine{
 constructor(){this.context=null;this.master=null;this.budget=0;this.muted=false;this.state="idle";}
 start(){this.state="ready";return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 async unlock(){const C=root.AudioContext||root.webkitAudioContext;if(!C)throw new Error("Web Audio API unavailable.");if(!this.context){this.context=new C();this.master=this.context.createGain();this.master.connect(this.context.destination);}if(this.context.state==="suspended")await this.context.resume();this.state=this.context.state;return this.context;}
 setMuted(value){this.muted=!!value;if(this.master)this.master.gain.value=this.muted?0:1;}
 getContext(){return this.context;}
 getMasterGain(){return this.master;}
 getStatus(){return {id:"audio",state:this.state,available:!!(root.AudioContext||root.webkitAudioContext),unlocked:!!this.context,muted:this.muted,budget:this.budget};}
 async stop(){if(this.context){await this.context.close();this.context=null;this.master=null;}this.state="stopped";}
}
root.NUAudioEngineClass=NUAudioEngine;root.NUAudioEngine=root.NUAudioEngine||new NUAudioEngine();
})(typeof window!=="undefined"?window:globalThis);
```

### src/engines/nu-graphics-engine.js

- Original blob: `0050c8451010d254c903d51e02ffcf1d0ba9f76d`

```javascript
/* N.U Graphics Engine v1.0.0 — renderer capability and quality policy adapter. */
(function(root){"use strict";
class NUGraphicsEngine{
 constructor(){this.budget=0;this.quality=1;this.renderer=null;this.capabilities=null;this.onQuality=null;}
 start(){this.capabilities=this.detect();this.updateQuality();return this.getStatus();}
 detect(){let gl=null;try{const c=root.document&&root.document.createElement("canvas");gl=c&&(c.getContext("webgl2")||c.getContext("webgl"));}catch(_){}return {webgl:!!gl,webgl2:!!(gl&&typeof WebGL2RenderingContext!=="undefined"&&gl instanceof WebGL2RenderingContext),maxTextureSize:gl?gl.getParameter(gl.MAX_TEXTURE_SIZE):0,renderer:gl?(gl.getParameter(gl.RENDERER)||"unknown"):"none"};}
 setBudget(v){this.budget=Math.max(0,Number(v)||0);this.updateQuality();}
 attachRenderer(renderer,callback){this.renderer=renderer;this.onQuality=typeof callback==="function"?callback:null;this.updateQuality();}
 updateQuality(){const next=Math.max(0.25,Math.min(1,this.budget/0.12));if(next!==this.quality){this.quality=next;if(this.onQuality)this.onQuality(next);if(this.renderer&&typeof this.renderer.setQualityScale==="function")this.renderer.setQualityScale(next);}}
 getStatus(){return {id:"graphics",budget:this.budget,qualityScale:this.quality,capabilities:this.capabilities,rendererAttached:!!this.renderer};}
 stop(){this.renderer=null;this.onQuality=null;}
}
root.NUGraphicsEngineClass=NUGraphicsEngine;root.NUGraphicsEngine=root.NUGraphicsEngine||new NUGraphicsEngine();
})(typeof window!=="undefined"?window:globalThis);
```

### src/engines/nu-interaction-engine.js

- Original blob: `d57cf9b58d005b45f3bc4c41d43e73da8159c445`

```javascript
/* N.U Interaction Engine v1.0.0 — normalized pointer, keyboard and gamepad events. */
(function(root){"use strict";
class NUInteractionEngine{
 constructor(){this.target=null;this.handlers=[];this.listeners=new Set();this.budget=0;this.state="idle";}
 start(){this.target=root;this._listen("keydown",e=>this.emit({type:"key-down",key:e.key,code:e.code}));this._listen("keyup",e=>this.emit({type:"key-up",key:e.key,code:e.code}));this._listen("pointerdown",e=>this.emit({type:"pointer-down",x:e.clientX,y:e.clientY,button:e.button}));this._listen("pointerup",e=>this.emit({type:"pointer-up",x:e.clientX,y:e.clientY,button:e.button}));this._listen("pointermove",e=>this.emit({type:"pointer-move",x:e.clientX,y:e.clientY}));this._listen("gamepadconnected",e=>this.emit({type:"gamepad-connected",index:e.gamepad.index,id:e.gamepad.id}));this._listen("gamepaddisconnected",e=>this.emit({type:"gamepad-disconnected",index:e.gamepad.index}));this.state="running";return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 _listen(name,fn){root.addEventListener(name,fn);this.handlers.push(()=>root.removeEventListener(name,fn));}
 onInput(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn);}
 emit(event){this.listeners.forEach(fn=>{try{fn(event);}catch(e){setTimeout(()=>{throw e;},0);}});}
 pollGamepads(){return root.navigator&&root.navigator.getGamepads?Array.from(root.navigator.getGamepads()).filter(Boolean):[];}
 getStatus(){return {id:"interaction",state:this.state,budget:this.budget,gamepads:this.pollGamepads().length};}
 stop(){this.handlers.forEach(fn=>fn());this.handlers=[];this.listeners.clear();this.state="stopped";}
}
root.NUInteractionEngineClass=NUInteractionEngine;root.NUInteractionEngine=root.NUInteractionEngine||new NUInteractionEngine();
})(typeof window!=="undefined"?window:globalThis);
```

### src/engines/nu-lighting-engine.js

- Original blob: `f805c46191fe0ed61b81291ab66bc902c4be0c7b`

```javascript
/* N.U Lighting Engine v1.1.0
 * Renderer-agnostic lighting scene, photometric data, light selection and shadow scheduling.
 * No DOM, WebGL, WebGPU, network, or third-party dependency. A host renderer is injected.
 */
(function(root){"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=(v,d=0)=>Number.isFinite(Number(v))?Number(v):d;
const vec=(v,d)=>({x:finite(v&&v.x,d.x),y:finite(v&&v.y,d.y),z:finite(v&&v.z,d.z)});
const clone=v=>JSON.parse(JSON.stringify(v));
const TYPES=new Set(["directional","point","spot","hemisphere","area"]);
const DEFAULTS={enabled:true,type:"point",position:{x:0,y:0,z:0},direction:{x:0,y:-1,z:0},color:{r:1,g:1,b:1},intensity:1,range:10,decay:2,innerCone:0.35,outerCone:0.7,width:1,height:1,priority:0,layerMask:0xffffffff,castShadow:false,shadow:{resolution:512,bias:0.001,normalBias:0.02,softness:1},channels:["world"]};
class NULight{
 constructor(id,spec={}){if(!id)throw new TypeError("Light id required");this.id=String(id);this.update(spec);}
 update(spec={}){const s=Object.assign({},this.version?this.snapshot():DEFAULTS,spec);if(!TYPES.has(s.type))throw new RangeError("Unsupported light type: "+s.type);this.type=s.type;this.enabled=s.enabled!==false;this.position=vec(s.position,DEFAULTS.position);this.direction=vec(s.direction,DEFAULTS.direction);this.color={r:clamp(finite(s.color&&s.color.r,1),0,1),g:clamp(finite(s.color&&s.color.g,1),0,1),b:clamp(finite(s.color&&s.color.b,1),0,1)};this.intensity=Math.max(0,finite(s.intensity,1));this.range=Math.max(0.001,finite(s.range,10));this.decay=Math.max(0,finite(s.decay,2));this.innerCone=clamp(finite(s.innerCone,.35),0,Math.PI/2);this.outerCone=clamp(finite(s.outerCone,.7),this.innerCone,Math.PI/2);this.width=Math.max(.001,finite(s.width,1));this.height=Math.max(.001,finite(s.height,1));this.priority=finite(s.priority,0);this.layerMask=finite(s.layerMask,0xffffffff)>>>0;this.castShadow=!!s.castShadow;this.shadow=Object.assign({},DEFAULTS.shadow,s.shadow||{});this.channels=Array.isArray(s.channels)?s.channels.slice():["world"];this.temperatureK=clamp(finite(s.temperatureK,6500),1000,20000);this.unit=["relative","lumens","candela","lux"].includes(s.unit)?s.unit:"relative";this.version=(this.version||0)+1;return this;}
 snapshot(){return {id:this.id,type:this.type,enabled:this.enabled,position:this.position,direction:this.direction,color:this.color,intensity:this.intensity,range:this.range,decay:this.decay,innerCone:this.innerCone,outerCone:this.outerCone,width:this.width,height:this.height,priority:this.priority,layerMask:this.layerMask,castShadow:this.castShadow,shadow:this.shadow,channels:this.channels,temperatureK:this.temperatureK,unit:this.unit,version:this.version};}
}
class NULightingEngine{
 constructor(options={}){this.options=Object.assign({maxLights:256,maxShadowedLights:8,maxDirectionalLights:4,shadowBudget:8,ambient:{r:.025,g:.025,b:.025},exposure:1,minBudgetForLights:0.002,shadowBudgetScale:64},options);this.lights=new Map();this.renderer=null;this.budget=0;this.running=false;this.frame=0;this.shadowAssignments=new Map();this.events=new Map();this.stats={active:0,selected:0,shadowed:0,dropped:0};this.lastPacket=null;}
 on(name,fn){if(!this.events.has(name))this.events.set(name,new Set());this.events.get(name).add(fn);return()=>this.events.get(name).delete(fn);}
 emit(name,data){for(const fn of this.events.get(name)||[])try{fn(data);}catch(_){}}
 start(){this.running=true;return this.getStatus();}
 setBudget(v){this.budget=clamp(finite(v),0,1);this.emit("budget",{budget:this.budget});this.emit("capacity-changed",{budget:this.budget,selected:this.stats.selected,shadowed:this.stats.shadowed});}
 attachRenderer(renderer){const required=["beginLighting","applyLighting","endLighting"];for(const m of required)if(!renderer||typeof renderer[m]!=="function")throw new TypeError("Lighting backend must implement "+required.join(", "));this.renderer=renderer;this.emit("renderer-attached",{});return true;}
 detachRenderer(){this.renderer=null;this.shadowAssignments.clear();}
 addLight(id,spec){if(this.lights.size>=this.options.maxLights&&!this.lights.has(id))throw new RangeError("Maximum light count reached");const l=new NULight(id,spec);this.lights.set(l.id,l);this.emit("light-added",l.snapshot());return l;}
 addLights(entries){if(!Array.isArray(entries))throw new TypeError("Light batch must be an array");if(this.lights.size+entries.filter(x=>!this.lights.has(String(x.id))).length>this.options.maxLights)throw new RangeError("Maximum light count exceeded");return entries.map(entry=>this.addLight(entry.id,entry));}
 configure(options={}){const next=Object.assign({},this.options,options);for(const key of ["maxLights","maxShadowedLights","maxDirectionalLights","shadowBudget"])if(!Number.isInteger(next[key])||next[key]<0)throw new RangeError(key+" must be a non-negative integer");this.options=next;return this.getStatus();}
 updateLight(id,spec){const l=this.lights.get(String(id));if(!l)throw new Error("Unknown light: "+id);l.update(spec);this.emit("light-updated",l.snapshot());return l;}
 removeLight(id){const ok=this.lights.delete(String(id));this.shadowAssignments.delete(String(id));if(ok)this.emit("light-removed",{id:String(id)});return ok;}
 getLight(id){const l=this.lights.get(String(id));return l?l.snapshot():null;}
 setAmbient(color){this.options.ambient={r:clamp(finite(color.r),0,1),g:clamp(finite(color.g),0,1),b:clamp(finite(color.b),0,1)};}
 setExposure(value){this.options.exposure=clamp(finite(value,1),0,16);}
 setLightEnabled(id,enabled){const l=this.lights.get(String(id));if(!l)return false;l.enabled=!!enabled;l.version++;this.emit("light-updated",l.snapshot());return true;}
 clearLights(){const count=this.lights.size;this.lights.clear();this.shadowAssignments.clear();this.stats={active:0,selected:0,shadowed:0,dropped:0};this.emit("lights-cleared",{count});return count;}
 setLightChannels(id,channels){const l=this.lights.get(String(id));if(!l)return false;if(!Array.isArray(channels)||channels.some(x=>typeof x!=="string"||!x))throw new TypeError("channels must be non-empty strings");l.channels=[...new Set(channels)];l.version++;return true;}
 static colorFromTemperature(kelvin){const t=clamp(finite(kelvin,6500),1000,20000)/100;let r,g,b;if(t<=66){r=255;g=99.4708025861*Math.log(t)-161.1195681661;b=t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;}else{r=329.698727446*Math.pow(t-60,-.1332047592);g=288.1221695283*Math.pow(t-60,-.0755148492);b=255;}return {r:clamp(r/255,0,1),g:clamp(g/255,0,1),b:clamp(b/255,0,1)};}
 setLightTemperature(id,kelvin){const l=this.lights.get(String(id));if(!l)return false;l.temperatureK=clamp(finite(kelvin,6500),1000,20000);l.color=NULightingEngine.colorFromTemperature(l.temperatureK);l.version++;this.emit("light-updated",l.snapshot());return true;}
 _distanceSq(a,b){const x=a.x-b.x,y=a.y-b.y,z=a.z-b.z;return x*x+y*y+z*z;}
 _score(l,camera){if(l.type==="directional"||l.type==="hemisphere")return 1e12+l.priority*1e6+l.intensity;const d=camera?this._distanceSq(l.position,camera):0;const range2=l.range*l.range;const attenuation=Math.pow(Math.max(0,1-Math.pow(Math.sqrt(d)/l.range,4)),2);return (l.priority*1e6)+(l.intensity*attenuation/(1+d/Math.max(1,range2)))*1e3;}
 select(camera,layerMask=0xffffffff,channels=null){const active=[...this.lights.values()].filter(l=>l.enabled&&(l.layerMask&layerMask)!==0&&(!channels||l.channels.some(ch=>channels.includes(ch))));active.sort((a,b)=>this._score(b,camera)-this._score(a,camera)||a.id.localeCompare(b.id));const capacity=this.budget<this.options.minBudgetForLights?0:Math.min(this.options.maxLights,Math.max(1,Math.floor(this.options.maxLights*clamp(this.budget/.12,0,1))));const selected=active.slice(0,capacity);let dirs=0;const bounded=selected.filter(l=>l.type!=="directional"||(dirs++<this.options.maxDirectionalLights));const shadowLimit=Math.min(this.options.maxShadowedLights,this.options.shadowBudget,Math.floor(this.budget*this.options.shadowBudgetScale));const shadows=bounded.filter(l=>l.castShadow).sort((a,b)=>this._score(b,camera)-this._score(a,camera)||a.id.localeCompare(b.id)).slice(0,shadowLimit);this.shadowAssignments=new Map(shadows.map((l,i)=>[l.id,{slot:i,resolution:Math.min(4096,Math.max(128,Math.pow(2,Math.round(Math.log2(l.shadow.resolution||512))))),bias:finite(l.shadow.bias,.001),normalBias:finite(l.shadow.normalBias,.02),softness:Math.max(0,finite(l.shadow.softness,1))}]));this.stats={active:active.length,selected:bounded.length,shadowed:shadows.length,dropped:Math.max(0,active.length-bounded.length)};const packet={ambient:clone(this.options.ambient),exposure:this.options.exposure,lights:bounded.map(l=>l.snapshot()),shadows:Array.from(this.shadowAssignments,([id,v])=>({id,...v}))};this.lastPacket=packet;return clone(packet);}
 _normalize(v){const n=Math.hypot(v.x,v.y,v.z);return n>1e-8?{x:v.x/n,y:v.y/n,z:v.z/n}:{x:0,y:-1,z:0};}
 evaluateLightAt(light,point,normal){const l=typeof light==="string"?this.lights.get(light):light;if(!l||l.enabled===false)return 0;
  if(l.type==="hemisphere")return l.intensity;
  if(l.type==="directional"){if(!normal)return l.intensity;const d=this._normalize(l.direction),n=this._normalize(normal);return l.intensity*Math.max(0,-(d.x*n.x+d.y*n.y+d.z*n.z));}
  const dx=point.x-l.position.x,dy=point.y-l.position.y,dz=point.z-l.position.z,d=Math.hypot(dx,dy,dz);if(d>=l.range)return 0;
  const edge=Math.pow(Math.max(0,1-Math.pow(d/l.range,4)),2);
  let cone=1;
  if(l.type==="spot"){const dir=this._normalize(l.direction),toPoint=d>1e-8?{x:dx/d,y:dy/d,z:dz/d}:dir;const cosine=dir.x*toPoint.x+dir.y*toPoint.y+dir.z*toPoint.z;const outer=Math.cos(l.outerCone),inner=Math.cos(l.innerCone);cone=clamp((cosine-outer)/Math.max(1e-6,inner-outer),0,1);cone=cone*cone*(3-2*cone);}
  const distance=Math.max(d,.01),attenuation=edge/Math.pow(distance,l.decay);
  return l.intensity*attenuation*cone;
 }
 evaluatePoint(light,point){return this.evaluateLightAt(light,point,null);}
 render(camera,context={}){if(!this.running)throw new Error("Lighting engine is not running");const packet=this.select(camera,context.layerMask===undefined?0xffffffff:context.layerMask,context.channels||null);this.frame++;if(this.renderer){let begun=false;try{this.renderer.beginLighting({frame:this.frame,camera,ambient:packet.ambient,exposure:packet.exposure,stats:clone(this.stats)});begun=true;this.renderer.applyLighting(packet.lights,packet.shadows,context);}finally{if(begun)this.renderer.endLighting();}}this.emit("frame",{frame:this.frame,stats:clone(this.stats)});return packet;}
 getStatus(){return {id:"lighting",state:this.running?"running":"stopped",budget:this.budget,rendererAttached:!!this.renderer,lightCount:this.lights.size,frame:this.frame,stats:this.stats,shadowAssignments:this.shadowAssignments.size,rendererReady:!!this.renderer,hasFramePacket:!!this.lastPacket};}
 stop(){this.running=false;this.detachRenderer();}
}
root.NULightClass=NULight;root.NULightingEngineClass=NULightingEngine;root.NULightingEngine=root.NULightingEngine||new NULightingEngine();
})(typeof globalThis!=="undefined"?globalThis:this);
```

