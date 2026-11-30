# GAME_DESIGN_DOCUMENT.md

## Pitch
Shipwrecked on an enormous uncharted tropical island, the player survives, explores and gradually builds a home — from a lean-to on the beach to a treehouse settlement in the giant fig trees — in the spirit of *Swiss Family Robinson*.

## Pillars
1. **A world worth exploring** — one handcrafted island with distinct regions and landmarks.
2. **Grounded survival** — food, water, rest and shelter matter; the island is beautiful and indifferent.
3. **Building a home** — construction grows from scavenged shelters to elaborate treehouses.
4. **Discovery** — every region hides something: a waterfall cave, a second wreck, a crater lake.

## Locked decisions
- First- and third-person, switchable any time, one shared player state.
- One enormous handcrafted island; procedural variation only for detail.
- Realistic survival is the core; **Family-friendly mode** runs on the same systems with gentler parameters.
- Browser, mobile-first, desktop supported, touch controls.

## Core loop
Explore → gather → craft → build → rest and recover → explore further.

## Game modes (same systems, different parameters — `src/config/gameModes.ts`)
| Parameter | Realistic | Family-friendly |
|---|---|---|
| Hunger / thirst drain | Full (≈ 1 day / 0.6 day to empty) | ≈ 40% of realistic |
| Starvation / dehydration damage | Yes | No (stats floor at 15%) |
| Death | Respawn at shelter, drop half of carried resources | Never dies; faints and wakes at shelter, keeps everything |
| Night | Dark | Brighter nights |
| Stack sizes | 20 | 40 |
| Gather yield | ×1 | ×2 |

## Player
- Stats: Health, Hunger, Thirst, Energy (stamina for sprinting and long-term fatigue).
- Movement: walk, sprint, jump, wade, swim (in deep water, slow, drains energy).
- Interaction: one context action — the prompt names what will happen ("Gather palm fronds", "Drink from creek").

## Phase 1 content (first playable)
- Resources: wood, stone, plant fibre, palm fronds, coconuts; drink at the creek.
- Crafting: Cordage, Stone Hatchet, Torch (Torch is a light source at night).
- Construction: Lean-to Shelter (sleep through the night, sets respawn), Campfire (light, warmth, cooks coconut meat — drinks the water, eats the flesh).
- Save/load: autosave and manual save on the device.

## Later systems (see DEVELOPMENT_ROADMAP.md)
Temperature, injuries, cooking and purification, a full crafting tree, modular building with snapping and support, treehouses and rope bridges, wildlife and fishing, caves and underwater exploration, weather.
