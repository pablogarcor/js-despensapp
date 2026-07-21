# Repository Map

Status: Current as of 2026-07-21
Scope: `/home/pablo/WebstormProjects/js-despensapp`

## Purpose and shape

DespensApp is a mobile-first browser MVP for pantry inventory, recipes, weekly meal planning, shopping gaps, backup import/export, and PWA offline use. The app has no backend: user data is stored locally in IndexedDB. The product purpose and business rules are documented in [README.md](../../README.md) and [AGENTS.md](../../AGENTS.md); the referenced visual contract in [stich/DESIGN.md](../../stich/DESIGN.md) describes a "Minimal Utility" design system with dense mobile workflows, sage/slate colors, Hanken Grotesk typography, low decoration, and touch-friendly controls.

## Setup and commands

| Purpose | Command | Source |
|---|---|---|
| Install local dependencies | `npm install` | [README.md](../../README.md) |
| Install CI dependencies | `npm ci` | [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml) |
| Development server | `npm run dev` | [package.json](../../package.json), [README.md](../../README.md) |
| Production build | `npm run build` | [package.json](../../package.json), [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml) |
| Preview production build | `npm run preview` | [package.json](../../package.json), [README.md](../../README.md) |
| Business tests | `npm test` | [package.json](../../package.json), [README.md](../../README.md) |
| Regenerate PWA PNG icons | `npm run pwa:icons` | [package.json](../../package.json), [scripts/generate-pwa-icons.js](../../scripts/generate-pwa-icons.js) |
| Dependency audit after dependency changes | `npm audit --audit-level=low` | [AGENTS.md](../../AGENTS.md) |

No lint, typecheck, migration, or `build:github-pages` script is configured in [package.json](../../package.json). Database migrations are embedded in `IndexedDbClient.open()` rather than exposed as a command.

## Structure

- [index.html](../../index.html) - SPA shell, PWA metadata links, and module entry to `/src/main.js`.
- [src/main.js](../../src/main.js) - runtime bootstrap: imports CSS, creates `IndexedDbClient`, `PantryService`, and `PantryApp`, opens IndexedDB, seeds demo data, starts UI, and registers the service worker.
- [src/domain](../../src/domain) - pure rules and shared types: planning date math, shopping calculations, ids, backup creation/validation, constants, and `DomainError`.
- [src/services/pantryService.js](../../src/services/pantryService.js) - service facade and dashboard aggregation. Concrete service methods live in [src/services/pantryService](../../src/services/pantryService) for pantry, recipes, planned meals, shopping, validation, sorting, and text helpers.
- [src/storage](../../src/storage) - storage adapters: `IndexedDbClient` for browser IndexedDB, `MemoryDatabase` for tests, `seedData` for first-run demo records, and `browserStorage` for small UI-only localStorage flags.
- [src/ui/PantryApp.js](../../src/ui/PantryApp.js) - SPA controller with ephemeral UI state, root event listeners, rendering orchestration, toast handling, and undo dispatch. Event handlers are split under [src/ui/events](../../src/ui/events); render methods are split under [src/ui/render](../../src/ui/render).
- [src/ui/renderUtils.js](../../src/ui/renderUtils.js) - formatting, plan summaries, search normalization, unit options, and HTML escaping helpers used by template renders.
- [src/styles.css](../../src/styles.css) and [src/styles](../../src/styles) - CSS entry and modular mobile-first style layers.
- [src/pwa](../../src/pwa) and [public/sw.js](../../public/sw.js) - service worker registration, install prompt state, offline cache strategies, and PWA behavior.
- [public](../../public) - manifest, offline fallback, PWA icons, and UI icon SVGs.
- [scripts/generate-pwa-icons.js](../../scripts/generate-pwa-icons.js) - dependency-free Node script that rasterizes `public/icons/despensapp-icon.svg` into required PNG icons.
- [tests](../../tests) - `node:test` business tests using `MemoryDatabase` and deterministic service dependencies.
- [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml) - GitHub Pages CI/CD.
- [stich](../../stich) - ignored design artifacts and screen/design references; not part of the built app.

## Runtime flows

1. Browser navigation loads [index.html](../../index.html) -> [src/main.js](../../src/main.js) opens `IndexedDbClient` -> `seedDemoData()` populates demo pantry/recipes once via `meta.demoSeeded` -> `PantryApp.start()` registers delegated events and calls `refresh()` -> `PantryService.getDashboard()` aggregates stores and computed state -> `PantryApp.render()` paints the active view.
2. Pantry forms in [src/ui/events/formSubmit/pantryForms.js](../../src/ui/events/formSubmit/pantryForms.js) call service methods such as `createPantryItem()`, `updatePantryItem()`, `addPantryItemQuantity()`, and `subtractPantryItemQuantity()`. The service validates duplicates, quantities, unit-change recipe updates, dependency blocks, and generated shopping state cleanup before writing storage.
3. Recipe forms in [src/ui/events/formSubmit/recipeForms.js](../../src/ui/events/formSubmit/recipeForms.js) call `createRecipe()` and `updateRecipe()`. Validation in `normalizeMealTypes()` and `normalizeIngredients()` requires at least one valid meal type, existing pantry items, positive quantities, and no repeated ingredient.
4. Plan forms/actions in [src/ui/events/formSubmit/planForms.js](../../src/ui/events/formSubmit/planForms.js) and [src/ui/events/clickActions/planActions.js](../../src/ui/events/clickActions/planActions.js) call `planNextWeek()`, `completeWeekPlan()`, `createPlannedMeal()`, `createPlannedNote()`, edit/convert note methods, deletion, and `resolvePastMeal()`. Pure date and random-plan behavior comes from [src/domain/planning.js](../../src/domain/planning.js).
5. Shopping state is computed in `getDashboard()` from future planned meals, recipes, and pantry stock. [src/services/pantryService/shopping.js](../../src/services/pantryService/shopping.js) persists only checked generated items and manual extras, then `applyShoppingPurchase()` updates or creates pantry items and clears purchased shopping state in a `replaceStores()` call.
6. Past planned meals are split into `pendingMeals` by `getDashboard()`. [src/ui/PantryApp.js](../../src/ui/PantryApp.js) opens the confirmation modal on the Plan view unless omitted for today; `resolvePastMeal()` consumes recipe ingredients only when the user marks a recipe meal as cooked.
7. Backup export calls `PantryService.exportBackup()` -> `createBackup()` -> [src/ui/downloadBackup.js](../../src/ui/downloadBackup.js). Import reads a selected file, confirms replacement, calls `validateBackup()`, validates cross-store relationships, and replaces stores in one operation.
8. In production and secure contexts, [src/pwa/registerServiceWorker.js](../../src/pwa/registerServiceWorker.js) registers [public/sw.js](../../public/sw.js) under `import.meta.env.BASE_URL`. The service worker precaches the shell and Vite `asset-manifest.json` assets, uses network-first navigation, and cache-first static assets.

## Interfaces and data

- APIs/events/jobs: there is no application HTTP API, backend job, or message queue. Runtime integrations are browser APIs: DOM events, IndexedDB, Cache API/service worker, Web App Manifest, localStorage for UI prompt flags, `beforeinstallprompt`, `Blob` download URLs, and `crypto.randomUUID`.
- Persistence: `IndexedDbClient` opens database `despensapp` at `DB_VERSION = 3` with object stores `pantryItems`, `recipes`, `plannedMeals`, `shoppingItems`, and `meta`. Stores use `id` key paths except `meta`, which uses `key`. Version 3 migrates old planned meals without `kind` to `kind: 'recipe'`.
- Data model: JSDoc typedefs in [src/domain/types.js](../../src/domain/types.js) define `PantryItem`, `Recipe`, `PlannedMeal`, `ShoppingItem`, backup data, dashboard snapshots, meal types, plan note titles, and default units.
- Backup contract: [src/domain/backup/constants.js](../../src/domain/backup/constants.js) exports app id `despensapp`, current schema version `3`, and supported import versions `1`, `2`, and `3`. Entity validators under [src/domain/backup](../../src/domain/backup) enforce ids, dates, quantities, recipe-to-pantry relations, planned meal slots, planned meal recipe compatibility, note fields, and shopping item pantry references.
- External systems: GitHub Pages is the only configured deployment integration. The app itself does not read secrets or call third-party services.
- Environment boundaries: Vite `import.meta.env.PROD` and `import.meta.env.BASE_URL` are used for service worker scope and public asset URLs. `.env` and `.env.*` are ignored by [.gitignore](../../.gitignore).

## Tests and quality gates

- Test runner: `npm test` runs `node --test tests/*.test.js`.
- Test storage: [tests/helpers/pantryTestHelpers.js](../../tests/helpers/pantryTestHelpers.js) builds `PantryService` with `MemoryDatabase`, fixed date `2026-06-20T12:00:00`, and deterministic random selection.
- Covered areas: pantry item integrity in [tests/pantryItems.test.js](../../tests/pantryItems.test.js), recipe integrity in [tests/recipes.test.js](../../tests/recipes.test.js), weekly planning and pending meal rules in [tests/planning.test.js](../../tests/planning.test.js), shopping list purchase behavior in [tests/shopping.test.js](../../tests/shopping.test.js), backup import/export in [tests/backups.test.js](../../tests/backups.test.js), and global reset in [tests/settingsReset.test.js](../../tests/settingsReset.test.js).
- Configured checks: CI executes `npm test` before `npm run build`. There is no configured lint or typecheck command.
- Repository guidance: [AGENTS.md](../../AGENTS.md) asks for `npm test` and `npm run build` before closing functional changes, plus `npm run pwa:icons` when PWA icon/manifest assets change and `npm audit --audit-level=low` when dependencies change.

## Build, deploy, and operation

- Vite builds to `dist/` and emits `dist/asset-manifest.json` because [vite.config.js](../../vite.config.js) sets `build.manifest` to `asset-manifest.json`.
- [public/sw.js](../../public/sw.js) reads the build manifest during install to precache hashed assets without hardcoding filenames.
- The GitHub Pages workflow runs on push to `master` and manually via `workflow_dispatch`; it uses Ubuntu, Node 24, npm cache, `npm ci`, `npm test`, `npm run build`, uploads `dist`, and deploys with official Pages actions.
- [README.md](../../README.md) documents deployment to `https://app.despensapp.xyz/` with root Vite base. [AGENTS.md](../../AGENTS.md) documents a no-custom-domain deployment under `/js-despensapp/`; see conflicts below.
- Operationally, all user data remains device/browser-local. Offline use depends on a first successful load over HTTPS or localhost-equivalent secure origin so the service worker can cache the shell.

## Generated and protected areas

- Ignored generated/dependency paths: `node_modules/`, `dist/`, and `coverage/`.
- Ignored local/tooling paths: `.idea/`, `AGENTS.md`, and `stich/`.
- Ignored secrets/config: `.env` and `.env.*`; `!.env.example` is allowed if added.
- Generated assets: `public/icons/icon-180.png`, `icon-192.png`, `icon-512.png`, and `maskable-icon-512.png` are generated from `public/icons/despensapp-icon.svg` by `npm run pwa:icons`.
- Generated build metadata: `asset-manifest.json` is emitted into `dist/` by Vite and consumed by the service worker.
- No vendored source, database schema files, server migrations, or generated API clients were observed.

## Domain mapping

Documented domain areas are pantry items, recipes, planned meals, shopping list, backups, settings reset, and PWA/offline installation. The code mirrors these areas in service modules and UI render/event modules, but no explicit bounded context or DDD context map was found. Treat these as navigational areas, not formal bounded contexts.

## Open questions or conflicts

- Deployment docs conflict: [README.md](../../README.md) and [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml) describe root-base deploy for `https://app.despensapp.xyz/` using `npm run build`; [AGENTS.md](../../AGENTS.md) says GitHub Pages publishes under `/js-despensapp/` and requires `npm run build:github-pages`, but [package.json](../../package.json) has no `build:github-pages` script and [vite.config.js](../../vite.config.js) has no `base` setting.
- [AGENTS.md](../../AGENTS.md) lists an older/coarser structure for `src/services`, `src/ui`, and `src/styles`; [README.md](../../README.md) and the current tree show those areas split into submodules.
- [index.js](../../index.js) exists at the repository root but is not referenced by [index.html](../../index.html), [package.json](../../package.json), or the Vite config.
