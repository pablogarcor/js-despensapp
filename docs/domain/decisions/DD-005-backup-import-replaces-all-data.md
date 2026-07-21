# DD-005 - Backup Import Replaces All Data

Status: Accepted
Date: 2026-07-21
Context: Local Pantry Planning

## Context

The README documented import as `Importar y reemplazar` for the MVP. The product rule needed confirmation because merge import would require different identity, conflict, and slot-resolution rules.

## Decision

A valid backup import always replaces all current primary user data. Replacement is part of the meaning of a backup in DespensApp.

## Consequences

- Backup import is not a merge operation.
- Import validation must complete before replacing current data.
- Future merge behavior, if ever needed, should be modeled as a separate capability rather than changing backup semantics silently.
- Users should understand that restoring a backup overwrites current pantry, recipes, planned meals, and shopping state.

## Sources

- [README.md](../../../README.md)
- [backup validation](../../../src/domain/backup/validateBackup.js)
- [backup tests](../../../tests/backups.test.js)
- Stakeholder interview, 2026-07-21
