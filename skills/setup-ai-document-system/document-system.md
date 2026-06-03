# Skill Workflow: AI-Native Document System

This repo uses `docs/AI_DOCUMENT_SYSTEM.md` as the source of truth for its document structure. Engineering skills should cooperate through one document chain instead of inventing separate formats.

## Standard chain

```text
AGENTS.md
  -> CONTEXT.md + docs/adr/
  -> docs/features/<feature>/PRD.md
  -> docs/plans/<plan>.md or docs/features/<feature>/PLAN.md (optional)
  -> docs/features/<feature>/SPEC.md
  -> docs/features/<feature>/issues/<NN>-slug.md
```

## Skill responsibilities

| Skill | Output | Use when |
| ----- | ------ | -------- |
| `setup-ai-document-system` | `AGENTS.md` `## Agent skills` block and `docs/agents/*.md` | Configuring skill behavior for this repo |
| `grill-with-docs` | `CONTEXT.md`, `docs/adr/` | Stress-testing terminology, boundaries, and durable decisions |
| `to-prd` | `docs/features/<feature>/PRD.md` | Turning conversation context into product requirements |
| `to-plan` | `docs/plans/<plan>.md` or `docs/features/<feature>/PLAN.md` | Turning PRD/Spec/release goals into phased execution plans |
| `to-spec` | `docs/features/<feature>/SPEC.md` | Turning PRD/Plan into functional and technical contracts |
| `to-issues` | `docs/features/<feature>/issues/` | Turning Spec/Plan into executable vertical slices |

## Coordination rules

- `to-prd` records product intent and scope, not API contracts or implementation details.
- `to-plan` is optional; create a Plan only for cross-phase, cross-feature, release-level, or large single-feature sequencing.
- `to-plan` does not define API contracts, state machines, data models, or issue-level task lists; those belong in `to-spec` and `to-issues`.
- `to-spec` records behavior, API, state, data shape, error handling, and executable verification commands.
- `to-issues` should prefer `SPEC.md` as source material. If no Spec exists, create a Spec first or create only a HITL issue to write the Spec.
- `grill-with-docs` updates `CONTEXT.md` and ADRs only when terminology or durable decisions actually crystallize.
- New markdown docs must use the paths and responsibility boundaries in `docs/AI_DOCUMENT_SYSTEM.md`; concrete output shape is owned by the corresponding producer skill.

