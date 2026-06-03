# BMad Integration for AI-Native Document System

Core rule: BMad expands, audits, and executes; AI-native docs decide, preserve, and control.

## Authority

```text
docs/ = formal knowledge base and long-term constraints
_bmad-output/ = BMad process artifacts, quality evidence, story execution history
```

Long-term truth belongs in:

- `CONTEXT.md`
- `docs/adr/`
- `docs/features/<feature>/PRD.md`
- `docs/features/<feature>/SPEC.md`
- `docs/features/<feature>/issues/`

BMad artifacts can suggest better conclusions, but they become binding only after being promoted into `docs/`.

If BMad output conflicts with `docs/`:

1. Stop implementation.
2. Decide whether the BMad conclusion is more correct.
3. If it is, update `docs/` first.
4. Continue from the updated docs.

## Context adapter

`CONTEXT.md` is canonical context.

If a BMad workflow needs `project-context.md`, use it only as an adapter:

- Point to `CONTEXT.md`, `docs/adr/`, and relevant PRD / SPEC files.
- Provide a short startup summary.
- State that conflicts are resolved in favor of `CONTEXT.md` and `docs/`.

Do not copy the full long-term truth source into `project-context.md`.

## Promotion

| BMad artifact | Promote to | Promote when |
| --- | --- | --- |
| PRD | `docs/features/<feature>/PRD.md` | Scope, value, non-goals, and acceptance criteria are stable |
| Architecture | `docs/adr/` or `SPEC.md` | It contains durable decisions, interfaces, data, or state contracts |
| Epics / Stories | `SPEC.md`, stories, or issues | Stable constraints go to `SPEC.md`; execution items go to the selected queue |
| Readiness report | PRD, SPEC, ADR, or blocker issue | It finds gaps that must be solved before implementation |
| Sprint status / Story files | `_bmad-output/`, then docs if needed | They reveal constraints, verification evidence, or cross-story follow-up |
| Code review | code, issue, or SPEC | It finds behavior, quality, or verification gaps |
| Retrospective | `CONTEXT.md`, ADR, SPEC, or workflow docs | It produces reusable lessons or long-term rules |

Prefer producer skills for promotion:

- `grill-with-docs` for `CONTEXT.md` and ADRs
- `to-prd` for `PRD.md`
- `to-plan` for `PLAN.md`
- `to-spec` for `SPEC.md`
- `to-issues` for issues

## Issue / Story layering

Only one system owns the execution queue for a feature.

### AI-native implementation mode

```text
docs/features/<feature>/issues/*.md
-> tdd / diagnose / implementation agent
-> verification
```

Each issue is an independently implementable vertical slice.

### BMad story cycle mode

```text
Execution orchestration:
_bmad-output/implementation-artifacts/sprint-status.yaml
_bmad-output/implementation-artifacts/<story>.md

Control panel:
docs/features/<feature>/issues/*.md
```

In this mode, local issues record only:

- blocker
- HITL decision
- cross-story risk
- tech debt
- review follow-up
- documentation fix

Do not create one local issue per BMad story. Work that fits inside the current story belongs in the story tasks or story follow-up.
