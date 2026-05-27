# 第三方声明

本仓库的部分内容基于 `vinvcn/mattpocock-skills-zh-CN` 修改；该项目是 `mattpocock/skills` 的简体中文本地化版本。

## 上游来源

### vinvcn/mattpocock-skills-zh-CN

- 来源：https://github.com/vinvcn/mattpocock-skills-zh-CN
- 关系：本项目中部分中文 skill 内容的直接上游来源
- 授权协议：MIT

### mattpocock/skills

- 来源：https://github.com/mattpocock/skills
- 关系：`vinvcn/mattpocock-skills-zh-CN` 的原始上游项目
- 授权协议：MIT
- 原始版权声明：Copyright (c) 2026 Matt Pocock

## 本仓库中包含上游派生内容的目录

- `skills/grill-with-docs/`
- `skills/setup-ai-document-system/`
- `skills/to-prd/`
- `skills/to-issues/`

## 主要改动

- 将工作流改造成以 `AGENTS.md` 为入口的 AI-native 文档系统。
- 将原先的临时 issue 路径调整为 `docs/features/<feature>/` 文档结构。
- 新增 `docs/agents/document-system.md`，作为目标仓库中由 setup skill 生成的工作流配置。
- 在 PRD 与 Spec 之间新增可选的 `to-plan` 阶段。
- 新增 `to-spec`，用于把 PRD / Plan 转换为可执行的规格说明。
- 将 setup skill 重命名为 `setup-ai-document-system`，以避免与上游项目名称混淆。

## 本项目新增内容

- `docs/AI_DOCUMENT_SYSTEM.md`
- `skills/to-plan/`
- `skills/to-spec/`
- `skills/setup-ai-document-system/document-system.md`

上游 MIT License 要求保留版权声明和授权文本。本项目已在 `LICENSE` 中包含 MIT License 文本和相关版权声明。
