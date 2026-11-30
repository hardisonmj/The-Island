# WORLD_DESIGN.md — the authoritative island

This is the **single source of truth** for the island's geography. Code that authors terrain
(`src/world/terrain/islandLayout.ts`) must match this document. Change both together.

## Coordinate system
| Item | Value |
|---|---|
| Units | 1 unit = 1 metre |
| Axes | +X = east, −Z = north, +Y = up (Three.js default) |
| Origin | Island centre, sea level |
| World bounds | X and Z from −2048 to +2048 (4.1 km square, mostly ocean) |
| Island footprint | ≈ 3.2 km east–west × 2.6 km north–south |
| Sea level | Y = 0 |
| Highest point | Sentinel Peak, ≈ 420 m |

## Island regions (biomes)
Planned full island. Only the **Wreck Coast** exists in Phase 1; the rest is design intent.

| # | Region | Approx. centre (x, z) | Character | Phase |
|---|---|---|---|---|
| 1 | **Wreck Coast** | (−1200, 680) | Southwest beach, shipwreck, coastal jungle, Wreck Creek, Gull Point headland | **1 (built)** |
| 2 | Palm Lagoon | (−300, 1000) | Sheltered turquoise lagoon, sand bars, reef break offshore | 2 |
| 3 | Deep Jungle | (−200, 200) | Dense canopy, giant fig trees (treehouse sites), river valleys | 2 |
| 4 | Ilia River & Falls | (−700, 100) → (−1240, 380) | Main river from the highlands; three-tier waterfall at (−650, −80) | 2 |
| 5 | Highland Cloud Forest | (150, −350) | Misty plateau, cooler, ferns and moss | 2 |
| 6 | Sentinel Peak | (200, −500) | Extinct volcano, crater lake, 360° view | 2 |
| 7 | Black Rock Ridge | (300, −1000) | Volcanic north coast, basalt columns, lava tubes (caves) | 6 |
| 8 | Mangrove Delta | (1300, 300) | East-coast mangroves, tidal channels, crabs | 5 |
| 9 | Windward Cliffs | (1200, −700) | Sea cliffs, seabird colonies, wind | 2 |
| 10 | Coral Reef (offshore) | South and west, 100–400 m offshore | Snorkelling, fish, a second wreck | 6 |

Exploration route (intended first-hour path): Wreck Coast → follow Wreck Creek inland → Ilia River → Falls → Deep Jungle (first treehouse site) → Highlands view.

## Phase 1 sector: Wreck Coast
Playable area: **X −1500 to −900, Z 380 to 980** (600 m × 600 m). Ocean lies south and west.
North and east edges border unbuilt regions; the player is stopped there with a message ("dense jungle, opens in a later phase") — the terrain continues visually into fog.

### Coastline (handcrafted polygon, clockwise, land inside)
`(−1560, 380) → (−1510, 520) → (−1470, 640) → (−1400, 740) → (−1320, 810) → (−1220, 848) → (−1120, 842) → (−1070, 860) → (−1040, 920) → (−990, 945) → (−955, 905) → (−940, 850) → (−900, 836) → (−840, 830) → (−840, 380)`
Points outside the sector bound the polygon so distances behave at the edges.

### Elevation profile (by distance inland from the coast, `d`)
| Band | `d` | Height |
|---|---|---|
| Seabed | < −40 m | slopes to −12 m by 200 m offshore |
| Shallows | −40 to 0 | 0 to −1.4 m (wadeable, turquoise) |
| Beach | 0 to 45 m | 0 to ≈ 2 m, gentle |
| Coastal jungle | 45 m + | rises ≈ 9 m per 100 m, with noise variation |

### Landmarks and features
| Feature | Position (x, z) | Size / height | Notes |
|---|---|---|---|
| **The Wreck** (*Meridian*, a two-masted schooner) | (−1350, 790) | 28 m hull, tilted 14° | Spawn point beside it at (−1338, 806). Placeholder geometry in Phase 1. |
| **Wreck Creek** | source (−1240, 380) → mouth (−1225, 852) | 5 m wide, ≈ 2 m channel | Fresh water. Path: (−1240,380) (−1262,500) (−1222,620) (−1250,720) (−1232,800) (−1225,852) |
| **Gull Point** (headland) | (−1000, 890) | +18 m rocky bluff | Cliffs on the seaward side; rocks, sparse palms |
| **Lookout Knoll** | (−1110, 560) | +38 m, radius 75 m | First vantage point over the bay |
| **North Ridge** | along Z ≈ 430 | +55 m | Sector's northern backdrop; wraps into Deep Jungle later |
| Wreck Cove | (−1290, 840) | — | Calm water between wreck and creek mouth |

### Resources and habitats (Phase 1)
| Resource | Where | Gathered as |
|---|---|---|
| Driftwood / sticks | Beach (driftwood), jungle floor (sticks) | Wood |
| Stones | Beach, creek banks, headland | Stone |
| Fibre plants | Jungle edge and creek banks | Plant fibre |
| Palm fronds | At the base of palms | Palm frond |
| Coconuts | Under palms | Coconut (food + water) |
| Fresh water | Wreck Creek | Drink on the spot |

Wildlife habitats are reserved for Phase 5: crabs on the beach, seabirds at Gull Point, fish in the cove.

### Vegetation rules (procedural variation on the handcrafted layout)
- Palms: 15–90 m inland, flatter ground; leaning seaward.
- Broadleaf jungle trees: 70 m+ inland, slope < 0.7, ≥ 7 m from the creek.
- Ferns and bushes: jungle floor, dense along creek banks.
- Rocks: steep ground, headland, creek banks.
- Clearings kept free: 18 m around the wreck, 4 m along the creek centre line.
Placement is seeded (seed `1719`) so the island is identical for every player.
