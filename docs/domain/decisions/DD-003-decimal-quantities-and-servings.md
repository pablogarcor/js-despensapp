# DD-003 - Decimal Quantities And Servings

Status: Accepted
Date: 2026-07-21
Context: Local Pantry Planning

## Context

The implementation accepts fractional pantry quantities, ingredient quantities, manual stock adjustments, and servings. The product rule needed confirmation because units such as `ud` or `rebanadas` can sometimes feel count-based.

## Decision

DespensApp allows decimal quantities and decimal servings for any unit when the user considers the decimal amount useful.

## Consequences

- Validation should require valid positive or non-negative numbers according to the operation, but should not force integer-only values by unit.
- Display and calculations may round for usability, but must preserve decimal use cases.
- Future unit conversion or unit-specific guidance should not remove decimal support without superseding this decision.

## Sources

- [planning tests](../../../tests/planning.test.js)
- [pantry tests](../../../tests/pantryItems.test.js)
- Stakeholder interview, 2026-07-21
