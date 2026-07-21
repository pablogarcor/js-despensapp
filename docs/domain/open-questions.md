# Open Questions

Status: Current as of 2026-07-21

## Open For Future Discovery

- [ ] Q-007 - If cooked meal history becomes useful later, what plan-adherence questions should it answer?
  - Why it matters: The current MVP deliberately removes resolved meals without keeping history. A future history feature should be driven by concrete progress or adherence needs rather than by storing events by default.
  - Blocking: no
  - Evidence/conflict: Stakeholder confirmed on 2026-07-21 that cooked meal history is out of scope for now, but may be useful later to track how faithfully the user follows the plan.
  - Owner: Product

## Resolved On 2026-07-21

- [x] Q-001 - When the user presses `Planificar semana`, should planned meals for today be deleted, or should only tomorrow onward be replaced?
  - Resolution: Delete today and future planned meals, then generate the new plan from tomorrow.
  - Source: Stakeholder interview, 2026-07-21.

- [x] Q-002 - Are duplicate pantry item names and duplicate recipe names formal product rules, or only current implementation safeguards?
  - Resolution: They are product rules. Within each catalog, entries with the same normalized name are the same thing and must not both exist.
  - Source: Stakeholder interview, 2026-07-21.

- [x] Q-003 - Should manual planning and `No cocinar` remain limited to the next seven days, or should users be able to edit today, past unresolved slots, or farther future slots?
  - Resolution: The first editable/generated meal date is tomorrow; the current seven-day horizon remains the product rule.
  - Source: Stakeholder interview, 2026-07-21.

- [x] Q-004 - Should fractional quantities and fractional servings be allowed for every unit, including units such as `ud` and `rebanadas`?
  - Resolution: Yes. Decimal quantities and servings are allowed when the user considers them useful.
  - Source: Stakeholder interview, 2026-07-21.

- [x] Q-005 - When a generated shopping shortage is marked and the plan or pantry changes before `Finalizar compra`, should the applied quantity be recalculated at finalization time?
  - Resolution: Apply the current recalculated shortage at finalization time. Marking a generated item only records intent; pantry stock changes only when the user finalizes shopping.
  - Source: Stakeholder interview, 2026-07-21.

- [x] Q-006 - Is replace-only backup import a permanent product rule or just the MVP behavior?
  - Resolution: Backup import always replaces all current data; replacement is part of the backup meaning.
  - Source: Stakeholder interview, 2026-07-21.
