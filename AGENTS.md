# ISLAND: Beyond Survival — notes for anyone working in this repo (Claude, Codex, humans)

Mobile-first browser survival game on one enormous handcrafted tropical island. Three.js + TypeScript + Vite.
Michael owns the game and approves every merge. Work is tracked in Linear (project **ISLAND: Beyond Survival**, team MIC).
Merges to `main` deploy to Netlify once the site is connected (see Linear).

The standing rules are the **Project Instructions** (Game Development Operating Standards v1.0). Summary of what matters day to day:

## Workflow
- One Linear ticket → one branch → one PR. Branch names come from the Linear ticket.
- Change control: MINOR (inside existing architecture) → proceed. MODERATE (several systems) → plan in the ticket first. MAJOR (core architecture, island design, gameplay direction, platform, locked decisions) → ask Michael first.
- Also ask Michael before: adding dependencies, paid services, removing a major feature.
- Locked decisions: FP + TP switchable with shared player state; one handcrafted island; realistic survival + optional family-friendly mode on the same systems; browser, mobile-first, desktop supported.

## Definition of done
A change is ready for Michael to merge only when:
1. **Tests:** the **QA / Game tests** check is green; new behavior ships with a test in `tests/`.
2. **Real phone:** the PR preview was opened on a real phone via BrowserStack, with screenshots.
3. **UAT sign-off:** the UAT Specialist (`.claude/agents/uat-specialist.md`) posted **UAT: PASS** on the Linear ticket and the PR.
4. **Docs:** `docs/` reflects what actually exists (CHANGELOG, KNOWN_ISSUES, and any system doc touched).
5. **Michael** merges.

Report status honestly using: Implemented · Integrated · Tested · Verified · Incomplete · Blocked.

## Running
```
npm ci
npm run dev            # local dev server (http://localhost:8765)
npm run build          # production build → dist/
npm run build:single   # one self-contained HTML file → dist-single/ (phone preview)
npx playwright install chromium   # once
npm test               # full test suite (builds and serves automatically)
BASE_URL=https://<deploy-url> npx playwright test   # against a deploy
```

## QA hooks
With `?qa` in the URL the game exposes `window.__qa` (state, teleport, set time, give items, stick input, save/load). See `src/qa/QaApi.ts` and `tests/helpers.ts`. Players never see this without `?qa`.
Wait on game state in tests, not wall-clock time — CI renders on a software GPU.

## Code layout
See `docs/SYSTEM_ARCHITECTURE.md`. Short version: `src/core` (loop + events), `src/world` (terrain, ocean, sky, vegetation), `src/player`, `src/camera`, `src/input`, `src/gameplay`, `src/save`, `src/ui`, `src/qa`. Tunables live in `src/config`. The island layout is authored in `src/world/terrain/islandLayout.ts` and documented in `docs/WORLD_DESIGN.md` — keep them in sync.
