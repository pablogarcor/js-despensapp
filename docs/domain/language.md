# Ubiquitous Language

Status: Current as of 2026-07-21

## Terms

### DespensApp
Definition: Mobile-first browser app for local pantry, recipes, weekly planning, shopping gaps, and backups.
Context: Whole product.
Status: confirmed
Do not confuse with: a backend service or multi-device account product.
Source: [README.md](../../README.md), [repository map](../engineering/repository-map.md)

### Despensa
Definition: The user's current inventory of available food items.
Context: Pantry inventory.
Status: confirmed
Do not confuse with: shopping list items that have not been applied to stock.
Source: [README.md](../../README.md)

### Alimento
Definition: A pantry item with stable id, visible name, available quantity, unit, and audit timestamps.
Context: Pantry inventory, recipes, shopping.
Status: confirmed
Do not confuse with: an ingredient reference inside a recipe or a manual shopping extra. Two pantry items with the same normalized name are the same alimento and must not both exist.
Source: [README.md](../../README.md), [domain types](../../src/domain/types.js), stakeholder interview 2026-07-21

### Cantidad Disponible
Definition: Amount of an alimento currently available in the pantry, measured in that alimento's unit.
Context: Pantry inventory and stock calculations.
Status: confirmed
Do not confuse with: recipe quantity per serving or shopping missing quantity. Decimal values are allowed when the user considers them useful for the unit.
Source: [README.md](../../README.md), [planning rules](../../src/domain/planning.js), stakeholder interview 2026-07-21

### Unidad
Definition: Unit used to measure an alimento and every recipe ingredient that references it.
Context: Pantry inventory and recipes.
Status: confirmed
Do not confuse with: an automatically convertible unit; the MVP does not convert units.
Source: [README.md](../../README.md)

### Receta
Definition: Named preparation that can be planned in one or more meal types and contains pantry-backed ingredients per serving.
Context: Recipe catalog and weekly planning.
Status: confirmed
Do not confuse with: a planned meal; a recipe can exist without being scheduled. Two recipes with the same normalized name are the same recipe and must not both exist.
Source: [README.md](../../README.md), [domain types](../../src/domain/types.js), stakeholder interview 2026-07-21

### Ingrediente
Definition: Reference from a recipe to an existing pantry item, with a positive quantity per serving.
Context: Recipe catalog.
Status: confirmed
Do not confuse with: a standalone pantry item; deleting pantry items is restricted when recipes reference them.
Source: [README.md](../../README.md), [recipe validation](../../src/services/pantryService/recipeValidation.js)

### Racion
Definition: Multiplier used to calculate the amount of each recipe ingredient needed for a planned meal.
Context: Weekly planning, cooking, and shopping.
Status: confirmed
Do not confuse with: quantity per serving stored on the recipe. Decimal servings are allowed when the user considers them useful.
Source: [README.md](../../README.md), [planning rules](../../src/domain/planning.js), stakeholder interview 2026-07-21

### Franja
Definition: Supported moment of the day for planning: breakfast, lunch, or dinner, displayed as Desayuno, Comida, and Cena.
Context: Recipes and planned meals.
Status: confirmed
Do not confuse with: calendar date; a planned slot is the pair of date and franja.
Source: [README.md](../../README.md), [domain types](../../src/domain/types.js)

### Hueco
Definition: Free date/franja pair inside the next seven-day planning horizon.
Context: Weekly planning.
Status: confirmed
Do not confuse with: an occupied planned meal or `No cocinar` entry.
Source: [README.md](../../README.md), [planning tests](../../tests/planning.test.js)

### Plan Semanal
Definition: The set of occupied and free breakfast/lunch/dinner slots for the next seven days, starting with tomorrow as the first editable/generated meal date.
Context: Weekly planning.
Status: confirmed
Do not confuse with: historical meals pending resolution. Running `Planificar semana` deletes today's and future planned meals before generating tomorrow's seven-day plan.
Source: [README.md](../../README.md), [planning rules](../../src/domain/planning.js), stakeholder interview 2026-07-21

### Comida Planificada
Definition: Occupied meal slot that either references a recipe and servings, or records a `No cocinar` reason.
Context: Weekly planning.
Status: confirmed
Do not confuse with: a recipe template.
Source: [README.md](../../README.md), [domain types](../../src/domain/types.js)

### No Cocinar
Definition: Planned slot occupation with a predefined reason and optional detail, without recipe, servings, shopping, or stock impact.
Context: Weekly planning.
Status: confirmed
Do not confuse with: a recipe named "No cocinar" or a cooked meal.
Source: [README.md](../../README.md), [planned meal service](../../src/services/pantryService/plannedMeals.js)

### Motivo
Definition: Reason attached to a `No cocinar` entry: `Sobras`, `Comer fuera`, `Congelado`, or `Otro motivo`; `Otro motivo` requires detail.
Context: Weekly planning.
Status: confirmed
Do not confuse with: free-form note for every reason; only `Otro motivo` requires it.
Source: [README.md](../../README.md), [domain types](../../src/domain/types.js)

### Comida Pasada Pendiente
Definition: Planned meal dated before today that remains stored until the user confirms whether it was cooked.
Context: Past meal resolution and stock consumption.
Status: confirmed
Do not confuse with: future planned meals shown in the active weekly plan.
Source: [README.md](../../README.md), [PantryService dashboard](../../src/services/pantryService.js)

### Cocinado
Definition: User confirmation that a past recipe meal was prepared; this consumes pantry ingredients by quantity per serving times servings.
Context: Past meal resolution.
Status: confirmed
Do not confuse with: marking a shopping item as bought.
Source: [README.md](../../README.md), [planning tests](../../tests/planning.test.js)

### Lista De Compra
Definition: Actionable shopping view made from generated plan shortages plus manual extras.
Context: Shopping fulfillment.
Status: confirmed
Do not confuse with: pantry stock; only finalized checked items update stock.
Source: [README.md](../../README.md), [shopping service](../../src/services/pantryService/shopping.js)

### Faltante Generado
Definition: Shopping line calculated from future/current planned recipe meals and current pantry stock; persisted data stores checked state, not calculated quantity.
Context: Shopping fulfillment.
Status: confirmed
Do not confuse with: a manual extra entered directly by the user. If plan or pantry changes before finalizing shopping, the current recalculated shortage is the one applied.
Source: [README.md](../../README.md), [shopping state](../../src/services/pantryService/shoppingState.js), stakeholder interview 2026-07-21

### Extra Manual
Definition: User-added shopping item with name, quantity, unit, and checked state.
Context: Shopping fulfillment.
Status: confirmed
Do not confuse with: a generated shortage tied to an existing pantry item id.
Source: [README.md](../../README.md), [shopping service](../../src/services/pantryService/shopping.js)

### Finalizar Compra
Definition: Command that applies checked generated shortages and checked manual extras to pantry stock, then clears purchased shopping state.
Context: Shopping fulfillment.
Status: confirmed
Do not confuse with: merely checking a shopping item.
Source: [README.md](../../README.md), [shopping tests](../../tests/shopping.test.js)

### Comida No Disponible
Definition: Planned recipe meal that cannot be prepared with current pantry stock when meals are evaluated in chronological order.
Context: Shopping and planning feedback.
Status: confirmed
Do not confuse with: an invalid planned meal; it may be valid but requires shopping first.
Source: [README.md](../../README.md), [planning rules](../../src/domain/planning.js)

### Backup
Definition: Versioned JSON export containing app id, schema version, export timestamp, and all primary user data.
Context: Data portability.
Status: confirmed
Do not confuse with: cloud sync or merge import.
Source: [README.md](../../README.md), [backup tests](../../tests/backups.test.js)

### Importar Y Reemplazar
Definition: Backup import mode that validates the file and always replaces the current primary data stores if valid.
Context: Data portability.
Status: confirmed
Do not confuse with: merging backup data into existing records.
Source: [README.md](../../README.md), [backup validation](../../src/domain/backup/validateBackup.js), stakeholder interview 2026-07-21

### Historial De Comidas Cocinadas
Definition: Possible future record of resolved cooked meals for measuring how closely the user follows the plan.
Context: Future planning analytics.
Status: proposed
Do not confuse with: current past meal resolution; the current MVP removes resolved meals without keeping history.
Source: stakeholder interview 2026-07-21

### Borrar Todo
Definition: Settings action that clears pantry items, recipes, planned meals, and shopping items together.
Context: Settings reset.
Status: confirmed
Do not confuse with: clearing pantry or recipes separately, which obey dependency restrictions.
Source: [README.md](../../README.md), [settings reset tests](../../tests/settingsReset.test.js)

### Datos Locales
Definition: User data stored in the browser, without backend synchronization.
Context: Persistence and privacy boundary.
Status: confirmed
Do not confuse with: cached app shell files handled by the service worker.
Source: [README.md](../../README.md), [repository map](../engineering/repository-map.md)

### PWA Offline
Definition: Installable/offline app shell behavior after a first load over a supported secure origin.
Context: Runtime support.
Status: confirmed
Do not confuse with: background data sync or cross-device availability.
Source: [README.md](../../README.md)
