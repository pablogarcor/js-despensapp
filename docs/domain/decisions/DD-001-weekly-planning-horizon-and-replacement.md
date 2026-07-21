# DD-001 - Weekly Planning Horizon And Replacement

Status: Accepted
Date: 2026-07-21
Context: Local Pantry Planning

## Context

Weekly planning has two related questions: which dates belong to the editable/generated planning horizon, and what happens to existing planned meals when the user presses `Planificar semana`.

The README described generated planning as seven days from tomorrow. The implementation also deleted planned meals dated today or later before generating that plan. The product rule needed to be explicit because deleting today's plan is user-visible.

## Decision

The first editable and generated meal date is tomorrow.

When the user presses `Planificar semana`, DespensApp deletes planned meals dated today or later, keeps past pending meals, and then generates the next seven days starting tomorrow.

## Consequences

- `Planificar semana` is a full replacement of the current/future plan, not a merge.
- Meals planned for today can be discarded by replanning.
- Past unresolved meals remain available for cooked/not-cooked resolution.
- Manual recipe meals and `No cocinar` entries stay constrained to the next seven-day horizon starting tomorrow.

## Sources

- [README.md](../../../README.md)
- [planned meal service](../../../src/services/pantryService/plannedMeals.js)
- Stakeholder interview, 2026-07-21
