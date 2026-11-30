# QA_TEST_PLAN.md

## Layers
1. **Typecheck + build** on every PR (CI).
2. **Automated game tests** (Playwright, phone-sized Chromium with software WebGL) on every PR and on `main`.
3. **Real devices** via BrowserStack: iPhone (Safari) and a mid-range Android (Chrome) for each PR preview.
4. **UAT** by the independent UAT Specialist against the ticket's acceptance criteria.

## Coverage matrix (Phase 1)
| Area | Automated test | Real device |
|---|---|---|
| Boot, no console errors, start screen | smoke | ✔ |
| Movement (walk, sprint, jump), terrain following, sector boundary | movement | ✔ |
| Swimming in deep water | movement | — |
| Camera switch FP ↔ TP keeps player state | camera | ✔ |
| Touch controls (joystick, look, buttons) | touch | ✔ |
| Gathering updates inventory; resource depletes | gameplay | ✔ |
| Crafting consumes exact resources | gameplay | — |
| Building places a structure with collision; sleep in shelter | gameplay | ✔ |
| Survival drain differs by mode | gameplay | — |
| Day/night lighting changes | world | ✔ |
| Save → reload restores state | save | ✔ |
| Performance stats reported | perf | ✔ (FPS) |

Results for each run are recorded in the PR and summarised in PERFORMANCE_REPORT.md / KNOWN_ISSUES.md. A test is only reported as passed if it actually ran.
