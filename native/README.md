# N.U Native Core

This crate is the first dependency-free native foundation. It intentionally contains no networking, renderer, audio device, OS calls, or third-party crates.

## Build and test

```sh
cd native
cargo test
cargo build --release
```

## Current scope

- Entity world and component data
- Fixed-step deterministic clock
- Basic velocity/gravity integration and AABB overlap queries
- Mission/objective progress
- Local-only asset manifest path validation
- Camera data contract
- Native renderer-independent lighting policy core (`src/lighting.rs`): five light kinds, validated light data, deterministic selection, layer masks, cooperative light/shadow budgets

## Not yet implemented

Actual GPU lighting/shader and shadow-map backends, a production collision solver, renderer backends (Vulkan/Direct3D/Metal), OpenXR, native audio, OS input adapters, secure save serialization/migrations, scripting sandbox, and platform packaging. The web runtime remains a prototype host. Do not describe this crate as a complete game engine.
