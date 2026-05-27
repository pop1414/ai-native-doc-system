---
name: to-issues
description: 使用 tracer-bullet vertical slices，把 `docs/features/<feature>/SPEC.md`、Plan 或 PRD 拆成 `docs/features/<feature>/issues/` 下可独立领取的 issues。Use when user wants to convert a spec or plan into issues, create implementation tickets, or break down work into agent-ready tasks.
---

# To Issues

使用 vertical slices（tracer bullets）把计划拆成可独立领取的 issue tracker issues。

Document workflow、issue tracker 和 triage label vocabulary 应该已经提供给你；如果没有，运行 `/setup-matt-pocock-skills`。

## Process

### 1. Gather context

基于 conversation context 中已有内容工作。如果用户传入 issue reference（issue number、URL 或 path）作为参数，从 issue tracker 获取它，并读取完整 body 和 comments。

优先读取：

1. `AGENTS.md`
2. `docs/agents/document-system.md`
3. `docs/features/<feature>/SPEC.md`
4. `docs/features/<feature>/PLAN.md`（如果存在）
5. `docs/features/<feature>/PRD.md`

如果没有 `SPEC.md`，但任务需要实现行为、API、状态或数据契约，先运行 `/to-spec`，或只创建一个 HITL issue 要求人类补 Spec。

### 2. Explore the codebase (optional)

如果还没探索 codebase，就先探索，以理解代码当前状态。Issue titles 和 descriptions 应使用项目 domain glossary vocabulary，并遵守相关 ADRs。

### 3. Draft vertical slices

把计划拆成 **tracer bullet** issues。每个 issue 都是一个薄 vertical slice，end-to-end 穿过所有 integration layers，而不是某一层的 horizontal slice。

Slices 可以是 `HITL` 或 `AFK`。HITL slices 需要人类交互，例如 architecture decision 或 design review。AFK slices 可以无人交互地实现并合并。尽可能优先 AFK。

<vertical-slice-rules>
- 每个 slice 都交付一条窄但 COMPLETE 的路径，穿过每一层（schema, API, UI, tests）
- 完成后的 slice 自身可 demo 或验证
- 偏好多而薄的 slices，而不是少而厚的 slices
</vertical-slice-rules>

### 4. Quiz the user

把 proposed breakdown 作为编号列表展示。每个 slice 显示：

- **Title**：短描述名
- **Type**：HITL / AFK
- **Blocked by**：哪些其他 slices 必须先完成（如果有）
- **User stories covered**：覆盖哪些 user stories（如果 source material 中有）

询问用户：

- Granularity 是否合适？（too coarse / too fine）
- Dependency relationships 是否正确？
- 是否需要 merge 或继续 split 某些 slices？
- HITL 和 AFK 标记是否正确？

迭代直到用户批准 breakdown。

### 5. Publish the issues to the issue tracker

对每个批准的 slice，把新 issue 发布到 issue tracker。对于本地 Markdown，写入 `docs/features/<feature>/issues/<NN>-<slug>.md`。使用下面的 issue body template，并根据 slice 类型应用正确的 triage label。

只有同时满足以下条件的 issue 才能标记为 `ready-for-agent`：

- Type 是 `AFK`
- Acceptance criteria 完整
- Automated Checks 中有可直接执行的具体命令
- 没有待确认的产品、技术或设计问题

如果 Type 是 `HITL`，或还缺少验证命令 / 决策信息，状态应使用 `ready-for-human`、`needs-info` 或 `needs-triage`，不要标记为 `ready-for-agent`。

按 dependency order 发布 issues（blockers first），这样可以在 "Blocked by" 字段引用真实 issue identifiers。

<issue-template>
# Issue <NN>: <Title>

> Parent Spec: docs/features/<feature>/SPEC.md
> Type: AFK | HITL
> Status: ready-for-agent | ready-for-human | needs-info | needs-triage

## Background

为什么需要这个 issue，关联哪个 Spec/PRD 场景。

## Goal

这个 vertical slice 的具体目标。描述 end-to-end behavior，不要按 layer-by-layer implementation 描述。

## Scope

实现范围和明确边界。避免具体 file paths 或 code snippets；它们很快会过时。例外：如果 prototype 产出的 snippet 比 prose 更精确地编码了某个决策，可以内联并说明来源。

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Verification

### Automated Checks

```bash
<具体的验证命令；ready-for-agent issue 不允许保留占位符>
```

预期输出 / 行为：<description>

### Manual Checks

- [ ] <manual check if needed>

## Blocked By

- 对 blocking issue 的引用（如果有）

如果没有 blocker，写 "None - can start immediately"。

## Blocks

- 对被当前 issue 阻塞的 issue 的引用（如果有）

## Comments

</issue-template>

不要 close 或 modify 任何 parent issue。
