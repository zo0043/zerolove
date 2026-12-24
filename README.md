# Project Cupid v4.0 (ZeroLove) — 真实关系推进助手与恋爱编年史

聚焦真实关系推进与情感记录的个人 Web 应用（Local-First），零构建依赖、开箱即用。

- **在线访问地址**：https://blog.zero43.top/zerolove/ （或 https://zo0043.github.io/zerolove/）
- **架构与设计全景文档**：[`docs/DESIGN.md`](docs/DESIGN.md)

## 核心亮点 (v4.0)
- **实战聊天主战场**：支持上传或 `Ctrl+V` 粘贴微信截图（多模态视觉模型直读优先 + 浏览器本地 `Tesseract.js` 中文 OCR 兜底，识别后自动释放原图不留存），输出「推荐回复 + 引导式提问钩子 + 下一步推进路径」，并支持「发前试水把关」与聊天顺手存记忆。
- **三源融合话题雷达**：历史记忆伏笔延续 + 热点兴趣过滤（支持 `/api/trends` 聚合与随手贴新闻转化）+ 匹配关系阶段（Stage 1–5）的深度分级防重复话题库。
- **现实推进任务 & 约会全流程策划**：记忆伏笔转化现实任务（Real-Life Quests）打卡 + 约前动线与雨天/排队 `Plan B` 一键切换 + 约中防冷场口袋话题卡 + 约后黄金 24h 跟进话术。
- **恋爱编年史 & 纯净纪念模式**：双视角时间轴（客观经过 + 个人真实感受）、足迹餐厅记录、专属梗词典、AI 月度复盘信，支持一键导出**物理剥离所有策略与红绿旗数值的独立 HTML 纪念册**。
- **5 大可编辑 Agent 工坊 & 能量罗盘**：内置离线心理学规则兜底引擎（零配置可用），同时支持接入 Gemini / GPT-4o / DeepSeek 等大模型并在界面自由调教 System Prompt；配备双向情绪能量曲线与绿旗/红旗边界体检。
- **隐私与大容量存储架构**：内置 SHA-256 本地访问锁与双击 `Esc` 老板键伪装；默认采用浏览器 `IndexedDB` 存储（导出 JSON 备份自动剔除密钥），支持一键配置 **Supabase** 多端云同步（建表脚本见 [`docs/supabase_schema.sql`](docs/supabase_schema.sql)）。

## 目录结构

```text
.
├── index.html                        # 零构建单页前端主应用（UI + 5 大 Agent + IndexedDB/Supabase 适配层）
├── api/                              # Vercel Serverless Functions 代理层
│   ├── chat.js                       # /api/chat 多模态与文本大模型转发代理（隐藏 API Key + 口令校验）
│   └── trends.js                     # /api/trends 每日热点聚合接口（对接 DailyHotApi）
├── functions/api/                    # Cloudflare Pages Functions 边缘代理层（同上）
│   ├── chat.js
│   └── trends.js
├── docs/
│   ├── DESIGN.md                     # 系统架构、专家评审与业务闭环设计文档
│   └── supabase_schema.sql           # Supabase 多端云同步建表与 RLS 脚本
├── .github/workflows/
│   └── deploy-pages.yml              # GitHub Pages 自动化部署工作流
├── vercel.json                       # Vercel 路由重写配置
└── .env.example                      # Serverless 环境变量示例
```

## 部署指南

1. **GitHub Pages（纯静态零成本部署）**：
   推送代码至 `main` 分支后，仓库 `Settings → Pages` 将 Source 设为 `GitHub Actions`，由 `.github/workflows/deploy-pages.yml` 自动构建发布。
2. **Cloudflare Pages / Vercel（开启服务端代理）**：
   导入本仓库并在平台环境变量中按 `.env.example` 配置 `LLM_API_KEY`、`LLM_API_URL`、`LLM_MODEL`（及可选 `ACCESS_PASSCODE`、`DAILY_HOT_API_URL`），即可原生启用 `/api/chat` 与 `/api/trends`。
