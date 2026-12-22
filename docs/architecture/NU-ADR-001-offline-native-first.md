# NU-ADR-001 — Offline-first native architecture

**Status:** Accepted  
**Date:** 2026-12-22  
**Owner:** N.U Architecture  
**Scope:** NUGS / N.U runtime

## Context

The public GitHub Pages site is a development and first-contact surface. The product direction is a locally installed game/runtime that users can launch without an internet connection and without mandatory paid services.

## Decision

Use a platform-neutral core and explicit host adapters. Rust is the initial native implementation language, with no third-party crate dependencies in the foundation. The existing JavaScript kernel remains a web prototype/reference implementation; it is not copied into native code and is not the final desktop runtime.

## Native boundary

Core owns world state, fixed-step simulation, physics rules, gameplay progression, asset metadata, save schema, and deterministic events. Host adapters own filesystem access, graphics device, audio device, input devices, XR runtime, windowing, and packaging. Renderers consume snapshots and never own game truth.

## Offline requirements

All required assets and locale dictionaries ship with the install. No CDN, remote translation, telemetry, remote configuration, mandatory sign-in, or network licensing at startup. Updates and multiplayer are optional. Save data remains local and versioned.

## Rendering modes

One simulation and one scene graph feed mono, stereo, anaglyph, and XR views. XR uses OpenXR in native builds. Stereo/anaglyph are presentation modes, not separate simulations.

## Resource policy

The 50% stable budget is a scheduler policy within N.U. It is not a hard hardware reservation. Native resource discovery and scheduling must use measured capabilities and OS APIs, with safety headroom and thermal/power awareness.

## Consequences

The native foundation can be tested without a GPU, browser, or network. Production rendering/audio/XR and desktop installers require separate backend projects and platform-specific validation.
