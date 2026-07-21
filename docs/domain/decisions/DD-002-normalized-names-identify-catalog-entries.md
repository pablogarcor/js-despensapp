# DD-002 - Normalized Names Identify Catalog Entries

Status: Accepted
Date: 2026-07-21
Context: Local Pantry Planning

## Context

The service rejects duplicate pantry item names and duplicate recipe names using normalized text comparison. The product meaning behind that behavior needed confirmation because duplicate handling affects import, future sync, and merge-style features.

## Decision

Within each user-maintained catalog, two entries with the same normalized name are the same thing and must not both exist.

This applies to pantry items within the pantry catalog and recipes within the recipe catalog.

## Consequences

- Pantry item names remain unique under normalized comparison.
- Recipe names remain unique under normalized comparison.
- Future import, sync, or merge features must treat normalized-name collisions as identity conflicts.
- This decision does not merge different domain terms; pantry items and recipes remain different concepts.

## Sources

- [pantry service](../../../src/services/pantryService/pantry.js)
- [recipe service](../../../src/services/pantryService/recipes.js)
- [pantry tests](../../../tests/pantryItems.test.js)
- Stakeholder interview, 2026-07-21
