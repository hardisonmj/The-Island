# TECHNICAL_ARCHITECTURE.md

## Stack
| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict) | Project standard; safety across many systems |
| Rendering | Three.js r187 (WebGL 2) | Mature, small, runs on mobile browsers; same family as Dino World |
| Build | Vite 6 | Fast dev server, tree-shaken production bundle; single-file mode for previews |
| Tests | Playwright in a phone-sized Chromium (+ BrowserStack real devices) | Same QA process as Dino World |
| Hosting | Netlify (auto-deploy from `main`, previews per PR) | Same as Dino World |
| Physics | Custom lightweight: analytic heightfield ground + circle colliders in a spatial hash | A physics engine is overkill for walking on terrain and costs mobile CPU and download size. Revisit for Phase 4 structural building. |

No other runtime dependencies. Adding one needs Michael's approval.

## Architecture principles
- **Systems, not a monolith.** Each system owns its state and exposes a small API. Systems talk through the `Game` context and a typed event bus — no reaching into each other's internals.
- **Data-driven tuning.** Items, recipes, structures, game modes and quality presets are plain data in `src/config` and `src/gameplay/*Defs.ts`.
- **One player state.** Position, velocity, stats and inventory live in one place; cameras only *view* it.
- **World as functions of an authored layout.** The terrain height is baked once from the handcrafted layout into a heightfield that rendering, collision, placement and AI all sample — one truth.
- **Mobile-first budget.** Everything is instanced or merged; draw calls, triangles and texture memory are budgeted per quality tier.

## Rendering plan
- Terrain: one heightfield mesh per sector chunk with vertex colours blended by height/slope plus a tiling detail texture. Phase 2: 128 m chunks streamed by distance, 3 LODs.
- Water: custom shader ocean (Gerstner-style vertex waves, Fresnel, sun glint, depth-tinted shallows and shore foam from the baked heightmap).
- Sky: physical sky shader driven by the sun position; fog matched to sky colour; day/night cycle.
- Lighting: one directional sun with a shadow map that follows the player, hemisphere ambient. Shadows off on Low.
- Vegetation: `InstancedMesh` per plant part, per-instance scale, rotation and tint; gentle vertex wind in the shader.
- Adaptive resolution: render scale adjusts to hold the target frame time.

## Performance budget (mid-range phone, Medium preset)
| Metric | Budget |
|---|---|
| Frame time | ≤ 33 ms (30 FPS), target 16.7 ms on capable devices |
| Draw calls | ≤ 120 |
| Triangles on screen | ≤ 600k |
| JS bundle (gzip) | ≤ 350 kB for Phase 1 |
| Texture memory | ≤ 128 MB |

## Save format
LocalStorage, JSON, versioned (`version` field + migrations), with a backup slot and checksum. Saves only meaningful state (player, inventory, stats, time, built structures, depleted resource IDs), never meshes.
