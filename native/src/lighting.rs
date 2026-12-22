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
 #[test] fn deterministic_selection_prefers_near_and_stable_id(){let mut e=LightingEngine::default();e.config.max_lights=2;e.set_budget(0.06).unwrap();e.add_light(point("z",2.0)).unwrap();e.add_light(point("a",2.0)).unwrap();let p=e.select(Vec3::default(),u32::MAX);assert_eq!(p.lights.len(),1);assert_eq!(p.lights[0].id,"a");}
 #[test] fn shadow_work_obeys_budget(){let mut e=LightingEngine::default();e.set_budget(0.015).unwrap();e.add_light(point("a",0.0)).unwrap();let p=e.select(Vec3::default(),u32::MAX);assert!(p.shadows.len()<=((0.015_f32*64.0).floor() as usize));}
 #[test] fn rejects_invalid_light_values(){let mut l=point("bad",0.0);l.intensity=f32::NAN;assert!(l.validate().is_err());}
}
