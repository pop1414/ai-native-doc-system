---
name: tdd
description: 使用 red-green-refactor loop 做 test-driven development。Use when user wants to build features or fix bugs using TDD, mentions "red-green-refactor", wants integration tests, asks for test-first development, or implements a BMad story with test-first discipline.
---

# Test-Driven Development

## Philosophy

**核心原则**：测试应该通过 public interfaces 验证行为，而不是验证 implementation details。代码可以完全改变；测试不该因此改变。

**好测试**偏 integration-style：它们通过 public APIs 执行真实 code paths。它们描述系统做_什么_，而不是_怎么做_。好测试读起来像 spec，比如 “user can checkout with valid cart” 清楚说明已有能力。这些测试能经受 refactor，因为它们不关心内部结构。

**坏测试**和 implementation 绑定。它们 mock 内部 collaborators、测试 private methods，或通过外部手段验证（例如直接查询 database，而不是使用 interface）。警示信号是：你 refactor 了，行为没变，但测试坏了。如果重命名内部函数导致测试失败，那些测试测的是 implementation，不是 behavior。

示例见 [tests.md](tests.md)，mocking 指南见 [mocking.md](mocking.md)。

## Repo document context

开始前，如果存在，读取 repo 中实际存在的 agent adapter（例如 `AGENTS.md`、`CLAUDE.md`、`.cursor/rules/` 或 `.github/copilot-instructions.md`）、`docs/agents/document-system.md`、`docs/agents/domain.md`、`CONTEXT.md`、相关 `docs/adr/` 和当前 feature 的 `docs/features/<feature>/PRD.md` / `PLAN.md` / `SPEC.md` / `issues/`。测试计划必须使用项目 domain language，并把 Spec 或 Issue 中的 Verification Commands 当作主要反馈环。

如果任务来自 BMad story cycle，还要读取 `docs/BMAD_INTEGRATION.md`、`docs/LEVEL3_BMAD_WORKFLOW.md`、`_bmad-output/implementation-artifacts/sprint-status.yaml` 和当前 BMad story file。以 story acceptance criteria、tasks/subtasks 和 `SPEC.md` 的验证命令作为 TDD 输入。

## Anti-Pattern: Horizontal Slices

**不要先写所有测试，再写所有实现。** 这是 “horizontal slicing”，把 RED 当成“写所有测试”，把 GREEN 当成“写所有代码”。

这会产生**糟糕测试**：

- 批量写出的测试验证的是_想象中_的行为，不是_实际_行为
- 你最终测的是事物的_shape_（data structures、function signatures），而不是 user-facing behavior
- 测试对真实变化不敏感：行为坏了仍通过，行为没坏却失败
- 你跑得比车灯还远，在理解 implementation 之前就承诺了 test structure

**正确方式**：通过 tracer bullets 做 vertical slices。一个 test → 一个 implementation → 重复。每个 test 都响应上一轮学到的东西。因为代码是你刚写的，你知道什么行为重要，以及该如何验证。

```
WRONG (horizontal):
  RED:   test1, test2, test3, test4, test5
  GREEN: impl1, impl2, impl3, impl4, impl5

RIGHT (vertical):
  RED→GREEN: test1→impl1
  RED→GREEN: test2→impl2
  RED→GREEN: test3→impl3
  ...
```

## Workflow

### 1. Planning

写任何代码之前：

- [ ] 把每个 planned behavior 映射到 PRD / SPEC / Issue 中的 acceptance criteria；如果不存在或冲突，先更新 Spec 或向用户指出 gap
- [ ] 如果来自 BMad story，把 planned behavior 映射到 BMad story acceptance criteria 和 `SPEC.md`；如果 story 与 `SPEC.md` 冲突，先停止并要求更新正式文档或 story
- [ ] 与用户确认需要哪些 interface changes
- [ ] 与用户确认要测试哪些 behaviors（排序优先级）
- [ ] 识别 [deep modules](deep-modules.md) 的机会（小 interface，深 implementation）
- [ ] 为 [testability](interface-design.md) 设计 interfaces
- [ ] 列出要测试的 behaviors（不是 implementation steps）
- [ ] 获得用户对计划的批准

问：“public interface 应该长什么样？哪些 behaviors 最值得测试？”

**你无法测试所有东西。** 与用户确认最重要的 behaviors。把测试精力放在 critical paths 和复杂逻辑上，而不是每一个边缘情况。

不要通过测试发明新产品范围。测试暴露出 PRD / Spec 缺口时，把缺口写回 `docs/features/<feature>/SPEC.md` 或标为 Open Question；不要把未确认范围藏在 test name 里。

### 2. Tracer Bullet

写一个只确认系统一件事的测试：

```
RED:   Write test for first behavior → test fails
GREEN: Write minimal code to pass → test passes
```

这是你的 tracer bullet，证明路径可以 end-to-end 工作。

### 3. Incremental Loop

对每个剩余 behavior：

```
RED:   Write next test → fails
GREEN: Minimal code to pass → passes
```

规则：

- 一次只写一个 test
- 只写足够让当前 test 通过的代码
- 不预判未来 tests
- 让测试专注于 observable behavior

### 4. Refactor

所有 tests 通过后，寻找 [refactor candidates](refactoring.md)：

- [ ] 提取重复
- [ ] Deepen modules（把复杂性移到简单 interfaces 后面）
- [ ] 在自然处应用 SOLID principles
- [ ] 思考新代码暴露了 existing code 的哪些问题
- [ ] 每个 refactor step 后都运行 tests

**RED 状态永远不要 refactor。** 先到 GREEN。

### 5. Sync docs

如果 TDD loop 产生了新的 canonical verification command、重要 edge case 或行为契约，更新当前 Issue 的 Verification section；如果该行为应长期约束实现，更新 `docs/features/<feature>/SPEC.md`。Refactor-only decisions 不进入 PRD；只有 hard-to-reverse technical trade-off 才建议 ADR。

如果任务来自 BMad story cycle，同时把实现摘要、测试结果和未完成 follow-up 写回当前 BMad story 的 dev record / follow-up 区域。只有跨 story、需要人类裁决、改变长期契约或脱离当前 story 的事项，才创建 local control issue。

## Checklist Per Cycle

```
[ ] Test describes behavior, not implementation
[ ] Test uses public interface only
[ ] Test would survive internal refactor
[ ] Code is minimal for this test
[ ] No speculative features added
```
