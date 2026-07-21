# Domain Model

Status: Current as of 2026-07-21

Sources: [README.md](../../README.md), [repository map](../engineering/repository-map.md), observed service/test behavior, and stakeholder interview on 2026-07-21.

## Bounded Context: Local Pantry Planning

Status: proposed

### Responsibility And Owned Information

`Local Pantry Planning` owns the user's local pantry inventory, recipe catalog, weekly meal plan, shopping state, backup/restore contract, and reset behavior for the MVP.

Owned information:

- Pantry items: id, name, quantity, unit, createdAt, updatedAt.
- Recipes: id, name, compatible meal types, ingredients by pantry item and quantity per serving, createdAt, updatedAt.
- Planned meals: id, kind, date, meal type, recipe/servings for recipe meals, title/note for `No cocinar`, createdAt, updatedAt.
- Shopping items: persisted checked state for generated shortages and full data for manual extras.
- Backup data: versioned export/import envelope plus pantry, recipe, planned meal, and shopping data.

No separate bounded context is confirmed. The product is currently a single local browser app without backend, account, store catalog, household sharing, or external data feeds.

### Pantry Inventory Rules

- RULE-LPP-001 [confirmed] User data for pantry, recipes, plan, shopping, and backups is local to the browser; there is no backend sync.
- RULE-LPP-002 [confirmed] Quantities and servings may use decimals when the user considers the decimal amount useful for the unit.
- RULE-LPP-010 [observed] A pantry item requires a non-empty name, non-empty unit, and non-negative quantity.
- RULE-LPP-011 [confirmed] Pantry item names are unique under normalized Spanish text comparison because two pantry items with the same name are the same alimento.
- RULE-LPP-012 [confirmed] Adding stock to an existing item keeps the item's unit and requires a positive quantity.
- RULE-LPP-013 [confirmed] Manual stock subtraction requires a positive quantity and floors the resulting stock at zero.
- RULE-LPP-014 [confirmed] Editing a pantry item preserves its id.
- RULE-LPP-015 [confirmed] If an item used by recipes changes unit, every affected recipe must get a reviewed quantity per serving before the unit change is accepted.
- RULE-LPP-016 [confirmed] A pantry item cannot be deleted while any recipe uses it.
- RULE-LPP-017 [confirmed] The pantry cannot be emptied while any recipe uses saved pantry items.
- RULE-LPP-018 [observed] Generated shopping checked state tied to a pantry item is cleared when that pantry item stock changes or is removed.

Key concepts:

- Pantry item is an entity because its id remains stable across edits.
- Quantity and unit belong to the pantry item; recipe ingredient quantities are interpreted in that same unit.

### Recipe Catalog Rules

- RULE-LPP-020 [observed] A recipe requires a non-empty name.
- RULE-LPP-021 [confirmed] Recipe names are unique under normalized Spanish text comparison because two recipes with the same name are the same recipe.
- RULE-LPP-022 [confirmed] A recipe must have at least one compatible meal type.
- RULE-LPP-023 [confirmed] A recipe must have at least one ingredient.
- RULE-LPP-024 [confirmed] Every recipe ingredient must reference an existing pantry item and have a positive quantity per serving.
- RULE-LPP-025 [confirmed] A recipe cannot repeat the same pantry item as an ingredient.
- RULE-LPP-026 [confirmed] Editing a recipe preserves its id.
- RULE-LPP-027 [confirmed] A planned recipe cannot lose a meal type that is already used by one of its planned meals.
- RULE-LPP-028 [confirmed] A recipe cannot be deleted while it is used by a recipe planned meal.
- RULE-LPP-029 [confirmed] Recipes cannot be emptied while any recipe is planned.
- RULE-LPP-030 [confirmed] `No cocinar` entries do not block recipe deletion.

Key concepts:

- Recipe is an entity with stable id and editable name, meal types, and ingredients.
- Ingredient is a value inside a recipe: pantry item id plus quantity per serving.

### Weekly Planning Rules

- RULE-LPP-040 [confirmed] The supported meal types are breakfast, lunch, and dinner, displayed as Desayuno, Comida, and Cena.
- RULE-LPP-041 [confirmed] Automatic weekly planning creates slots for seven days starting tomorrow.
- RULE-LPP-042 [confirmed] Pressing `Planificar semana` clears today's and future planned meals before creating the next seven-day plan; past planned meals remain pending.
- RULE-LPP-043 [confirmed] Completing the week fills only free slots and keeps existing planned meals.
- RULE-LPP-044 [confirmed] A date plus meal type can be occupied by at most one planned meal or `No cocinar` entry.
- RULE-LPP-045 [confirmed] Manual recipe meals and `No cocinar` entries can only be added inside the next seven-day editable horizon, whose first date is tomorrow.
- RULE-LPP-046 [confirmed] Manual recipe meals must use a recipe compatible with the selected meal type.
- RULE-LPP-047 [confirmed] Recipe meal servings must be positive.
- RULE-LPP-048 [confirmed] Editing a recipe planned meal preserves its date and meal type; only recipe and servings can change.
- RULE-LPP-049 [confirmed] `No cocinar` occupies a slot without recipe or servings.
- RULE-LPP-050 [confirmed] `No cocinar` reasons are `Sobras`, `Comer fuera`, `Congelado`, and `Otro motivo`.
- RULE-LPP-051 [confirmed] `Otro motivo` requires a non-empty detail.
- RULE-LPP-052 [confirmed] `No cocinar` entries do not generate shopping needs and do not consume pantry stock when resolved.
- RULE-LPP-053 [confirmed] A past recipe meal marked as cooked consumes `ingredient quantity per serving * servings` from pantry stock.
- RULE-LPP-054 [confirmed] Consuming a recipe never makes pantry stock negative.
- RULE-LPP-055 [confirmed] A past planned meal is removed after the user resolves it as cooked or not cooked.
- RULE-LPP-056 [observed] Legacy note title `Nota libre` is normalized to `Otro motivo`.

Key concepts:

- Meal slot is a value: date plus meal type.
- Planned meal is an entity occupying a slot. Its `kind` decides whether it is a recipe meal or a `No cocinar` entry.

Lifecycle:

- Free slot -> recipe planned meal -> edited, converted to `No cocinar`, deleted, or becomes past pending -> resolved.
- Free slot -> `No cocinar` entry -> edited, deleted, or becomes past pending -> resolved without stock impact.

### Shopping Fulfillment Rules

- RULE-LPP-060 [confirmed] The generated shopping list is calculated from active recipe planned meals, recipes, and current pantry stock.
- RULE-LPP-061 [confirmed] Generated shopping quantities are aggregated by pantry item and compared with available pantry quantity.
- RULE-LPP-062 [confirmed] `No cocinar` entries are ignored by shopping calculations.
- RULE-LPP-063 [confirmed] The app identifies planned recipe meals that cannot be prepared with current stock and shows the missing ingredients for those meals.
- RULE-LPP-064 [observed] Unavailable meals are calculated chronologically with virtual stock consumption, so the first meal that runs short is identified.
- RULE-LPP-065 [confirmed] Generated shopping items persist checked state only; name and missing quantity remain calculated.
- RULE-LPP-066 [confirmed] Manual shopping extras persist name, quantity, unit, and checked state.
- RULE-LPP-067 [confirmed] Finalizing shopping requires at least one checked item that can be applied.
- RULE-LPP-068 [confirmed] A checked generated shortage increases its existing pantry item by the current recalculated missing quantity at `Finalizar compra` time.
- RULE-LPP-069 [confirmed] A checked manual extra increases an existing pantry item when the normalized name matches and the unit is the same.
- RULE-LPP-070 [confirmed] A checked manual extra creates a new pantry item when no pantry item with the same normalized name exists.
- RULE-LPP-071 [confirmed] A checked manual extra is rejected when a pantry item with the same normalized name exists in a different unit.
- RULE-LPP-072 [observed] Purchased shopping items are removed after shopping is finalized; generated state for touched pantry items is also cleared.

Key concepts:

- Generated shortage is derived from the plan and pantry.
- Manual extra is a user-entered shopping entity.
- Shopping fulfillment updates pantry stock but does not mark planned meals as cooked.

### Backup, Import, And Reset Rules

- RULE-LPP-080 [confirmed] A backup has app id `despensapp`, a schema version, export timestamp, and data for pantry items, recipes, planned meals, and shopping items.
- RULE-LPP-081 [confirmed] Current backup schema version is 3.
- RULE-LPP-082 [confirmed] Import supports schema versions 1, 2, and 3.
- RULE-LPP-083 [confirmed] Schema version 1 imports with an empty shopping list.
- RULE-LPP-084 [confirmed] Planned meals from schema versions 1 and 2 are interpreted as recipe meals.
- RULE-LPP-085 [confirmed] Import validates duplicate ids, required fields, quantities, dates, meal types, recipe-to-pantry references, planned meal slots, recipe compatibility, note fields, and shopping-to-pantry references.
- RULE-LPP-086 [confirmed] Backup import always replaces all current primary data after the backup is valid; merge import is not part of the backup concept.
- RULE-LPP-087 [observed] Invalid import preserves the current data.
- RULE-LPP-088 [confirmed] `Borrar todo` clears pantry, recipes, planned meals, and shopping items together, bypassing dependency blocks that protect partial deletes.

### Commands And Events

Observed commands are service methods rather than explicit domain events:

- Pantry: create, update, add quantity, subtract quantity, delete, restore, clear.
- Recipes: create, update, delete, restore, clear.
- Planning: plan next week, complete week, create recipe meal, create `No cocinar`, update recipe meal, convert to `No cocinar`, update `No cocinar`, delete, resolve past meal.
- Shopping: create extra, mark/unmark item, delete extra, finalize purchase.
- Data: export backup, import backup, clear all data.

No persistent event stream, external message, or cross-system domain event was observed.

### Dependencies And Integration Contracts

- IndexedDB persists primary user data locally.
- Browser service worker/cache APIs support offline shell behavior but do not own business data.
- Backup JSON is the only portable integration contract.
- GitHub Pages deployment is operational infrastructure, not a domain integration.

### Observed Implementation Mismatches Or Ambiguities

- No current blocking mismatch remains after stakeholder confirmation on 2026-07-21.
- Cooked meal history remains out of scope for the current MVP, but may become useful later for measuring plan adherence.
