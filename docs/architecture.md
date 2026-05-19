# 系统架构设计

## 前端目录结构

```
src/
├── app/
│   ├── App.tsx              # 根组件
│   ├── router.tsx           # 路由配置
│   └── layout.tsx           # 页面布局（顶栏+侧栏+内容区）
├── pages/
│   ├── HomePage.tsx         # 首页
│   ├── WordStudyPage.tsx    # 单词学习
│   ├── ListenReadPage.tsx   # 听力阅读
│   ├── SpeakPage.tsx        # 口语练习
│   ├── QuizGrammarPage.tsx  # 刷题语法
│   └── ProfilePage.tsx      # 个人中心
├── components/
│   ├── layout/
│   │   ├── TopNav.tsx       # 顶部导航栏
│   │   ├── Sidebar.tsx      # 侧边栏导航
│   │   └── PageLayout.tsx   # 页面布局容器
│   ├── word/
│   │   ├── WordCard.tsx     # 单词卡片
│   │   ├── WordList.tsx     # 单词列表
│   │   └── BookSelector.tsx # 词书选择器
│   ├── home/
│   │   ├── DailyPlan.tsx    # 每日计划
│   │   ├── ProgressRing.tsx # 进度环形图
│   │   └── QuickActions.tsx # 快捷入口
│   └── shared/
│       ├── Button.tsx       # 通用按钮
│       ├── Card.tsx         # 通用卡片
│       ├── Progress.tsx     # 进度条
│       └── Modal.tsx        # 弹窗
├── stores/
│   ├── useWordStore.ts      # 单词学习状态
│   ├── useUserStore.ts      # 用户数据状态
│   └── useStudyStore.ts     # 学习记录状态
├── db/
│   ├── index.ts             # Dexie 数据库初始化
│   └── models.ts            # 数据模型定义
├── utils/
│   ├── ebbinghaus.ts        # 艾宾浩斯算法
│   ├── date.ts              # 日期工具
│   └── storage.ts           # 存储工具
└── styles/
    └── globals.css          # 全局样式 + 配色变量
```

## 数据模型

```
Word (单词)
├── id: number
├── word: string            # 单词
├── phonetic: string        # 音标
├── meaning: string         # 中文释义
├── example: string         # 例句
├── exampleCn: string       # 例句翻译
├── bookId: string          # 所属词书 (cet4/cet6/ky/ielts/toefl)
└── unit: number            # 单元序号

StudyRecord (学习记录)
├── id: number
├── wordId: number          # 关联单词
├── stage: number           # 艾宾浩斯阶段 (0=新学, 1~6=复习阶段)
├── nextReviewAt: string    # 下次复习日期 ISO
├── correctCount: number    # 连续正确次数
├── wrongCount: number      # 累计错误次数
├── lastStudyAt: string     # 最近学习时间
└── createdAt: string       # 首次学习时间

DailyStats (每日统计)
├── date: string            # 日期 YYYY-MM-DD
├── newWordsCount: number   # 新学单词数
├── reviewCount: number     # 复习单词数
├── totalMinutes: number    # 学习时长（分钟）
└── streakDays: number      # 连续学习天数
```

## 艾宾浩斯复习间隔

| 阶段 | 复习间隔 | 说明 |
|------|---------|------|
| 0 | 新学 | 当天首次学习 |
| 1 | 1 天后 | 第一次复习 |
| 2 | 2 天后 | 第二次复习 |
| 3 | 4 天后 | 第三次复习 |
| 4 | 7 天后 | 第四次复习 |
| 5 | 15 天后 | 第五次复习 |
| 6 | 30 天后 | 第六次复习（完成后标记为已掌握） |

## API 路由设计（后期）

```
POST   /api/auth/register      # 注册
POST   /api/auth/login         # 登录
GET    /api/user/profile       # 用户信息
GET    /api/words?book=cet4    # 获取词书单词
POST   /api/study/record       # 提交学习记录
GET    /api/study/stats        # 获取学习统计
POST   /api/sync/upload        # 数据同步上传
POST   /api/sync/download      # 数据同步下载
```
