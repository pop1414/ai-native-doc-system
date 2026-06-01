# AI-Native 文档系统

> 一份面向 AI 辅助开发时代的通用文档体系规范。适用于任何使用 AI 编码的项目，无论项目规模、技术栈或团队大小。
>
> **目标读者：人类开发者 + AI 编码助手。** 本文档本身就是这套体系的实例——它定义了 AI 和人类如何通过结构化文档建立共同语言。

---

## 1. 核心理念

### 1.1 文档的第一读者是 AI

传统软件工程中，文档写给「未来的自己」或「新加入的同事」。在 AI 辅助开发时代，文档有一个更频繁、更即时的读者：**AI 编码助手**。

AI 没有记忆。每次新会话、新 session，AI 对项目一无所知。文档是跨越这个记忆鸿沟的桥梁——它让 AI 在开始编码前，先理解项目的领域语言、技术决策、功能规格和当前任务上下文。

**认知转变：写文档时，问自己「AI 能不能从这个文档中准确理解我的意图？」而不是「这个文档够不够完整？」**

### 1.2 开发流程的核心控制点从代码前移到 Spec

在手工编码时代，人的控制力体现在代码上——你写每一行，你掌控一切。

在 AI 编码时代，代码由 AI 生成，人的控制力必须前移。**核心控制点是 Spec（规格说明）**——定义「什么是对的」，而不是亲手实现「对的」。AI 负责实现，人负责定义正确性。

```text
手工编码时代：人 → 代码 → 测试 → 交付
AI 编码时代： 人 → Spec → AI 生成代码 → 测试验证 Spec → 交付
                                        ↑
                              人审核 Spec，不审核每行代码
```

### 1.3 Agent Instructions 是体系的入口和调度器

文档写得再好，AI 看不到就没有意义。现代 AI 编码工具**不会自动读取任意目录下的文档**。它们通常只加载约定好的入口指令文件。

本文统一以 `AGENTS.md` 作为 Agent Instructions 的示例入口。不同工具如果使用其他入口文件，也应把它们视为对 `AGENTS.md` 的适配层，而不是在项目中维护多套并列规则。

**Agent Instructions 层是整套文档体系的入口和调度器。** 它的职责不是描述业务或技术细节，而是**告诉 AI 如何找到和读取其他文档**——就像一个目录服务器，把 AI 引导到正确的内容层。

### 1.4 可执行验证是文档约束力的来源

文档描述意图，但意图没有强制力。真正约束 AI 行为的是**文档 + 可执行验证命令**的组合：

```text
❌ 弱约束：Spec 里写「需要测试用户注册功能」
✅ 强约束：Spec 里写「验证命令: mvn test -Dtest=UserRegistrationTest」
```

AI 编码完成后，可以**实际运行验证命令**来检查自己的工作，而不是自己出题自己批卷。每个 Spec 和 Issue 都应包含 AI 可直接执行的验证命令。

### 1.5 分层决策，而非线性流水线

本文档体系中的各个文档类型**不是严格的瀑布式阶段**，而是**不同抽象层级的决策载体**。

```text
Agent Instructions ──→  告诉 AI：你是谁、读什么、按什么顺序、用什么命令验证
    │
    ├── Context / Glossary  ──→  统一语言（贯穿全程）
    ├── PRD                 ──→  决定做什么、为什么做
    ├── ADR                 ──→  记录关键技术决策及其理由（事件驱动，任何阶段均可产生）
    ├── Plan                ──→  决定按什么节奏推进
    ├── Spec                ──→  决定具体逻辑如何落地（含可执行验证命令）
    │     └── Verification  ──→  可执行验证：测试命令、lint、typecheck
    ├── Issue               ──→  决定每个最小可交付任务如何执行（含验收命令）
    │     └── Verification  ──→  可执行验收：测试命令、手工 QA 步骤
    └── README              ──→  说明他人如何理解、运行和使用项目

路径级 Instructions ──→  按需加载：大项目中约束特定模块的行为
```

各层之间是**引用和细化**关系，不是「完成一个才能开始下一个」。一个新功能的 Spec 可能反过来促使你更新 Context；一个 Bug 的排查可能催生一个新的 ADR。

### 1.6 文档服务开发，不为完整而完整

- 每份文档只回答一个层级的问题。
- 不需要的文档层可以跳过。
- 文档的价值在于被 AI 和人类**实际使用**，不在于归档完备性。
- 如果一份文档三个月没人读也没被 AI 引用，它要么腐化了，要么从一开始就不该写。

---

## 2. 文档类型总览

| 文档类型                | 核心关注点                                                             | 驱动力                   | AI 角色        | 推荐位置                          |
| ----------------------- | ---------------------------------------------------------------------- | ------------------------ | -------------- | --------------------------------- |
| **Agent Instructions**  | 启动规则、文档入口、工具约定、验证命令、代码风格、任务流程             | 项目启动时创建，持续维护 | 调度器 / 入口  | `AGENTS.md`                       |
| **路径级 Instructions** | 模块局部规则、子目录约束、按需加载的上下文                             | 模块边界形成时           | 局部调度器     | 子目录下的 `AGENTS.md`            |
| Context                 | 领域语言、核心实体、项目边界                                           | 项目启动时创建，持续更新 | 领域分析助手   | `CONTEXT.md`（仓库根目录）        |
| PRD                     | 业务目标、用户问题、功能范围                                           | 新功能启动时             | 产品经理助手   | `docs/features/<feature>/PRD.md`  |
| ADR                     | 技术选型、决策理由、取舍后果                                           | 事件驱动，发生时即记录   | 架构师助手     | `docs/adr/`                       |
| Plan                    | 阶段目标、里程碑、交付物、风险                                         | 需要规划节奏时           | 项目经理助手   | `docs/plans/` 或功能内 `PLAN.md`  |
| Spec                    | 功能逻辑、状态流、API contract、数据结构、异常处理、**可执行验证命令** | 功能开发前               | 资深开发助手   | `docs/features/<feature>/SPEC.md` |
| Issue                   | 最小可交付任务、验收标准、阻塞关系、**可执行验收命令**                 | 准备执行时               | 结对编程伙伴   | `docs/features/<feature>/issues/` |
| README                  | 项目展示、运行方式、使用说明                                           | 功能稳定后               | 技术文档撰写员 | `README.md`（仓库根目录及子目录） |

---

## 3. 各文档职责

### 3.0 Agent Instructions（入口调度层）

**Agent Instructions 是整个文档体系的第一层，也是 AI 最先读到的内容。** 它不描述业务或技术细节，而是**告诉 AI 如何成为一个合格的该项目开发者**。

**回答的问题：**

- 这个项目的 `AGENTS.md` 入口在哪里？
- AI 启动时应该按什么顺序读取哪些文档？
- AI 可以使用哪些工具？禁止使用哪些工具？
- 代码风格和命名约定是什么？
- 构建、测试、lint 的命令是什么？
- AI 完成任务后应该运行什么命令来验证？

**推荐结构：**

~~~markdown
# Agent Instructions for <项目名称>

## Tool Configuration

- **Instruction File**: `AGENTS.md`

## Document Loading Order

启动或开始新任务时，按以下顺序加载文档：

1. `CONTEXT.md` — 领域语言和项目边界
2. `docs/adr/` — 关键技术决策
3. `docs/features/<feature>/PRD.md` — 对应功能的产品需求
4. `docs/features/<feature>/SPEC.md` — 对应功能的功能和技术规格
5. `docs/features/<feature>/issues/<NN>-xxx.md` — 当前执行任务

## Tool Permissions

- **Allowed**: <允许使用的工具列表>
- **Restricted**: <限制使用的工具，需人工确认>

## Code Conventions

- 语言 / 框架 / 代码风格
- 命名约定
- 注释语言（如：中文）

## Verification Commands

完成编码后，运行以下命令进行自检：

| 命令              | 用途         |
| ----------------- | ------------ |
| `<build command>` | 构建项目     |
| `<test command>`  | 运行测试     |
| `<lint command>`  | 代码风格检查 |

## Task Workflow

1. 读取本文件
2. 按 Document Loading Order 加载相关文档
3. 理解任务上下文后开始编码
4. 完成后运行 Verification Commands
5. 对照 Issue 的 Acceptance Criteria 自检
~~~

> **注意：** 上面的 fenced code block 使用 `~~~` 而非 ` ``` `，因为模板本身可能包含 Markdown 代码块。复制此模板时请保持 `~~~` 标记。

**关键规则：**

- **Agent Instructions 是被工具自动加载的，不需要人类每次手动提供。** 因此，它应该放在工具约定的位置。
- **保持简洁。** Agent Instructions 是 AI 的「速通指南」，不是全部知识。详细信息通过 Document Loading Order 引导 AI 去读其他文档。
- **明确工具权限边界。** 如果某些操作危险（如 `git push --force`、删除数据库），在 Agent Instructions 中明确禁止或要求人工确认。

**推荐文件位置：**

| 层级     | 位置                      | 用途                 |
| -------- | ------------------------- | -------------------- |
| 全局入口 | `AGENTS.md`（仓库根目录） | 项目级规则和文档入口 |
| 局部入口 | 子目录 `AGENTS.md`        | 模块级补充规则       |

**建议：** 把 `AGENTS.md` 作为唯一真相源。若实际工具需要其他入口文件，应让入口文件只转接到 `AGENTS.md`，而不是复制一份规则。

---

### 3.1 Context / Glossary

**回答的问题：**

- 这个项目的长期业务语义是什么？
- 核心实体叫什么？它们之间的关系是什么？
- 哪些术语不能混用？
- 当前系统的边界在哪里？明确不做的事情是什么？

**应包含：**

- 项目目标和边界
- 核心业务实体定义
- 领域术语表（canonical term → 禁止使用的同义词）
- 明确排除的范围（Non-Goals）

**使用规则：**

- Agent Instructions 应引导 AI 在每次会话启动时读取 Context
- 不要为已有概念发明新的同义词
- 新增稳定领域概念时，同步更新 Context

**不应包含：**

- 技术实现细节
- 功能列表
- 具体的数据结构定义（这些属于 Spec）

**AI 使用指令：**

> 在输出任何涉及领域概念的文本时，严格使用 Context 中定义的术语。如果需要的概念不在 Context 中，显式标记为 `[需补充到 Context]`，而不是自行发明同义词。

---

### 3.2 PRD（Product Requirements Document）

**回答的问题：**

- 用户面对什么问题？
- 这次要解决什么？
- 功能范围是什么？
- 哪些明确不做？
- 用户完成后获得什么价值？

**推荐结构：**

```markdown
# PRD: <功能名称>

## Problem Statement

<用户当前面对的问题，用具体场景描述>

## Solution

<解决方案概述，从用户视角描述>

## User Stories

- 作为 <角色>，我希望 <功能>，以便 <价值>
- ...

## Functional Scope

<功能范围，可以用 checklist 形式>

## Out of Scope

<明确不做的内容>

## Acceptance Criteria

<整体验收标准，从业务角度>

## Further Notes

<额外说明、参考资料、已知约束>
```

**不应包含：**

- API 签名定义（属于 Spec）
- 数据库表结构（属于 Spec）
- 具体的代码实现方案

**何时创建：** 启动任何新功能前。

**何时更新：** 功能范围发生显著变化时；发现遗漏的 User Story 时。

---

### 3.3 ADR（Architecture Decision Record）

**回答的问题：**

- 为什么选择这个技术方案？
- 替代方案是什么？为什么被否决？
- 当前决策带来什么约束和代价？
- 未来维护者需要知道什么？

**推荐结构：**

```markdown
# ADR-<NNNN>: <决策标题>

## Status

Proposed | Accepted | Deprecated | Superseded by ADR-<NNNN>

## Context

<描述需要做决策的背景和约束>

## Decision

<描述做出的决策>

## Alternatives Considered

- **方案 A**：<描述> → 否决原因
- **方案 B**：<描述> → 否决原因

## Consequences

### Positive

- ...

### Negative / Trade-offs

- ...

## References

- <相关链接或文档>
```

**适合写 ADR 的情况：**

- 引入新的基础设施（缓存、消息队列、搜索引擎等）
- 改变模块边界或服务拆分方式
- 改变数据归属或状态语义
- 改变安全、权限、存储、解析、调度等长期策略
- 在 Spec 编写过程中发现两种可行的技术路线需要取舍

**不适合写 ADR 的情况：**

- 局部 helper 函数拆分
- 小型代码重构（不改变外部行为）
- 临时实现细节（后续必然会被替换的部分）
- 个人编码风格偏好

**关键特性：ADR 是事件驱动的。** 不是「PRD 之后必须写 ADR」，而是「任何时候出现了影响未来演进的关键技术取舍，就写一个 ADR」。ADR 可以在 Bug 修复时产生（发现架构缺陷需要调整），也可以在 Spec 编写时产生（两种设计路线需要决策）。

---

### 3.4 Plan

**回答的问题：**

- 分几个阶段推进？
- 每个阶段交付什么？
- 阶段完成标准是什么？
- 当前有哪些风险和依赖？

**推荐结构：**

```markdown
# Plan: <计划名称>

## Overview

<计划概述>

## Phases

### Phase 1: <阶段名称>

- **目标**：<阶段目标>
- **交付物**：<具体交付物列表>
- **验收标准**：<如何判断阶段完成>
- **依赖**：<依赖的前置条件>
- **风险**：<潜在风险及缓解措施>

### Phase 2: ...

## Document Sync Points

<明确在每个阶段完成后，哪些文档需要被同步更新>
```

**不应包含：**

- 具体的技术实现方案（属于 Spec）
- 任务拆分细节（属于 Issue）

**何时创建：** 当工作跨越多个可辨识的阶段，或需要协调多个 Feature / Spec / Issue 的交付顺序时。

**放置位置：**

- 跨功能、跨阶段或版本级计划放在 `docs/plans/`。
- 单个大功能的阶段计划放在 `docs/features/<feature>/PLAN.md`。

**何时跳过：** 如果功能足够小（一个 `SPEC.md` + 3-5 个 Issue 能覆盖），不需要单独 `PLAN.md`，把推进说明放在 `PRD.md` 或 `SPEC.md` 中即可。

---

### 3.5 Spec（Functional + Technical Specification）

**Spec 是整个体系中最核心的文档类型。** 它是从 PRD 到代码实现之间的施工图，是 AI 编码时最重要的输入。

**回答的问题：**

- 用户动作触发什么系统行为？
- 状态如何流转？
- 数据结构如何定义？
- API contract 是什么（端点、方法、请求/响应格式、状态码）？
- 异常路径和边界条件如何处理？
- **验证命令是什么？（AI 可执行）**

**推荐结构：**

~~~markdown
# Spec: <功能名称>

> Parent PRD: docs/features/<feature>/PRD.md
> Related ADR: <links>

## Overview

<功能概述，1-2 段>

## Functional Specification (FS)

### User Scenarios

#### Scenario 1: <标题>

1. <步骤>
2. <步骤>
3. <预期结果>

### State Transitions

<状态图或状态表>

### Business Rules

- **BR-001**: <规则描述>
- **BR-002**: <规则描述>

### Error Scenarios

| 场景 | 触发条件 | 预期行为 |
| ---- | -------- | -------- |
| ...  | ...      | ...      |

## Technical Specification (TS)

### Data Model

<实体、字段、类型、约束、关系>

### API Contract

#### `METHOD /api/endpoint`

- **Request**:
    ```json
    {}
    ```
- **Response (200)**:
    ```json
    {}
    ```
- **Errors**:
    - `400`: <条件>
    - `404`: <条件>
    - `500`: <条件>

### Validation Rules

| 字段 | 规则 | 错误消息 |
| ---- | ---- | -------- |
| ...  | ...  | ...      |

## Verification

### Automated Verification Commands

AI 完成编码后，**必须**运行以下命令进行自检：

| 命令              | 预期结果                  | 失败时处理             |
| ----------------- | ------------------------- | ---------------------- |
| `<build command>` | BUILD SUCCESS             | 修复编译错误后重新运行 |
| `<test command>`  | Tests run: N, Failures: 0 | 修复失败测试           |
| `<lint command>`  | 0 errors, 0 warnings      | 修复 lint 问题         |

### Manual QA Steps

以下验收条件无法自动化，需人工验证：

- [ ] <手工验证步骤 1>
- [ ] <手工验证步骤 2>

### Known Non-Testable Acceptance Criteria

<无法通过自动化或手工验证的验收条件，说明原因和替代验证方式>
~~~

> **注意：** 模板使用 `~~~` 作为最外层 fenced code block 标记，避免与内部 JSON 代码块的 ` ``` ` 冲突。

**关键约束：**

- Spec 描述的是**契约**，不是实现。避免绑定到具体的文件路径、类名、包名。
- API contract 定义的是接口的**行为**（输入/输出/错误码），不是内部实现逻辑。
- **Verification 部分是强制性的。** 没有验证命令的 Spec 是不完整的——它无法约束 AI 的输出质量。
- Spec 应足够具体，使 AI 能独立完成编码；但不应过度指定，剥夺 AI 在实现细节上的合理自由度。

**FS vs TS 的关系：**

- FS 回答「系统对用户做了什么」，TS 回答「系统内部如何支撑这些行为」。
- 可以放在一个文件的两个章节，也可以拆成两个文件。小团队推荐合并。
- TS 中的每个技术决策都应能从 FS 中找到对应的业务需求——如果一条 TS 规则找不到业务来源，它可能是不必要的过度设计。

---

### 3.6 Issue

**Issue 是执行的最小单元。** 它从 Spec 拆分而来，描述一个可独立完成、可独立验收的开发任务切片。

**回答的问题：**

- 当前最小可交付任务是什么？
- 完成后如何验收？
- **验收命令是什么？（AI 可执行）**
- 被哪些任务阻塞？阻塞了哪些任务？

**推荐结构：**

~~~markdown
# Issue <NN>: <标题>

> Parent Spec: docs/features/<feature>/SPEC.md
> Status: needs-triage

## Background

<为什么需要这个 Issue，关联哪个 Spec 或 PRD>

## Goal

<这个 Issue 要达成的具体目标>

## Scope

<实现范围，明确边界>

## Acceptance Criteria

- [ ] <验收条件 1>
- [ ] <验收条件 2>
- [ ] ...

## Verification

### Automated Checks

完成实现后，运行以下命令验证：

```bash
<具体的验证命令>
```

预期输出 / 行为：<描述>

### Manual Checks

- [ ] <手工验证步骤>

## Status

needs-triage | needs-info | ready-for-agent | ready-for-human | in-progress | done | wontfix

## Blocked By

- Issue #XX

## Blocks

- Issue #YY

## Comments

<讨论记录，按时间倒序追加>
~~~

> **注意：** 模板使用 `~~~` 作为最外层标记，内部的 ` ```bash ` 是模板内容的一部分。

**拆分原则：Vertical Slice 优先**

- ✅ **好**：实现用户注册的完整链路（DAO → Service → Servlet → 页面表单）
- ❌ **差**：先建所有数据库表 → 再写所有 DAO → 再写所有 Servlet

Vertical Slice 确保每个 Issue 完成后都能**独立验证一条端到端的用户路径**。

**Triage 标签：**

| 标签              | 含义                                    |
| ----------------- | --------------------------------------- |
| `needs-triage`    | 待评估，尚未决定是否执行                |
| `needs-info`      | 信息不足，等待补充                      |
| `ready-for-agent` | Spec 完备 + 验证命令明确，AI 可独立完成 |
| `ready-for-human` | 需要人类判断或实现                      |
| `in-progress`     | 正在执行                                |
| `done`            | 已完成并通过验收（所有验证命令通过）    |
| `wontfix`         | 决定不处理                              |

**Issue 粒度标准：** 一个 Issue 应该在 1-2 个 AI 会话内完成。如果预估超过 3 个会话，说明拆得还不够细。

---

### 3.7 README

**README 是项目的门面，面向后来者，不是内部实施日志。**

**回答的问题：**

- 这个项目是什么？
- 当前能做什么？
- 如何运行？
- 如何验证？
- 主要文档入口在哪里？

**推荐结构：**

```markdown
# <项目名称>

## 简介

<一句话描述项目>

## 功能

<功能列表>

## 技术栈

<关键技术和框架>

## 本地运行

### 前置条件

### 安装

### 运行

### 验证

## 项目结构

<顶层目录说明>

## 文档索引

- [Agent Instructions](AGENTS.md)
- [Context](CONTEXT.md)
- [架构决策记录](docs/adr/)
- [功能文档](docs/features/)
- [开发计划](docs/plans/)

## 贡献指南

<如何参与开发>
```

**分类：**

- **根目录 `README.md`**：项目总入口，面向所有人
- **子目录 README**：局部模块说明，面向该模块的开发者

---

### 3.8 路径级 / 模块级上下文（Path-scoped Instructions）

**对于大型项目（50+ 文件、多模块），全局 Agent Instructions 不够——AI 进入某个子模块时，需要模块级的局部约束。**

**路径级 Instructions 解决的问题：**

- AI 进入 `src/auth/` 时，自动知道这个模块使用 JWT 而非 Session
- AI 修改 `src/payment/` 时，自动知道金额字段必须用 `BigDecimal` 而非 `double`
- AI 操作 `src/legacy/` 时，自动知道这个目录下的代码不要重构，只做 bug 修复

**实现方式：**

在需要局部约束的子目录下放置 `AGENTS.md`。根目录 `AGENTS.md` 负责全局规则，子目录 `AGENTS.md` 只补充该模块特有的约束。

**推荐约定：**

```text
/
├── AGENTS.md                    ← 全局指令（自动加载）
├── src/
│   ├── auth/
│   │   └── AGENTS.md            ← 认证模块局部指令
│   ├── payment/
│   │   └── AGENTS.md            ← 支付模块局部指令
│   └── legacy/
│       └── AGENTS.md            ← 遗留代码特殊规则：「只修 bug，不重构」
```

**路径级 Instructions 的内容应仅限于该模块特有的约束**，不要重复全局指令的内容。

**何时创建：**

- 模块有独特的技术约定（如特定数据类型、特定框架用法）
- 模块有特殊的操作限制（如不允许修改、不允许新增依赖）
- 模块的领域术语与全局 Context 有差异

**何时不需要：**

- 小项目（< 50 个源文件）——全局 Agent Instructions + Context 足够
- 模块没有特殊约定——没有特殊规则就不要创建空文件

---

## 4. 文档间追溯

文档不是孤岛。变更应能沿追溯链传播。

### 4.1 推荐的追溯关系

```text
Agent Instructions ───────────────────────────────────（入口调度，指向所有文档）
  │
Context ──────────────────────────────────────────────（全局基准）
  │
PRD ────── ADR（事件驱动，可来自任何节点）
  │
Plan
  │
Spec ───── ADR（技术取舍）
  │    ───── Verification（可执行验证命令）
  │
Issue ─── Verification（可执行验收命令）
  │
README（提炼自以上所有）
```

### 4.2 在文档中维护追溯

每个文档头部建议包含 `Related` 字段：

```markdown
<!--
Related:
  - Agent Instructions: AGENTS.md
  - Context: CONTEXT.md
  - Parent PRD: docs/features/ai-chat/PRD.md
  - Parent Spec: docs/features/ai-chat/SPEC.md
  - ADR: docs/adr/0002-bcrypt-password-hashing.md
-->
```

AI 在读取文档时，可以沿 `Related` 链自动加载上下文文档，形成完整的理解。

### 4.3 最小可行追溯

如果觉得维护 `Related` 字段太繁琐，至少做到：

- Agent Instructions 中列出 Document Loading Order
- Issue 中注明关联的 Spec
- Spec 中注明关联的 PRD
- ADR 中注明触发的上下文（来自哪个 PRD / Spec / Bug）

---

## 5. 协作流程

### 5.1 新功能从零开始

```text
0. 创建/更新 Agent Instructions ──→ 定义 AI 读取文档的顺序和验证命令
        │
1. 读取/更新 Context ──→ 确认领域语言和项目边界
        │
2. 编写 PRD ──→ 明确业务目标、User Stories、功能范围
        │
3. 关键技术取舍？──→ 是 ──→ 编写 ADR
        │
4. 跨阶段？──→ 是 ──→ 编写 Plan
        │
5. 编写 Spec（FS + TS + Verification）──→ 核心控制点，投入最多精力
        │                                       必须包含可执行验证命令
6. 拆分 Issue（Vertical Slice + Verification）──→ 每个 Issue 含验收命令
        │
7. AI 执行 Issue ──→ AI 运行验证命令自检 ──→ 人审核是否满足 Spec
        │
8. 功能稳定后更新 README
```

### 5.2 已有功能增强

```text
0. AI 读取 Agent Instructions → 按 Loading Order 加载 Context + ADR + `docs/features/<feature>/SPEC.md`
        │
1. 判断增强是否改变业务范围
   ├── 是 ──→ 更新 PRD
   └── 否 ──→ 继续
        │
2. 判断增强是否引入新的技术取舍
   ├── 是 ──→ 编写 ADR
   └── 否 ──→ 继续
        │
3. 更新 Spec（新增或修改受影响的部分 + 更新 Verification 命令）
        │
4. 拆分新 Issue（含验收命令）
        │
5. AI 执行 → 运行验证命令 → 人审核
        │
6. 完成后同步 README 及相关文档
```

### 5.3 Bug 修复

```text
0. AI 读取 Agent Instructions → 按 Loading Order 加载 Context + `docs/features/<feature>/SPEC.md`
        │
1. 创建 Issue，描述问题、复现路径和验收标准
   必须包含：复现命令 + 修复后的验证命令
        │
2. 判断是否暴露出设计缺陷
   ├── 是 ──→ 更新 Spec 或编写 ADR
   └── 否 ──→ 继续
        │
3. 判断是否改变用户可见行为
   ├── 是 ──→ 更新 README 或使用说明
   └── 否 ──→ 继续
        │
4. 判断是否形成可复用的排障经验
   ├── 是 ──→ 补充 runbook 或 learning 文档
   └── 否 ──→ 完成
```

---

## 6. 文档腐化防御

文档最大的敌人不是写得太少，而是写完就过期。以下机制帮助对抗腐化：

### 6.1 关联性检查

> 当一个 Spec 连续 **3 个 Issue** 的实现都偏离了 Spec 的描述，该 Spec 应被标记为 `needs-update`，并排入下一次 Plan。

### 6.2 AI 辅助检测

在每次 AI 编码会话开始时，应根据 Agent Instructions 加载文档后主动检测：

- 当前 Spec 是否与代码实际行为一致
- Context 中的术语是否仍在代码中被使用
- ADR 中的约束是否仍被遵守

如果发现不一致，AI 应标记为 `[文档可能过时]` 而非静默忽略。

### 6.3 定期审查节奏

| 文档类型           | 建议审查频率                | 说明                                   |
| ------------------ | --------------------------- | -------------------------------------- |
| Agent Instructions | 每次工具链变更时            | 指令文件路径或工具约定变化时更新       |
| Context            | 每个功能发布后              | 检查术语是否仍然准确                   |
| PRD                | 功能完成后归档              | PRD 在功能完成后应标记为 `Implemented` |
| ADR                | 不审查（除非被 Superseded） | ADR 是历史记录，不需要更新             |
| Plan               | 每个阶段结束时              | 标记完成状态，记录偏差                 |
| Spec               | 每次发布前                  | 与代码行为和验证命令做最终对齐         |
| Issue              | 持续更新                    | Issue 是活文档                         |
| README             | 每次发布时                  | 确保运行步骤仍然有效                   |

---

## 7. 工具链独立性与实际集成

本文档体系不绑定任何特定工具，但本文只使用 `AGENTS.md` 说明集成方式，避免把规范分散到多个工具专用文件里。

### 7.1 `AGENTS.md` 作为唯一入口

`AGENTS.md` 是 AI 进入项目时读取的操作入口。它不承载全部知识，而是明确告诉 AI：

- 项目的关键文档在哪里；
- 当前任务应按什么顺序读取文档；
- 编码完成后运行哪些验证命令；
- 哪些操作允许、受限或禁止。

**核心原则：所有非指令文件（Context、PRD、ADR、Spec 等）都应通过 `AGENTS.md` 的 Document Loading Order 显式引用。** 这样 AI 不需要猜测文档入口，人类也只维护一套规则。

### 7.2 Agent Instructions 的最小可行内容

`AGENTS.md` 至少应包含：

```markdown
## Document Loading Order

在开始任何任务前，按顺序读取：

1. `CONTEXT.md`
2. `docs/adr/` 目录下所有文件
3. `docs/features/<feature>/PRD.md`
4. `docs/features/<feature>/SPEC.md`
5. `docs/features/<feature>/issues/<NN>-xxx.md`

## Verification

完成编码后，运行：

- `<build command>`
- `<test command>`
```

### 7.3 轻量模式（小团队 / 个人项目）

全部使用 Markdown 文件维护在仓库中：

```text
/
├── AGENTS.md
├── CONTEXT.md
├── README.md
├── docs/
│   ├── adr/
│   │   ├── 0001-xxx.md
│   │   └── 0002-xxx.md
│   ├── plans/
│   │   ├── mvp-plan.md
│   │   └── release-2026-05.md
│   └── features/
│       ├── user-auth/
│       │   ├── PRD.md
│       │   ├── SPEC.md
│       │   └── issues/
│       │       ├── 01-xxx.md
│       │       └── 02-xxx.md
│       └── chat-session/
│           ├── PRD.md
│           ├── SPEC.md
│           ├── PLAN.md          ← 仅当该功能足够大、需要分阶段时才有
│           └── issues/
│               ├── 01-xxx.md
│               └── 02-xxx.md
```

```text
AGENTS.md     = AI 入口和工作规则
CONTEXT.md    = 全局领域语言和边界
README.md     = 项目门面和运行说明

docs/adr/     = 全局技术决策历史
docs/plans/   = 跨功能 / 跨阶段 / 版本级计划
docs/features/<feature>/
              = 单个功能的 PRD、SPEC、issues 聚合区

PLAN.md       = 不默认创建；只有大功能需要阶段拆分时才放在 feature 目录下
```

### 7.4 企业模式（中型团队）

- `AGENTS.md` / Context / ADR / Plan / Feature 文档维护在仓库中
- Issue 可以保留在 `docs/features/<feature>/issues/`，也可以映射到 GitHub Issues / Jira / Linear
- 如果使用外部 Issue Tracker，仓库中的 Issue 文件可变为指向外部系统的链接索引
- 路径级 Instructions 放置在对应模块目录下

### 7.5 Skill 系统集成

如果项目使用本地 `.agents/skills`，推荐让 skill 围绕同一条文档链协作，而不是每个 skill 生成自己的目录和格式。

**推荐 skill 链：**

```text
setup-ai-document-system
  └── 初始化 AGENTS.md + docs/agents/*.md，让其他 skill 知道本仓库的文档结构

grill-with-docs
  └── 收敛领域语言和长期决策，更新 CONTEXT.md / docs/adr/

to-prd
  └── 把需求或对话整理为 docs/features/<feature>/PRD.md

to-plan
  └── 把 PRD / Spec / release goal 转成执行计划
      跨功能或版本级计划：docs/plans/<plan>.md
      单个大功能计划：docs/features/<feature>/PLAN.md

to-spec
  └── 把 PRD / Plan 转成 docs/features/<feature>/SPEC.md
      核心产物：行为契约、技术契约、异常路径、验证命令

to-issues
  └── 把 SPEC.md / PLAN.md 拆成 docs/features/<feature>/issues/ 下的 vertical slices
```

**配套 engineering skills：**

- `diagnose`：诊断 bug / 性能回退时读取同一套 repo docs，并把 Spec / Issue 中的验证命令作为反馈环来源。
- `tdd`：围绕 PRD / PLAN / SPEC / Issue 的可观察行为做 red-green-refactor。
- `triage`：使用 `docs/agents/issue-tracker.md` 和 `docs/agents/triage-labels.md` 管理 issue state。
- `zoom-out`：把相关 modules、callers、domain terms、feature docs 和 ADRs 放到同一张地图里。
- `improve-codebase-architecture`：基于 `CONTEXT.md` 和 ADR 寻找 deepening opportunities。
- `prototype`：验证状态模型、业务逻辑或 UI 方向，并把结论回写到 PRD / Spec / ADR 的正确层级。

**分工边界：**

| Skill | 写入位置 | 不应承担的职责 |
| ----- | -------- | -------------- |
| `grill-with-docs` | `CONTEXT.md`, `docs/adr/` | 不写 PRD / Spec / Issue 内容 |
| `to-prd` | `docs/features/<feature>/PRD.md` | 不写 API contract、数据结构、实现方案 |
| `to-plan` | `docs/plans/<plan>.md` 或 `docs/features/<feature>/PLAN.md` | 不写 API contract、数据结构、Issue 级任务清单 |
| `to-spec` | `docs/features/<feature>/SPEC.md` | 不扩大产品范围，不拆执行任务 |
| `to-issues` | `docs/features/<feature>/issues/` | 不绕过 Spec 直接让 AI 编码复杂功能 |

**最低要求：** 如果一个功能需要交给 AI 独立实现，至少应经过 `PRD.md → SPEC.md → issues/`。如果功能跨阶段、跨功能或交付顺序复杂，在 `PRD.md` 和 `SPEC.md` 之间加入 Plan。其中 `SPEC.md` 必须包含可执行验证命令，`issues/` 中每个任务必须能独立验收。

---

## 8. 裁剪指南

并非所有项目都需要全部文档层。以下是根据项目复杂度推荐的裁剪策略：

| 项目规模                   | 必留                                                  | 可选      | 可跳过                      |
| -------------------------- | ----------------------------------------------------- | --------- | --------------------------- |
| 个人小工具（1-2 天）       | Agent Instructions, README                            | Context   | PRD, ADR, Plan, Spec, Issue |
| 课程作业（1-4 周）         | Agent Instructions, Context, Spec, Issue, README      | PRD, Plan | ADR, 路径级 Instructions    |
| 小型产品（1-6 月，1-5 人） | Agent Instructions, Context, PRD, Spec, Issue, README | ADR, Plan | 路径级 Instructions         |
| 中型产品（6 月+，5-20 人） | 全部 9 层                                             | —         | —                           |
| 大型系统（多团队）         | 全部 9 层 + CONTEXT-MAP + 路径级 Instructions         | —         | —                           |

**原则：强烈建议保留 Agent Instructions。** 它是 AI 的稳定入口。没有它，AI 仍可能通过用户提示或文件搜索读到文档，但上下文加载会变得依赖临场提示，稳定性和可复现性都会下降。然后跑通核心链路（Context → Spec → Issue → README），再按需增加 PRD / ADR / Plan。

---

## 9. 附录 A：文档模板

### A.1 Agent Instructions 模板

~~~markdown
# Agent Instructions for <项目名称>

## Tool Configuration

- **Instruction File**: `AGENTS.md`

## Document Loading Order

启动或开始新任务时，按以下顺序加载文档：

1. `CONTEXT.md` — 领域语言和项目边界
2. `docs/adr/` — 关键技术决策
3. `docs/features/<feature>/PRD.md` — 对应功能的产品需求
4. `docs/features/<feature>/SPEC.md` — 对应功能的功能和技术规格
5. `docs/features/<feature>/issues/<NN>-xxx.md` — 当前执行任务

## Project Overview

- **项目名称**：<名称>
- **技术栈**：<语言、框架、数据库>
- **构建工具**：<Maven / Gradle / npm / ...>

## Code Conventions

- **语言**：<编程语言及版本>
- **代码风格**：<遵循的规范>
- **命名约定**：<命名规则>
- **注释语言**：<中文 / English>

## Verification Commands

完成任何编码后，运行以下命令进行自检：

| 命令      | 用途     | 预期结果         |
| --------- | -------- | ---------------- |
| `<build>` | 构建     | BUILD SUCCESS    |
| `<test>`  | 测试     | All tests passed |
| `<lint>`  | 代码检查 | 0 errors         |

## Task Workflow

1. 读取本文件，按 Document Loading Order 加载文档
2. 理解任务上下文（PRD 的业务目标、Spec 的技术契约、Issue 的验收标准）
3. 编码实现
4. 运行 Verification Commands 进行自检
5. 对照 Issue 的 Acceptance Criteria 逐项确认
6. 如发现文档与实现不一致，标记 `[文档可能过时]`

## Tool Permissions

- **Allowed**: <允许的操作>
- **Restricted**: <需人工确认的操作>
- **Forbidden**: <禁止的操作>
~~~

> **注意：** 上面的 fenced code block 使用 `~~~` 而非 ` ``` `，因为模板本身包含 Markdown 代码块。复制此模板时，请保持 `~~~` 标记。

### A.2 Context 模板

```markdown
# Context: <项目名称>

## Project Overview

<项目一句话描述 + 核心目标>

## Domain Glossary

| 术语   | 定义         | 禁止使用的同义词 |
| ------ | ------------ | ---------------- |
| <term> | <definition> | <avoid>          |

## Core Entities

- **<Entity>**：<定义，关键属性>

## System Boundaries

### In Scope

- ...

### Out of Scope

- ...

## References

- [Agent Instructions](AGENTS.md)
- [Feature PRD](docs/features/<feature>/PRD.md)
- [Feature Spec](docs/features/<feature>/SPEC.md)
- [ADR](docs/adr/<adr-file>.md)
```

### A.3 Spec 模板

~~~markdown
# Spec: <功能名称>

> Parent PRD: docs/features/<feature>/PRD.md
> Related ADR: <links>

## Overview

<1-2 段概述>

## Functional Specification

### User Scenarios

#### Scenario 1: <标题>

1. <步骤>
2. <步骤>
3. <预期结果>

### State Transitions

<状态图或状态表>

### Business Rules

- **BR-001**: <规则描述>
- **BR-002**: <规则描述>

### Error Scenarios

| 场景 | 触发条件 | 预期行为 |
| ---- | -------- | -------- |
| ...  | ...      | ...      |

## Technical Specification

### Data Model

<实体、字段、类型、约束、关系>

### API Contract

#### `METHOD /api/endpoint`

- **Request**:
    ```json
    {}
    ```
- **Response (200)**:
    ```json
    {}
    ```
- **Errors**:
    - `400`: <条件>
    - `404`: <条件>
    - `500`: <条件>

### Validation Rules

| 字段 | 规则 | 错误消息 |
| ---- | ---- | -------- |
| ...  | ...  | ...      |

## Verification

### Automated Verification Commands

AI 完成编码后，**必须**运行以下命令：

| 命令              | 预期结果                  | 失败时处理     |
| ----------------- | ------------------------- | -------------- |
| `<build>`         | BUILD SUCCESS             | 修复编译错误   |
| `<test specific>` | Tests run: N, Failures: 0 | 修复失败测试   |
| `<lint>`          | 0 errors                  | 修复 lint 问题 |

### Manual QA Steps

- [ ] <手工验证步骤>

### Known Non-Testable Acceptance Criteria

<说明>
~~~

> **注意：** 模板使用 `~~~` 作为最外层 fenced code block 标记，避免与内部 JSON 代码块的 ` ``` ` 冲突。

### A.4 Issue 模板

~~~markdown
# Issue <NN>: <标题>

> Parent Spec: docs/features/<feature>/SPEC.md
> Status: needs-triage

## Background

<背景>

## Goal

<目标>

## Scope

<实现范围>

## Acceptance Criteria

- [ ] <条件>
- [ ] <条件>

## Verification

### Automated Checks

完成实现后，运行以下命令验证：

```bash
<具体的验证命令>
```

预期输出 / 行为：<描述>

### Manual Checks

- [ ] <手工验证步骤>

## Blocked By

- None

## Blocks

- None

## Comments

### <日期> — <作者>

<评论内容>
~~~

> **注意：** 模板使用 `~~~` 作为最外层标记，内部的 ` ```bash ` 是模板内容的一部分。

---

## 10. 附录 B：常见问题

### Q: 这套体系和 Agile/Scrum 冲突吗？

不冲突。PRD 对应 Epic，Spec 对应 User Story 的技术细化，Issue 对应 Task。你可以继续使用 Sprint、Daily Standup 等 Scrum 仪式，文档体系只管「知识如何被结构化」，不管「团队如何协作」。

### Q: Agent Instructions 和 CONTEXT.md 有什么区别？

- **Agent Instructions**：告诉 AI **怎么工作**（读哪些文档、用什么命令验证、有什么权限限制）。它是操作手册。
- **CONTEXT.md**：告诉 AI **项目是什么**（领域术语、核心实体、系统边界）。它是领域词典。

两者互补。Agent Instructions 适合作为稳定入口和操作规则，Context 适合承载项目特定的领域知识。

### Q: 如果我用 Jira/Linear/GitHub Issues 管 Issue，这套体系还有用吗？

有用。Issue 层可以直接映射到这些工具，其余文档（Agent Instructions、Context、PRD、ADR、Plan、Spec、README）仍然用 Markdown 维护在仓库中。关键是**文档与代码同仓**——这样 AI 才能在一次会话中同时访问代码和设计文档。

### Q: 文档写多了，AI 上下文窗口装不下怎么办？

分层体系天然解决这个问题。AI 不需要同时读完所有文档——按需加载：

- 会话启动 → Agent Instructions → 按 Loading Order 只读 Context + ADR
- 开始新功能 → 加读 `docs/features/<feature>/PRD.md` + `docs/features/<feature>/SPEC.md`
- 开始具体 Issue → 加读 `docs/features/<feature>/issues/<NN>-xxx.md`

每层文档应控制体量：Agent Instructions ≤ 150 行，Context ≤ 200 行，Spec ≤ 500 行，Issue ≤ 80 行。

### Q: 小项目真的需要这么多文档吗？

不需要。参见第 8 节的裁剪指南。**强烈建议保留 Agent Instructions**——哪怕只写 10 行告诉 AI 怎么构建和测试。然后核心链路（Context → Spec → Issue → README）最小可行。关键是**养成「先把意图写清楚再让 AI 编码」的习惯**，文档层数只是工具。

### Q: 如果实际工具不直接读取 AGENTS.md，怎么办？

仍然把 `AGENTS.md` 作为唯一真相源。其他入口文件只保留一条转接说明，要求 AI 先读取 `AGENTS.md`：

```markdown
请先阅读 AGENTS.md 获取项目全局规则，然后按其中的 Document Loading Order 加载文档。
```

这样全局规则只维护一份，工具适配层不承载独立规则。

---

> **最后一条原则：如果这份文档体系本身阻碍了你，请裁剪它。文档服务于开发，开发不服务于文档。**

