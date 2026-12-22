# NU-SPEC-008 — Spatial Audio and Environmental Soundscape

**Document ID:** NU-SPEC-008  
**Status:** Audio policy and browser playback adapter implemented; world/game integration pending  
**Date:** 2026-12-22

## 1. Ownership and resource accounting

Audio is a shared support engine, not a fifth resource pool. It registers virtual workload entries under Macro World, Macro Gameplay, Micro World and Micro Gameplay. Each entry is allocated by the Resource Manager from its parent leaf domain. The Audio Engine combines only these four allocations into its voice/scheduling envelope.

- World owns ambient and environmental sound: city, traffic bed, crowd bed, wind, rain, wildlife, water, interiors and distant environmental events.
- Gameplay owns sound caused by gameplay: actions, impacts, tools, player-controlled vehicles, dialogue, game UI and reactive events.
- Macro audio represents broad/distant ambience and large-area beds.
- Micro audio represents nearby/localized sources and detail.

## 2. Listener-centred audibility

Audio is 360-degree and is not clipped to the camera's visual frustum. The listener is positioned by the player/listener adapter, not inferred from screen coordinates.

Each source defines a stable ID, category, World/Gameplay scope, Macro/Micro tier, optional XYZ position, near radius, far radius, maximum distance, priority, base gain, rolloff, occlusion state and optional local decoded AudioBuffer ID/loop flag.

| Zone | Behavior |
|---|---|
| Near | Full local priority; spatial pan and distance attenuation |
| Far | Lower gain, still spatialized |
| Very far | Low-level ambience or high-priority distant event |
| Inaudible | Outside maximum range, disabled or fully occluded; no voice |

Partial occlusion attenuates sound. Fully blocked sources are removed from the audible candidate set. Distance attenuation and zone gain are separate, so a far sound naturally fades instead of abruptly disappearing. Listener yaw controls stereo pan. A future 3D backend may replace this with HRTF/spatial panning without changing the source contract.

## 3. Voice scheduling and playback

The engine ranks audible candidates using gain, priority and stable ID. Only the highest-ranked candidates up to the currently allocated voice capacity are selected. Each source is capped by its own Macro/Micro and World/Gameplay leaf allocation, so one domain cannot consume another domain's share. Lighting sources use the same four-leaf cap through their declared scope and tier. Non-selected sources are not played. The engine can synchronize selected looping buffers and play selected one-shot events.

- AudioContext is created only from explicit user-gesture unlock.
- Buffers are injected by the local asset pipeline; the engine performs no network fetch.
- Muting and missing Web Audio support fail safely.
- Zero allocated budget yields zero selected voices.
- Audio scheduling never changes simulation time or gameplay state.

## 4. Environment-driven soundscape

World state produces a continuously updateable ambient mix descriptor from biome/environment class, settlement type and density, population and activity, weather and precipitation, wind intensity, day phase and optional named world events.

Example city layers include traffic bed and human activity; nature layers include wind and wildlife; weather layers include rain or snow. These layers are descriptors/gains, not bundled recordings. The World engine can update the descriptor in the background while only audible, selected sources receive playback work. City activity must not be simulated by constantly rendering every individual citizen sound.

## 5. Synchronization contracts

The engine accepts:
- nu:listener-update: listener XYZ and yaw.
- nu:world-environment: biome, settlement, weather, day phase, wind, precipitation, population and activity.
- nu:earth-environment: the current Earth phase is synchronized automatically into the ambient soundscape. Lighting consumes the same event and passes daylight/twilight/phase into its renderer context.
- nu:game-event: gameplay sound event metadata.
- Direct APIs setListener, setEnvironment, upsertSource, selectAudible, syncPlayback and playOneShot.

Lighting and graphics remain separate render domains. They may consume the same authoritative World/Gameplay state and event timestamps, but audio must not depend on visual visibility: a sound can be audible when its source is outside the camera frame. Occlusion is a world-geometry query, not a camera-frustum test.

## 6. Implemented versus pending

Implemented in Audio Engine v2.0: source registry and validation; listener position/yaw; near/far/very-far/inaudible classification; distance attenuation, stereo pan and occlusion policy; priority-based voice cap tied to the combined four-domain allocation; local AudioBuffer registration, looping playback synchronization and one-shot playback; environment-driven ambient mix descriptors; explicit user-gesture AudioContext unlock.

Pending integration: real player/listener transform feed; world geometry occlusion queries; actual city, traffic, crowd, weather, nature and interior sound assets; automatic city/environment state feed and event-to-source mapping; native audio backends (WASAPI, CoreAudio, PipeWire) and spatial/HRTF output; browser/device latency, voice-stealing, memory and long-session tests.

The first-contact launcher remains silent until the user explicitly interacts and audio is intentionally requested by the running experience.


## 8. Speed scheduling handoff

The shared Speed Engine publishes a normalized 100% pacing envelope split evenly: 50% visual scheduling allowance and 50% audio scheduling allowance. The visual allowance covers camera/render/lighting work; the audio allowance covers audible-source evaluation, voice scheduling and playback updates. This is not a second resource pool and does not replace the four World/Gameplay × Macro/Micro allocations already assigned by the Resource Manager.

Audio remains listener-centred and 360-degree; visual camera frustum culling must never silence a source by itself. Audio audibility is independently decided by distance, occlusion, priority and the audio-domain allocation. The browser playback adapter currently applies voice caps; the Speed Engine publishes pacing metadata, while precise audio queue time-slicing awaits a measured workload adapter.
