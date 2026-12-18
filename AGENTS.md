# AGENTS.md — Health Tracker · 日课

个人饮食、运动与体重记录 PWA（React 18 + TypeScript + Vite 5 + Tailwind 3 + Zustand + Dexie.js），目标部署于 `health.wayne-apps.online`（WayneApps 门户工具）。

## 不可动摇的红线

1. **数据兼容**：`HealthTrackerDB`（Dexie v3，6 张表：`recipes` / `foodLogs` / `activityLogs` / `weightLogs` / `userProfile` / `dailyTargets`）与 JSON 备份 v1/v2 导入导出格式必须向后兼容；`foodLogs` 存快照值，删食谱不可影响历史记录。
2. **纯静态与离线能力**：保持 `vite.config.ts` 的 `base: './'` 相对路径与 `vite-plugin-pwa` 预缓存，不引入重型图表库（保持手写 SVG）。
3. **账号边界**：账号登录由 WayneApps 门户承担，本项目不做独立注册与登录页。
4. **视觉基线**：「日课」纸页体系（绿白纸页、墨绿建议卡、暖橙动作）已定版，非 UI 改版任务不随意改动 `src/index.css` 设计 token。

## 常用命令

```bash
# 本机 macOS 优先确保使用 Node 22
PATH="/opt/homebrew/opt/node@22/bin:$PATH" npm run dev
PATH="/opt/homebrew/opt/node@22/bin:$PATH" npm test
PATH="/opt/homebrew/opt/node@22/bin:$PATH" npm run build
```

## 目录速览

- `src/db/database.ts`：Dexie v3 表结构与类型定义
- `src/stores/`：5 个独立 Zustand store（`recipeStore` / `foodLogStore` / `activityLogStore` / `weightLogStore` / `goalStore`）
- `src/utils/`：核心纯函数（`tdee.ts` / `suggest.ts` / `stats.ts` / `date.ts` / `backup.ts` / `csv.ts`）与 `src/utils/__tests__/` 单测
- `src/data/`：TFND + USDA 双来源 193 条内置食谱（v4：TFND 83 + USDA 110，`PRESET_DATA_VERSION` 控制升级）与 13 种预设运动
- `src/pages/`：5 个 Tab 页（`Dashboard` / `FoodLog` / `Trends` / `Recipes` / `Settings`）
- `obsidian-notes/`：4 篇精简项目文档（`项目概览.md` / `技术架构.md` / `开发指南.md` / `踩坑记录.md`）

## 修改约束

- 所有日期键必须走 `src/utils/date.ts`（本地时区 `YYYY-MM-DD`），禁止使用 `toISOString().slice(0, 10)`。
- 备份导入（`Settings.tsx`）覆盖 IndexedDB 后必须同步 reload 全部 5 个 Zustand store。
- 提交前必须运行 `npm test` 与 `npm run build` 并确认零报错。
