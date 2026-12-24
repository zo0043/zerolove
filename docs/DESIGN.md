# Project Cupid v4.0 — 系统架构、专家评审与功能全景设计文档

> **核心定位校准**：不做“和假 AI 角色演戏的模拟器”，而是打造一款**聚焦真实关系推进、消除聊天与记录摩擦、兼具游戏化正反馈与数字纪念馆温度**的个人情感伴侣系统。

---

## 一、专家团队联合评审：如果一个专业团队来做，会怎么定义产品？

在写一行代码之前，我们从 **5 位不同领域专家的真实视角** 审视产品，砍掉“为了炫技或凑功能”的伪需求，只保留真正高频、顺手、能帮你把真实关系谈好的核心能力：

| 专家角色 | 提出的核心质疑与盲区 | 落地到 v4.0 的产品决策 |
| :--- | :--- | :--- |
| **亲密关系心理学专家** | 1. 假人模拟陪练容易让人陷入“背标准答案”的机械感；<br>2. 很多直男聊天不是不会回这一句，而是不会**引导式提问**和**顺势推进**；<br>3. 只盯着讨好对方会导致单向内耗。 | • **砍掉假人陪练场**，改为实战场景里的「发前试水（基于她真实档案的沙盘把关）」；<br>• 回复策略升级为**「回一句 + 引导式提问钩子 + 她接话后的下一步推进」**；<br>• 保留并强化**双向情绪能量账本 + 绿旗/红旗客观体检**。 |
| **消费级产品 & UX 专家** | 1. 真实聊天时没人会一句句手动复制粘贴；<br>2. 最高频的痛点不只是“她发了怎么回”，更是**“隔了两天我想主动找她怎么自然开场”**；<br>3. 记日记如果超过 30 秒，用户一周就会弃坑。 | • 聊天台支持 **直接上传 / `Ctrl+V` 粘贴微信截图**；<br>• 新增**「三源话题雷达」**（历史记忆 + 热点过滤 + 开源深度话题库）专治不知道聊什么；<br>• 聊天分析完支持**一键顺手存记忆**，线下见面保持 30 秒流水账自动拆解。 |
| **AI Agent 与认知记忆架构师** | 1. 多模态大模型已经原生能看图，没必要额外接付费 OCR 接口；<br>2. 写死 Prompt 会让用户觉得 AI 说话像客服；<br>3. 记了一年后全量塞进 Prompt 会 Token 爆炸。 | • 图片采用**「多模态大模型直读优先 + 纯前端开源 `Tesseract.js` 本地 OCR 兜底」**双轨架构；<br>• 精简为 **5 个全真 AI 驱动的实战 Agent**，并开放**「Agent 角色与 Prompt 编辑工坊」**；<br>• 三层记忆（工作/情景/语义）按相关度与 Token 预算精准拼装。 |
| **隐私与数据存储架构师** | 1. `localStorage` 只有 5MB，存截图和照片必爆且怕清缓存；<br>2. 个人情感记录极度敏感，绝不能把原图或 API Key 混进公开导出或仓库。 | • 采用 **`StorageAdapter` 解耦**：默认升级为浏览器 **`IndexedDB`**（百 MB~GB 级零配置），一键可插拔 **Supabase** 实现手机/电脑同步与 `pgvector` 向量检索；<br>• **图文分离**：聊天截图识别后默认只存文字不囤原图，约会照 WebP 压缩存储；<br>• 内置老板键与纯净导出硬隔离。 |
| **游戏化与仪式感设计师** | “模拟游戏感”不应该体现在跟假人对话，而应该体现在**把现实中推进关系的过程变成一场有温度、看得见进展的旅程**。 | • 引入**现实推进任务卡（Real-Life Quests）**，将记忆伏笔转化为低压力行动，完成打卡真实点亮阶段与里程碑；<br>• 保留**双视角恋爱编年史**与一键导出**「纯净版纪念册」**，成为未来可赠予彼此的礼物。 |

---

## 二、GitHub 开源生态借鉴矩阵

v4.0 的功能与底层能力并非闭门造车，而是直接吸收了开源社区经过验证的成熟项目思路：

| 开源项目 / 生态 | 核心定位 | 我们借鉴并融入 v4.0 的具体能力 |
| :--- | :--- | :--- |
| **[monicahq/monica](https://github.com/monicahq/monica)** | 26k+ Star 个人关系管理（Personal CRM）标杆 | 借鉴其 **“Built for humans, Open to agents”** 理念：生活事件（Life Events）录入一次即同时沉淀到时间轴与人物档案；坚持个人数据主权、绝不社交化。 |
| **[jackships/conversation-topics](https://github.com/jackships/conversation-topics)** | 910 条人工撰写开源话题库（JSON + 防重复抽取） | 借鉴其 **结构化话题 Schema**：按 `depth: light / medium / deep`（呼应社会渗透洋葱模型）与兴趣标签分类，并自带 `followUps` 引导式追问字段，解决无网/冷启动话题荒。 |
| **[imsyy/DailyHotApi](https://github.com/imsyy/DailyHotApi)** | 开源今日热榜聚合 API（支持 JSON/RSS 与 Vercel 部署） | 作为 `/api/trends` 热点源灵感：拉取微博/知乎/B站/豆瓣等每日热点，**绝不直接堆给用户**，而是交由 AI 按「她的兴趣标签」过滤并改写成自然分享开场白。 |
| **[naptha/tesseract.js](https://github.com/naptha/tesseract.js/)** | 纯 JS/WebAssembly 浏览器端 OCR 引擎 | 当用户配置的模型不支持图片输入（如纯文本 DeepSeek）时，作为**零接口成本、图片不离本地**的中文 OCR 降级兜底方案（自动缓存语言包至 `IndexedDB`）。 |
| **[mem0ai/mem0](https://github.com/mem0ai/mem0)** & **[loganionian/0gmem](https://github.com/loganionian/0gmem)** | AI Agent 长期认知记忆层 | 借鉴其三层记忆模型（工作记忆 + 情景记忆 + 语义记忆）与实体事实增量更新机制，让 AI 在几个月后仍记得她提过的小细节。 |
| **[f0rr0/hinge-mcp](https://github.com/f0rr0/hinge-mcp)** & **[replyher/lovecoach-skill](https://github.com/replyher/lovecoach-skill)** | 贴合本人语感的约会助手 & 心理学教练技能 | 借鉴 **Voice Profile（用你自己的语气回消息）** 与依恋风格/心理学策略模块化设计。 |

---

## 三、v4.0 系统功能全景图

以下为聚焦「真实关系推进」后的完整功能树（已剔除冗余的假人模拟陪练）：

```mermaid
flowchart LR
  Root["Project Cupid v4.0 (真实关系推进与编年史)"]

  Root --> M1["1. 实战聊天主战场 (Wingman)"]
  M1 --> M1a["截图直传 / Ctrl+V (多模态直读 + OCR兜底)"]
  M1 --> M1b["引导式回复 (回一句 + 引导提问 + 下一步推进)"]
  M1 --> M1c["发前试水 (基于她真实档案的沙盘把关)"]
  M1 --> M1d["聊天气候诊断 (字数比 / 主动权 / Bids雷达)"]
  M1 --> M1e["聊天顺手存记忆 (一键提取新喜好与伏笔)"]

  Root --> M2["2. 三源话题雷达 (Topic Radar)"]
  M2 --> M2a["记忆延续源 (近况 / 喜好 / 未用伏笔)"]
  M2 --> M2b["热点兴趣过滤 (DailyHot热点 + 随手贴新闻转化)"]
  M2 --> M2c["深度分级话题库 (浅层破冰 / 中层共鸣 / 深层交心)"]
  M2 --> M2d["时间场景触发 (周五下班 / 周末 / 节前 / 雨天)"]

  Root --> M3["3. 线下约会与现实任务 (Date & Quests)"]
  M3 --> M3a["现实推进任务卡 (伏笔转化低压力行动)"]
  M3 --> M3b["约前动线策划 (结合忌口偏好 + 雨天/排队Plan B)"]
  M3 --> M3c["约中口袋话题卡 (手机端3秒防冷场速查)"]
  M3 --> M3d["约后黄金24h跟进 (到家关心 / 新梗延续)"]

  Root --> M4["4. 线上线下三层记忆库 (Memory Hub)"]
  M4 --> M4a["30秒线下复盘归档 (大白话自动拆解入库)"]
  M4 --> M4b["语义记忆档案 (喜好 / 雷区 / 愿望清单 / 依恋倾向)"]
  M4 --> M4c["伏笔灵感池 (Memory Hooks 转化追踪)"]

  Root --> M5["5. 恋爱编年史与仪式感 (Chronicle & Occasions)"]
  M5 --> M5a["双视角时间轴 (第N次吃饭 + 客观经过 + 我的真实感受)"]
  M5 --> M5b["足迹地图与专属梗词典"]
  M5 --> M5c["节日日历与阶段护栏送礼引擎"]
  M5 --> M5d["一键纯净纪念模式 (剥离策略数值导出纪念册)"]

  Root --> M6["6. 双向能量与自定义工坊 (Compass & Studio)"]
  M6 --> M6a["自我情绪能量账本 (充电 vs 内耗趋势曲线)"]
  M6 --> M6b["绿旗/红旗体检与月度深度复盘"]
  M6 --> M6c["Agent角色与Prompt自由编辑工坊"]
  M6 --> M6d["老板键伪装 + 本地IndexedDB / Supabase同步"]
```

---

## 四、v4.0 系统总体架构图

系统采用 **「客户端优先（Local-First）+ 多模态/OCR 智能降级 + 可插拔云端与定时代理」** 的分层架构，既能零成本静态部署在 GitHub Pages，也能无缝接入 Cloudflare Pages / Vercel 与 Supabase 升级为完全体：

```mermaid
flowchart TB
  subgraph Client["前端交互层 (Responsive Web App / PWA)"]
    UI["六大功能工作台 + 实时三维HUD + 老板键伪装"]
    Paste["截图上传 / Ctrl+V 粘贴入口"]
    PromptStudio["Agent 角色设定与 Prompt 工坊 + 个人语感配置"]
  end

  subgraph VisionPipe["图片与输入预处理管线"]
    Router{"所选模型是否支持多模态看图?"}
    MM["多模态直读路径: Base64 image_url 直传视觉模型 (识别左右气泡+文字+表情)"]
    OCR["纯前端本地兜底: Tesseract.js (WASM chi_sim) 提取文字 -> 轻量校对框"]
  end

  subgraph Agents["5 大实战 Agent 编排层 (全真AI + 离线规则兜底)"]
    A1["Agent 1: 实战聊天军师 (引导提问 / 推进路径 / 发前试水)"]
    A2["Agent 2: 三源话题雷达 (记忆 + 热点过滤 + 分级话题库)"]
    A3["Agent 3: 记忆归档官 (聊天一键抽事实 + 线下30秒拆解)"]
    A4["Agent 4: 约会与送礼策划师 (Plan B动线 + 阶段护栏送礼)"]
    A5["Agent 5: 关系复盘与能量体检官 (红绿旗 + 月度长文复盘)"]
  end

  subgraph Storage["存储抽象层 (StorageAdapter)"]
    IDB["默认底座: 浏览器 IndexedDB (百MB级容量 + WebP缩略图 + JSON导出)"]
    Supa["可选进阶: Supabase (PostgreSQL + Auth + Storage + pgvector)"]
  end

  subgraph Edge["可选 Serverless 边缘层 (Cloudflare Pages / Vercel)"]
    ChatProxy["/api/chat (环境变量托管API Key + 口令限流)"]
    TrendProxy["/api/trends (聚合 DailyHot 热点并缓存)"]
    CronJob["定时推送 Cron (每日扫描生日/纪念日 -> 邮件/微信/Bark提醒)"]
  end

  UI --> Paste --> Router
  Router -- "是 (Gemini/GPT-4o/Qwen-VL)" --> MM --> A1
  Router -- "否 (纯文本DeepSeek等)" --> OCR --> A1
  PromptStudio --> Agents
  UI --> Agents
  Agents <--> Storage
  IDB -. "一键配置切换同步" .-> Supa
  Agents --> ChatProxy
  A2 --> TrendProxy
  Supa --> CronJob
```

---

## 五、核心业务闭环设计

### 5.1 实战聊天与图片识别闭环（从截图到引导推进）

```mermaid
sequenceDiagram
  actor User as 用户
  participant App as 实战聊天台
  participant Pipe as 多模态 / Tesseract.js
  participant Coach as 心理学军师 Agent
  participant Mem as 三层记忆库 (IndexedDB)

  User->>App: 上传 / Ctrl+V 粘贴微信聊天截图
  App->>Mem: 按相关度检索她的喜好、雷区、未用伏笔与阶段
  alt 模型支持多模态 (Vision)
    App->>Pipe: 图片转 Base64 直传视觉大模型
    Pipe-->>Coach: 自动区分左右气泡(她/我) + 情绪语境
  else 模型为纯文本 (降级兜底)
    App->>Pipe: 浏览器本地 Tesseract.js 提取中文文字
    Pipe-->>User: 弹出轻量校对条(1秒确认文字与发言人)
    User->>Coach: 确认提交纯文本对话
  end
  Coach-->>App: 输出 Bids雷达 + 3档引导式回复(含引导钩子与下一步推进) + 发现的新记忆候选
  User->>App: 一键复制回复 & 点选「顺手存入记忆」
  App->>Mem: 增量写入新喜好/伏笔，刷新三维HUD
```

### 5.2 引导式提问与引导式推进的输出规范（解决“聊两句就冷场”）
每次军师生成的 3 档建议，统一包含 **4 个实战字段**（而非单薄的一句话）：
1. **推荐回复话术**：贴合你的 `Voice Profile`（不油腻、不长篇大论、像你本人）。
2. **引导式提问钩子**：把“封闭问题”转化为低压力的二选一/开放式轻提问，让她接话零负担。
3. **预判她的反应与下一步推进**：明确写出“如果她顺着聊 A，你怎么自然引向情绪共鸣或低压力邀约”。
4. **避坑红线**：指出当下最容易把天聊死的误区（如查户口、说教、过度讨好）。

### 5.3 三源话题雷达工作流（解决“隔两天不知道怎么自然开场”）
当用户点击 **「找一个自然开场话题」** 时，话题雷达 Agent 按以下优先级交叉生成 3 个开场方案：
1. **记忆延续型（最自然）**：调取她最近提过的近况或待触发伏笔（如“上次说换项目压力大，这两天稍微喘口气了吗？”）。
2. **热点兴趣结合型（有新鲜感）**：从 `/api/trends` 每日热榜（或用户随手贴入的一条热搜/小红书标题）中，筛选与她 `likes` 高度相关的轻松话题，改写成“刚刷到这个第一反应想到你”的自然分享 + 引导提问。
3. **轻度趣味破冰型（源自开源分级话题库）**：根据当前关系阶段自动匹配对应深度（Stage 1–2 抽 `light` 轻松二选一，Stage 3–4 抽 `medium` 经历与审美共鸣，Stage 5 抽 `deep` 价值观与未来畅想），并记录已用 ID 绝不重复。

---

## 六、数据分层与存储架构设计

### 6.1 `StorageAdapter` 统一抽象（零痛点从单机过渡到多端）
- **默认实现 (`IndexedDBAdapter`)**：拆分为 4 个 Object Store——`profiles`（人物与语义记忆）、`chronicle`（情景事件与个人感受）、`media_thumbs`（压缩后的 WebP 约会照，不放聊天截图原图）、`app_meta`（设置与 Prompt 工坊，API Key 独立隔离）。
- **云端同步实现 (`SupabaseAdapter`)**：同套数据结构直接映射 PostgreSQL 表；开启后支持增量双向同步，且为后期 `pgvector` 向量检索预留 `embedding` 字段。

### 6.2 隐私与数据主权红线
- **聊天截图即用即弃**：截图仅在内存中用于多模态或 OCR 识别，提取文字并确认后**默认自动释放原图**，不占用空间也不留隐私隐患。
- **Prompt 与 Key 本地隔离**：导出的业务 JSON 备份默认**剔除 API Key**，防止误分享泄露。
- **纯净纪念册硬过滤**：导出给对方的纪念页，代码层只读取 `metDate`、`chronicle(title, date, location, summary, myFeeling)` 与 `insideJokes`，物理隔绝任何策略与红绿旗数据。

---

## 七、v4.0 动手开发前的「功能可用性验收清单」

在进入编码阶段前，我们用以下 6 条真实用户视角标准作为最终验收底线，确保不是“机械写代码”：

1. **截图 10 秒闭环**：能直接上传或 `Ctrl+V` 贴图；填了多模态 Key 时直接看图出建议，没填或用纯文本模型时自动切到 `Tesseract.js` 本地出字且可 1 秒校对。
2. **回复真能接下去聊**：每条建议都包含“引导式提问 + 下一步推进路线”，不再是干巴巴的一句话；且支持「发前试水」把关自己想发的话。
3. **随时有自然话题可聊**：打开「话题雷达」就能按她的记忆、热点过滤（支持随手贴新闻转化）和分级话题库生成开场白。
4. **全模块真 AI + 角色可调教**：5 个实战 Agent 全部支持接入真实大模型，且每个 Agent 的角色设定与 System Prompt 在工坊里都能直接改、立刻生效。
5. **线下记录不繁琐、情感有温度**：30 秒归档、现实任务卡打卡、双视角编年史、纯净纪念册导出和自我能量罗盘全部联动生效。
6. **存储稳健不丢数据**：默认用 `IndexedDB` 大容量存储，支持一键导出/导入备份，并预留 Supabase 云同步与 `/api/trends` 热点代理配置。
