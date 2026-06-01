---
name: zoom-out
description: 让 agent zoom out，并给出更广的 context 或更高层 perspective。Use when you're unfamiliar with a section of code or need to understand how it fits into the bigger picture.
disable-model-invocation: true
---

我不熟悉这块代码。上升一层 abstraction。先读取 `AGENTS.md`、`docs/agents/*`、`CONTEXT.md`、相关 `docs/adr/` 和当前 feature docs（如果存在），再给我一张所有相关 modules、callers、domain terms、docs 和已记录 decisions 的地图。
