# DD-004 - Generated Shopping Recalculates At Finalization

Status: Accepted
Date: 2026-07-21
Context: Local Pantry Planning

## Context

Generated shopping entries store checked state, while their quantities are calculated from the current plan and pantry. If the plan or pantry changes after the user marks a generated shortage, the product needs a clear rule for which quantity is applied.

## Decision

Marking a generated shopping item records only that the user intends to buy that shortage. Pantry stock changes only when the user presses `Finalizar compra`.

At finalization time, DespensApp applies the current recalculated shortage from the active plan and pantry, not a stale quantity from when the item was marked.

## Consequences

- Generated shopping quantities stay derived and are not copied into persistent shopping state.
- Replanning or stock adjustments before `Finalizar compra` can change what quantity is applied.
- New shortages from the recalculated plan are the shortages the user should mark before finalizing.
- Manual shopping extras remain explicit quantities entered by the user.

## Sources

- [README.md](../../../README.md)
- [shopping service](../../../src/services/pantryService/shopping.js)
- [shopping state](../../../src/services/pantryService/shoppingState.js)
- Stakeholder interview, 2026-07-21
