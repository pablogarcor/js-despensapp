# Domain Overview

Status: Current as of 2026-07-21

## Sources

- [README.md](../../README.md) - product purpose, data model, integrity rules, usage flows, backup contract, MVP limitations.
- [Repository map](../engineering/repository-map.md) - repository structure, runtime flows, storage, tests, and known documentation conflicts.
- [Domain types](../../src/domain/types.js), [planning rules](../../src/domain/planning.js), and [PantryService](../../src/services/pantryService.js) modules - observed behavior and validations.
- [Business tests](../../tests) - executable evidence for pantry, recipes, planning, shopping, backup, and reset behavior.
- Stakeholder interview, 2026-07-21 - confirmation of planning horizon, duplicate names, decimal quantities, generated shopping recalculation, backup replacement, and meal history scope.

This is an existing system. Product claims from `README.md` are treated as confirmed. Code and tests are treated as observed implementation evidence, not standalone business truth.

## Purpose And Outcome

DespensApp is a mobile-first browser MVP for managing a local pantry, creating recipes from existing pantry items, planning meals for the next week, identifying shopping gaps, applying purchases back into stock, and exporting/importing local data backups.

The main business outcome is a lightweight personal planning loop: know what is available, decide what to cook, know what to buy, update stock after cooking or shopping, and keep the data portable without a backend.

Status: confirmed.

## Scope

In scope:

- Manage pantry items with quantity and unit.
- Create and edit recipes whose ingredients must already exist in the pantry.
- Plan breakfast, lunch, and dinner slots for the next seven days.
- Mark a slot as `No cocinar` instead of planning a recipe.
- Resolve past planned meals by confirming whether they were cooked.
- Calculate shopping shortages from the active plan and current pantry.
- Add manual shopping extras and apply purchased items to the pantry.
- Export and import versioned JSON backups.
- Reset all primary user data.
- Use the app offline after an initial successful load.

Out of scope for the MVP:

- Automatic unit conversion.
- Shopping organization by aisle, store, or price.
- Multi-user accounts, backend sync, and cross-device sync.
- Background sync, push notifications, and silent data updates.
- Merge-style backup import.
- Cooked meal history and plan-adherence analytics for the current MVP.

Status: confirmed.

## Actors And Stakeholders

- Local app user: maintains pantry, recipes, plan, shopping list, and backups. Status: confirmed.
- Household or meal planner: likely real-world role represented by the local app user. Status: inferred.
- Browser/device storage: owns the only persisted user data through IndexedDB. Status: observed.
- Product maintainer: owns business documentation, tests, and deployment. Status: inferred.

## Capabilities And Main Flows

1. Pantry setup and stock adjustment: the user adds pantry items, increases stock after buying, subtracts manual usage or waste, edits name/quantity/unit, and may delete items not used by recipes.
2. Recipe catalog: the user creates recipes from pantry items, assigns compatible meal types, and maintains ingredient quantities per serving.
3. Weekly planning: the user fills free meal slots from tomorrow onward, generates a full random week, completes remaining free slots, edits recipe meals, or marks slots as `No cocinar`. Pressing `Planificar semana` replaces today's and future planned meals, then generates the next seven days starting tomorrow.
4. Past meal resolution: past planned recipe meals remain pending until the user marks them cooked or not cooked; cooked meals consume pantry ingredients. Past `No cocinar` entries resolve without stock impact.
5. Shopping loop: the app compares active planned recipe meals with pantry stock, shows shortages and unavailable meals, lets the user mark generated shortages or manual extras as bought, then applies checked items back to pantry stock.
6. Data portability and reset: the user exports/imports a versioned backup or deletes all main user data from settings.
7. Offline use: the installed or cached PWA can open offline, while user data remains local to the browser.

Status: confirmed for the product flow; implementation details are observed in service modules and tests.

## Subdomains And Boundaries

Confirmed product subdomains:

- Pantry inventory.
- Recipe catalog.
- Weekly meal planning.
- Shopping fulfillment.
- Backup and restore.
- Settings reset.
- Offline shell and installation support.

Proposed bounded context:

- `Local Pantry Planning` owns the full pantry, recipe, plan, shopping, and backup language in this MVP. A single context is appropriate unless future product work introduces separate teams, external integrations, server sync, pricing, store catalogs, or household sharing.

Status: proposed. The current code structure mirrors these areas, but no explicit bounded-context decision exists.

## Context Relationships And External Systems

- IndexedDB is the primary data store for pantry, recipes, planned meals, shopping items, and metadata. Status: observed.
- `localStorage` stores small UI-only flags, not primary user data. Status: observed.
- Browser PWA APIs provide manifest, service worker cache, install prompts, and offline shell behavior. Status: observed.
- GitHub Pages is the deployment integration for the static app. Status: observed.
- There is no backend API, account system, third-party service call, server job, queue, or secret-bearing integration. Status: confirmed.
