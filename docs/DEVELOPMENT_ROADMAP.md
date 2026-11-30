# DEVELOPMENT_ROADMAP.md

Mirrors the milestones in Linear. Status values: Not started · In progress · Done.

| Phase | Goal | Status |
|---|---|---|
| **1. Foundation + First Playable** | Architecture, rendering, dual-perspective player, mobile controls, Wreck Coast terrain, ocean, lighting, day/night, gathering, inventory, crafting, one shelter, save/load, tested on a real phone | **In progress** |
| 2. Handcrafted World | Full island geography, chunk streaming + LOD, all beaches, jungle, rivers, waterfalls, environmental audio | Not started |
| 3. Survival | Temperature, fatigue, injuries, cooking, water purification, crafting tree, mode tuning | Not started |
| 4. Construction | Modular building, snapping, structural support, treehouses, interiors, furniture, storage, rope bridges | Not started |
| 5. Ecosystem | Wildlife models, animal AI, hunting, fishing | Not started |
| 6. Exploration | Caves, shipwrecks, underwater exploration, hidden discoveries | Not started |
| 7. Polish | Visuals, character animation, audio, weather, performance, compatibility, save robustness | Not started |
| 8. Expansion | More regions, wildlife, advanced construction, multiplayer architecture | Not started |

## Phase 1 exit criteria
1. Loads in a mobile browser and reaches the island in under 15 s on 4G-class networks.
2. Walk, sprint, jump, swim; switch first/third person at any time without losing state.
3. Touch controls usable one-handed-plus-thumb on a 390 × 844 screen; keyboard + mouse on desktop.
4. Gather all five resources, craft at least one tool, build and use the shelter.
5. Day/night cycle with believable lighting; ocean and beach look intentional, not placeholder.
6. Save, close the tab, reopen: same place, inventory, stats, time and structures.
7. ≥ 30 FPS on a mid-range phone at the Medium preset (measured on a real device).
8. Automated tests green; UAT pass; docs match reality.
