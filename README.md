# AI Native Doc System

AI Native Doc System 是一套面向 AI 辅助开发的 Markdown 文档系统和 skill 工作流。它通过项目已有的工具入口文件（如 `AGENTS.md`、`CLAUDE.md` 或其他 agent adapter）把领域知识、架构决策、功能需求、规格说明和可执行任务统一维护在仓库内，让 AI 在编码前先读懂项目上下文。

## 仓库内容

- `docs/AI_DOCUMENT_SYSTEM.md`：AI-native 文档系统核心规范。
- `docs/BMAD_INTEGRATION.md`：BMad 与 AI-native 文档系统的真相源、晋升和冲突规则。
- `docs/LEVEL3_BMAD_WORKFLOW.md`：严肃项目中的 BMad + AI-native 节点流程。
- `.claude-plugin/plugin.json`：当前 active skills manifest。
- `skills/`：以本仓库 AI-native 文档系统为准整合后的 skill 集合。

## Active Skills

### AI-native 文档链

- `setup-ai-document-system`：在目标仓库中初始化 `AGENTS.md` 和 `docs/agents/*.md` 配置。
- `grill-with-docs`：围绕领域语言、边界和长期技术决策进行追问，并更新 `CONTEXT.md` / ADR。
- `to-prd`：把对话上下文整理为 `docs/features/<feature>/PRD.md`。
- `to-plan`：生成可选阶段计划，放在 `docs/plans/` 或 `docs/features/<feature>/PLAN.md`。
- `to-spec`：把 PRD / Plan 转成带验证命令的 `docs/features/<feature>/SPEC.md`。
- `to-issues`：把 Spec / Plan 拆成可执行的 vertical-slice issues。

### 工程工作流

- `diagnose`：纪律化 bug / performance regression diagnosis loop。
- `tdd`：使用 red-green-refactor loop 做 test-driven development。
- `triage`：基于 issue tracker 和 triage labels 管理 incoming issues。
- `zoom-out`：在不熟悉代码区域时生成模块、调用方、文档和决策地图。
- `improve-codebase-architecture`：寻找 deepening opportunities，改善 testability 和 AI-navigability。
- `prototype`：构建 throwaway prototype 来验证状态模型、业务逻辑或 UI 方向。

### 生产力与杂项

- `caveman`：超压缩沟通模式。
- `grill-me`：围绕计划或设计持续追问，直到达成共同理解。
- `handoff`：把当前 conversation 压缩成可交接文档。
- `write-a-skill`：创建结构正确、支持 progressive disclosure 的新 agent skills。
- `git-guardrails-claude-code`：设置 Claude Code hooks，阻止危险 git commands。
- `migrate-to-shoehorn`：将 test files 从 `as` type assertions 迁移到 `@total-typescript/shoehorn`。
- `scaffold-exercises`：创建 exercises 目录结构。
- `setup-pre-commit`：设置 Husky、lint-staged、typecheck 和测试 hook。

## 推荐目标项目结构

```text
/
├── AGENTS.md / CLAUDE.md / other agent adapter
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

把需要的 skills 复制到目标仓库的 `.agents/skills/` 目录，或使用支持 `.claude-plugin/plugin.json` 的 installer 安装本仓库 active skills。最小推荐集合：

```text
skills/setup-ai-document-system
skills/grill-with-docs
skills/to-prd
skills/to-plan
skills/to-spec
skills/to-issues
```

然后在目标仓库中运行 `setup-ai-document-system`，生成该仓库自己的 `AGENTS.md` 和 `docs/agents/*.md` 配置。

### 首次使用顺序

1. 安装或复制需要的 skills 到目标仓库。
2. 运行 `setup-ai-document-system`，建立 `AGENTS.md` 和 `docs/agents/*.md`。
3. 使用 `grill-with-docs` 收敛领域语言、边界和长期决策。
4. 按需要运行 `to-prd -> to-plan（可选）-> to-spec -> to-issues`。
5. 执行阶段根据任务选择 `diagnose`、`tdd`、`triage`、`prototype`、`zoom-out` 或 `improve-codebase-architecture`。

## 验证

修改 skill、manifest 或 README 后，运行：

```bash
node scripts/validate-skills.mjs
```

后续可在 `fixtures/minimal-target/` 增加一个最小目标仓库样例，用来验证这些 skills 假设的文档结构：`AGENTS.md`、`docs/agents/*.md`、`CONTEXT.md`、`docs/features/<feature>/PRD.md`、`SPEC.md` 和 `issues/`。这个 fixture 应作为 smoke test 输入，而不是新的工作流规范；真正的规范仍以 `docs/AI_DOCUMENT_SYSTEM.md` 为准。

## 授权与来源

本项目使用 MIT License。部分 skills 基于 `vinvcn/mattpocock-skills-zh-CN` 修改；该项目基于 Matt Pocock 的 MIT 授权项目 `mattpocock/skills`。来源、改动说明和署名信息见 `THIRD_PARTY_NOTICES.md`。
