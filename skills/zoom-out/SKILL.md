---
name: zoom-out
description: 让 agent zoom out，并给出更广的 context 或更高层 perspective。Use when you're unfamiliar with a section of code or need to understand how it fits into the bigger picture.
disable-model-invocation: true
---

我不熟悉这块代码。上升一层 abstraction。先读取 `AGENTS.md`、`docs/agents/*`、`CONTEXT.md`、相关 `docs/adr/` 和当前 feature docs（如果存在），再给我一张地图，包含：

- 相关 modules 和 callers
- 使用到的 domain terms，以及它们来自哪个 context/doc
- 相关 PRD / PLAN / SPEC / issues
- 约束当前代码形状的 ADRs 或缺失决策
- 仍然未知但会影响下一步的问题
- 推荐下一步使用哪个 skill（例如 `/diagnose`、`/tdd`、`/to-spec`、`/improve-codebase-architecture`）
