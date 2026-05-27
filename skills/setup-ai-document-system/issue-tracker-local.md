# Issue tracker: Local Markdown

这个 repo 的 PRD、Spec 和 issues 作为 markdown 文件维护在 `docs/features/<feature>/` 中。

## Conventions

- 每个 feature 一个目录：`docs/features/<feature-slug>/`
- PRD 是 `docs/features/<feature-slug>/PRD.md`
- Spec 是 `docs/features/<feature-slug>/SPEC.md`
- 单功能阶段计划是 `docs/features/<feature-slug>/PLAN.md`
- Implementation issues 是 `docs/features/<feature-slug>/issues/<NN>-<slug>.md`，从 `01` 开始编号
- 跨 feature / release 计划放在 `docs/plans/`
- Triage state 记录为每个 issue file 顶部附近的 `Status:` 行（role 字符串见 `triage-labels.md`）
- Comments 和 conversation history 追加到 issue 文件底部的 `## Comments` heading 下

## When a skill says "publish to the issue tracker"

在 `docs/features/<feature-slug>/issues/` 下创建新 issue 文件（必要时创建目录）。

## When a skill says "create a PRD, Plan, or Spec"

- PRD 写入 `docs/features/<feature-slug>/PRD.md`
- 单功能 Plan 写入 `docs/features/<feature-slug>/PLAN.md`
- 跨功能或版本级 Plan 写入 `docs/plans/<plan-slug>.md`
- Spec 写入 `docs/features/<feature-slug>/SPEC.md`

## When a skill says "fetch the relevant ticket"

读取引用路径处的文件。用户通常会直接传入 `docs/features/<feature-slug>/...` 下的路径，或提供 feature slug 和 issue number。
