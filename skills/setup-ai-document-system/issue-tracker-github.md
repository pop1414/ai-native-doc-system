# Issue tracker: GitHub

这个 repo 的 issues 和 PRDs 存放在 GitHub issues 中。所有操作都使用 `gh` CLI。

## Conventions

- **Create an issue**: `gh issue create --title "..." --body "..."`。多行 body 使用 heredoc。
- **Read an issue**: `gh issue view <number> --comments`，用 `jq` 过滤 comments，并同时获取 labels。
- **List issues**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'`，按需加上 `--label` 和 `--state` filters。
- **Comment on an issue**: `gh issue comment <number> --body "..."`
- **Apply / remove labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **Close**: `gh issue close <number> --comment "..."`

从 `git remote -v` 推断 repo；在 clone 内运行时，`gh` 会自动处理。

## When a skill says "publish to the issue tracker"

创建一个 GitHub issue。

如果当前 feature 启用了 BMad story cycle，不要为每个 BMad story 创建重复 issue。此时 `_bmad-output/implementation-artifacts/sprint-status.yaml` 和 story files 是执行队列；GitHub issues 只记录控制面板项：

- blocker（阻塞项）
- HITL decision（人工裁决项）
- cross-story risk（跨 Story 风险）
- tech debt（技术债）
- review follow-up（评审跟进项）
- documentation fix（文档修正项）

## When a skill says "fetch the relevant ticket"

运行 `gh issue view <number> --comments`。
