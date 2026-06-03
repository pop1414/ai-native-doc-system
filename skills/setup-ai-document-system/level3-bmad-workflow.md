# Level 3: BMad + AI-Native Document Workflow

Level 3 adds BMad complexity expansion, readiness checks, story cycle, review, and retro around the AI-native document chain.

```text
BMad expansion
-> preliminary promotion into docs/
-> readiness check
-> final docs lock
-> choose AI-native issues or BMad story cycle
-> review / retro writes durable conclusions back to docs/
```

## Modes

### BMad planning, AI-native execution

Use BMad for PRD, architecture, epics, readiness, review, or retro. Keep `docs/features/<feature>/issues/*.md` as the execution queue.

### Full BMad story cycle

Use BMad sprint planning and story files as the execution queue:

```text
bmad-sprint-planning
-> bmad-create-story
-> bmad-dev-story
-> bmad-code-review
-> next story or retrospective
```

In this mode, issues are only a control panel.

## Node overview

| Node | Goal | Preferred skill | Completion standard |
| --- | --- | --- | --- |
| 0. Entry decision | Decide whether Level 3 is needed | `bmad-help` or human judgment | Trigger, feature slug, and mode are clear |
| 1. Exploration | Fill unknown product, domain, market, or technical context | research / brief BMad skills | Clear enough to write PRD |
| 2. BMad PRD | Expand product scope | `bmad-prd` | Scope, non-goals, stories, and acceptance criteria are clear |
| 3. BMad architecture | Expand technical route and tradeoffs | `bmad-create-architecture` | Architecture, constraints, risks, and durable decisions are clear |
| 4. Epics / Stories | Split work and expose dependencies | `bmad-create-epics-and-stories` | Stories cover PRD and architecture constraints |
| 5. Preliminary promotion | Move stable conclusions into docs drafts | `to-prd`, `to-spec`, `to-issues`, `grill-with-docs` | PRD / SPEC / ADR / issue drafts exist where needed |
| 6. Readiness | Find implementation blockers | `bmad-check-implementation-readiness` | No blocker remains, or blockers are recorded and routed |
| 7. Final lock | Make `docs/` the implementation basis | AI-native producer skills or manual edit | Docs and BMad output agree; SPEC has verification commands |
| 8A. AI-native execution | Implement via issue files | `tdd`, `diagnose` | Issue acceptance and verification pass |
| 8B. BMad sprint | Start story cycle | `bmad-sprint-planning` | `sprint-status.yaml` exists and next story is clear |
| 9. Story cycle | Implement and review stories | `bmad-create-story`, `bmad-dev-story`, `bmad-code-review` | Story acceptance passes; review issues are closed or recorded |
| 10. Retro writeback | Preserve reusable learning | `bmad-retrospective`, `grill-with-docs` | Durable lessons are written to CONTEXT, ADR, SPEC, or workflow docs |

## Minimum discipline

- BMad output is not the formal truth source; `docs/` is.
- Run readiness after preliminary promotion and before final docs lock.
- Before implementation, require `SPEC.md` with executable verification commands.
- Keep only one execution queue: AI-native issues or BMad stories.
- In BMad story cycle mode, do not duplicate every story as an issue.
- Each node ends with completion evidence, the next skill, and any blockers.
