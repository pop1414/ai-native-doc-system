# 第三方声明

本仓库包含来自上游 skills 项目的派生内容，并结合 BMad Method 和个人 AI-native 文档实践进行了整合与改造。

## 上游来源

### mattpocock/skills

- 来源：https://github.com/mattpocock/skills
- 关系：原始上游项目，提供多种 agent skills 的基础设计和实现。
- 授权协议：MIT
- 原始版权声明：Copyright (c) 2026 Matt Pocock

### vinvcn/mattpocock-skills-zh-CN

- 来源：https://github.com/vinvcn/mattpocock-skills-zh-CN
- 关系：`mattpocock/skills` 的简体中文本地化版本；本仓库中多数组件的直接上游来源。
- 授权协议：MIT

### BMad Method

- 来源：BMad Method 及本地安装的 BMad skills / workflows。
- 关系：本仓库参考其 agent、workflow、readiness、story cycle、review 和 retrospective 思路，整理出 AI-native + BMad 的融合规则。
- 说明：本仓库中的 BMad 融合文档是基于方法论和本地工作流实践的适配说明，不声明为 BMad 官方文档。

## 派生 Skill 目录

以下目录包含来自 `vinvcn/mattpocock-skills-zh-CN` 的派生内容，并在本仓库中按 AI-native 文档系统做了适配：

- `skills/caveman/`
- `skills/diagnose/`
- `skills/git-guardrails-claude-code/`
- `skills/grill-me/`
- `skills/grill-with-docs/`
- `skills/handoff/`
- `skills/improve-codebase-architecture/`
- `skills/migrate-to-shoehorn/`
- `skills/prototype/`
- `skills/scaffold-exercises/`
- `skills/setup-ai-document-system/`
- `skills/setup-pre-commit/`
- `skills/tdd/`
- `skills/to-issues/`
- `skills/to-prd/`
- `skills/triage/`
- `skills/write-a-skill/`
- `skills/zoom-out/`

## 本仓库新增或显著改造内容

### 文档系统

- `docs/AI_DOCUMENT_SYSTEM.md`：AI-native 文档系统核心规范。
- `docs/BMAD_INTEGRATION.md`：BMad 与 AI-native 文档系统的真相源、晋升和冲突规则。
- `docs/LEVEL3_BMAD_WORKFLOW.md`：严肃项目中的 BMad + AI-native 节点流程。

### Producer Skills

- `skills/to-plan/`：在 PRD 与 Spec 之间增加可选阶段计划。
- `skills/to-spec/`：把 PRD / Plan 转换为可执行规格说明。
- `skills/to-issues/`：在原有 issue 拆分基础上增加 BMad Control Mode，用于 BMad story cycle 中的 blocker、HITL decision、cross-story risk、tech debt、review follow-up 和 documentation fix。

### Setup And Integration

- `skills/setup-ai-document-system/document-system.md`：目标仓库中的文档链和 skill workflow 配置。
- `skills/setup-ai-document-system/domain.md`：目标仓库中的领域文档读取规则。
- `.claude-plugin/plugin.json`：当前 active skills manifest。

## 主要改动方向

- 将 skills 统一接入 `CONTEXT.md`、`docs/adr/`、`docs/features/<feature>/PRD.md`、`PLAN.md`、`SPEC.md` 和 `issues/` 文档链。
- 将 `docs/` 定义为长期真相源，producer skills 负责生成和维护对应文档产物。
- 将工具入口文件视为 agent adapter，而不是把 `AGENTS.md` 作为框架强制唯一入口。
- 将 `to-prd`、`to-plan`、`to-spec`、`to-issues` 串成 AI-native 文档生产链。
- 将 BMad 的复杂性展开、readiness、story cycle、review 和 retrospective 纳入可选 Level 3 工作流。
- 明确 BMad story cycle 与 local issues 不能同时作为同一 feature 的执行队列。
- 统一 active skills 的 setup 入口为 `setup-ai-document-system`。

## 授权

上游 MIT License 要求保留版权声明和授权文本。本项目已在 `LICENSE` 中包含 MIT License 文本和相关版权声明。

若引用、复制或继续派生本仓库内容，请同时保留本文件、`LICENSE` 以及对 `mattpocock/skills`、`vinvcn/mattpocock-skills-zh-CN` 和 BMad Method 的来源说明。
