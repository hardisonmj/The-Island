# AGENT_RESPONSIBILITIES.md

Multi-agent work runs as workstreams. One agent per ticket, one branch per ticket; shared core files change only through a ticket the Game Director has reviewed.

| Workstream | Owns (files) | Responsibilities |
|---|---|---|
| Game Director (Claude) | `docs/`, Linear brief, integration reviews | Vision, priorities, change control, final integration review before asking Michael to merge |
| Technical Architect | `src/core/`, `src/config/`, build/CI | Architecture, event contracts, standards |
| World Designer | `src/world/terrain/islandLayout.ts`, `docs/WORLD_DESIGN.md` | Island geography; keeps code and doc in sync |
| Graphics Engineer | `src/world/` (rendering), shaders | Terrain, water, sky, lighting, vegetation visuals |
| Gameplay Engineer | `src/player/`, `src/camera/`, `src/input/` | Movement, cameras, controls |
| Survival Engineer | `src/gameplay/Survival.ts`, items, recipes, modes | Stats, crafting, mode tuning |
| Construction Engineer | `src/gameplay/Building.ts`, structure defs | Placement, structures |
| Wildlife Engineer | `src/wildlife/` (Phase 5) | Animals and ecosystem |
| UI/UX Engineer | `src/ui/` | Mobile interface, HUD, menus |
| Performance Engineer | `src/qa/Perf*`, quality presets | Budgets, profiling, adaptive quality |
| QA Engineer / UAT Specialist | `tests/`, `.claude/agents/uat-specialist.md` | Automated tests; independent UAT sign-off |

Coordination rules: define interfaces in the ticket before parallel work; never edit another workstream's files without a linked ticket; the Game Director reviews every integration.
