# AI Native Doc System

AI Native Doc System 是一套面向 AI 辅助开发的 Markdown 文档系统和 skill 工作流。它以 `AGENTS.md` 作为 agent 入口，把领域知识、架构决策、功能需求、规格说明和可执行任务统一维护在仓库内，让 AI 在编码前先读懂项目上下文。

## 仓库内容

- `docs/AI_DOCUMENT_SYSTEM.md`：完整的 AI-native 文档系统规范。
- `skills/grill-with-docs/`：围绕领域语言、边界和长期技术决策进行追问，并更新 `CONTEXT.md` / ADR。
- `skills/setup-ai-document-system/`：在目标仓库中初始化 `AGENTS.md` 和 `docs/agents/*.md` 配置。
- `skills/to-prd/`：把对话上下文整理为 `docs/features/<feature>/PRD.md`。
- `skills/to-plan/`：生成可选的阶段计划，放在 `docs/plans/` 或 `docs/features/<feature>/PLAN.md`。
- `skills/to-spec/`：把 PRD / Plan 转成带验证命令的 `docs/features/<feature>/SPEC.md`。
- `skills/to-issues/`：把 Spec / Plan 拆成可执行的 vertical-slice issues。

## 推荐目标项目结构

```text
/
├── AGENTS.md
├── CONTEXT.md
├── README.md
├── docs/
│   ├── agents/
│   │   ├── document-system.md
│   │   ├── domain.md
│   │   ├── issue-tracker.md
│   │   └── triage-labels.md
│   ├── adr/
│   ├── plans/
│   └── features/
│       └── <feature>/
│           ├── PRD.md
│           ├── PLAN.md
│           ├── SPEC.md
│           └── issues/
└── .agents/
    └── skills/
```

`PLAN.md` 是可选文档。只有当功能、版本或跨功能交付需要明确阶段和顺序时才创建。

## Skill 工作流

```text
grill-with-docs
  -> to-prd
  -> to-plan（可选）
  -> to-spec
  -> to-issues
```

## 使用方式

把需要的 skills 复制到目标仓库的 `.agents/skills/` 目录。最小推荐集合：

```text
skills/setup-ai-document-system
skills/grill-with-docs
skills/to-prd
skills/to-plan
skills/to-spec
skills/to-issues
```

然后在目标仓库中运行 `setup-ai-document-system`，生成该仓库自己的 `AGENTS.md` 和 `docs/agents/*.md` 配置。

## 授权与来源

本项目使用 MIT License。部分 skills 基于 `vinvcn/mattpocock-skills-zh-CN` 修改；该项目基于 Matt Pocock 的 MIT 授权项目 `mattpocock/skills`。来源、改动说明和署名信息见 `THIRD_PARTY_NOTICES.md`。
