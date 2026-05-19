# CLAUDE.md — 英语学习助手 项目指引

## 项目概况

这是一个运行在浏览器中的**桌面端英语学习助手** web 应用，面向考试备考人群（四六级/考研/雅思/托福）。项目采用 React + TypeScript + Vite + Tailwind CSS 技术栈，前端为主，后期接入 Node.js 后端实现多设备同步。

## 标准文件索引

在开始任何开发工作前，务必先阅读对应的规范文档：

| 文档 | 路径 | 内容 |
|------|------|------|
| 产品需求 | [docs/requirements.md](docs/requirements.md) | 功能需求、分期计划、非功能需求 |
| 技术选型 | [docs/tech-stack.md](docs/tech-stack.md) | 技术栈方案、三方服务选型 |
| 设计规范 | [docs/design-spec.md](docs/design-spec.md) | 配色、字体、布局、组件规范 |
| 开发路线 | [docs/dev-roadmap.md](docs/dev-roadmap.md) | 分阶段任务清单与进度追踪 |
| 系统架构 | [docs/architecture.md](docs/architecture.md) | 目录结构、数据模型、API 设计 |
| 开发者日志 | [DEVLOG.md](DEVLOG.md) | 每日完成事项与待办记录 |

## 工作原则

1. **规范先行**：任何新功能的开发，先参考 [docs/](docs/) 中的对应规范文档，确保实现与设计一致。
2. **分期推进**：严格按照 [docs/dev-roadmap.md](docs/dev-roadmap.md) 的阶段划分推进，先完成阶段一再进入阶段二，不跳跃。
3. **配色一致**：所有 UI 组件必须使用 [docs/design-spec.md](docs/design-spec.md) 中定义的色值和字体规范，禁止随意使用其他颜色。
4. **日结日清**：每次开发会话结束时，更新 [DEVLOG.md](DEVLOG.md)，记录完成事项、待办事项、遇到的问题。
5. **小步提交**：每完成一个独立功能模块或组件，做一次 git commit，不积压大量修改。
6. **类型安全**：TypeScript 严格模式，所有函数参数和返回值必须有类型定义，禁止使用 `any`（除非确有必要并注释说明原因）。

## 开发流程

```
需求确认 → 阅读规范文档 → 分阶段执行 → 每完成一个模块 → 更新 DEVLOG.md
```

### 每次开发会话的标准步骤

1. 打开 [DEVLOG.md](DEVLOG.md) 查看当前进度和待办事项
2. 打开 [docs/dev-roadmap.md](docs/dev-roadmap.md) 确认当前阶段任务
3. 参考 [docs/design-spec.md](docs/design-spec.md) 确保 UI 实现符合规范
4. 开始编码实现
5. 每完成一个独立模块，更新 [DEVLOG.md](DEVLOG.md) 中的完成状态
6. 会话结束时，确保 DEVLOG.md 已更新为最新状态

## 技术约定

### 命名规范
- 组件文件：PascalCase（如 `WordCard.tsx`）
- 工具函数：camelCase（如 `calculateReviewDate.ts`）
- 常量：UPPER_SNAKE_CASE（如 `REVIEW_INTERVALS`）
- 类型/接口：PascalCase + 描述性名称（如 `StudyRecord`）
- CSS 类名：Tailwind 原子类优先，自定义类用 kebab-case

### 组件规范
- 每个组件放在独立文件中，默认导出
- 组件 props 使用 interface 定义
- 优先使用函数组件 + Hooks
- 避免超过 200 行的单文件组件

### 数据存储
- 本地数据使用 Dexie.js (IndexedDB)
- 所有异步数据操作要有 loading / error / empty 三种状态处理
- 敏感数据（密码等）不可明文存储

## 当前状态

- **阶段**：阶段零 — 项目初始化
- **下一步**：初始化 Vite + React + TypeScript 脚手架，配置 Tailwind CSS
