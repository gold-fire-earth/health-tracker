# Health Tracker · 日课

个人的饮食、运动与体重记录工具。一天一页，记下来就成立；手机记录，桌面看周报。

> 部署目标：`health.wayne-apps.online`，作为 WayneApps 门户下的一个工具。账号由门户统一登录，本项目不做注册与登录页。

## 技术栈

| 层 | 选型 | 说明 |
|---|---|---|
| 框架 | React 18 + TypeScript | 组件化、类型安全 |
| 构建 | Vite 5 | 秒级冷启动、HMR |
| 样式 | 自定义 CSS 设计系统 + Tailwind 3 | 绿白纸页／墨绿建议卡／暖橙动作，宋体数字 |
| 状态 | Zustand | 轻量无 Provider |
| 数据 | Dexie.js / IndexedDB | 浏览器本地，离线可用 |
| 图表 | 手写 SVG | 不引图表库（包体从 690 KB 降到 334 KB） |
| PWA | vite-plugin-pwa | 预缓存 + 导航回退 |
| 测试 | Vitest 2 | 核心算法与备份校验单元测试 |

## 页面

| 页面 | 做什么 |
|---|---|
| 今日 | 一句建议 + 今日账页 + 宏量与日结；建议来自蛋白缺口与剩余热量 |
| 记录 | 这一天的账：四餐、运动、体重；行内改份量、一键复制昨日同餐、删除可撤销 |
| 趋势 | 支持「周（7天）/ 月（30天）」切换：跨页周报、30 天打卡日历、体重折线与结论 |
| 食物库 | 193 条可追溯中国高频食谱（TFND + USDA）+ 自建；分类筛选与编辑 |
| 我 | 身体数据、活动水平、目标；每日预算与 JSON/CSV 导出备份 |

## 关键交互（重新设计过的部分）

- **建议卡**：先给结论（还差多少蛋白），再给三样真实食物，一个主按钮整组加入当前餐段；「换一组」在规则内换组合。
- **行内改份量**：点一行展开步进器，即时保存，不弹窗、不跳页。
- **删除可撤销**：饮食与运动删除后底部出现 6 秒撤销条。
- **批量记录**：食物库支持多选后一次入餐；搜索全量检索本地库并支持 OpenFoodFacts 联网结果（可选）。
- **门户账号**：页头显示门户身份，没有登录表单；登录态来自 `https://id.wayne-apps.online/api/session`（`credentials: include`），未登录整页跳转门户登录后回到当前地址，离线时沿用 `localStorage` 缓存的身份。
- **响应式**：手机底部四字导航，桌面顶部横向导航 + 右侧边注栏。

## 数据层

6 张表（DB v3）：`recipes`、`foodLogs`、`activityLogs`、`weightLogs`、`userProfile`、`dailyTargets`。
`foodLogs` 存记录时快照（份数、热量、三大宏量），食谱被删记录不丢；`weightLogs` 同一天只留一条。

### TDEE 模型

Mifflin-St Jeor：`BMR = 10w + 6.25h − 5age + (男 5 / 女 −161)`，乘以活动系数（1.2 / 1.375 / 1.55 / 1.725 / 1.9），再按目标 −500 / ±0 / +300 kcal 调整（不低于 1200 kcal）。蛋白按体重计算（减脂 2.0 / 保持 1.6 / 增肌 1.8 g/kg，且不超过总热量 35%），脂肪占 30%，其余分配碳水。

## 食物数据

内置 193 条食谱（数据版本 v4，覆盖中式早餐、外卖快餐、家常菜、面粉、火锅、咖啡茶饮与零食），按 11 类组织。单一食物用 **台湾食藥署 TFND**（83 条，OGDL 1.0），混合菜品按「食材克数 × USDA SR Legacy 每 100 g」（110 条，公有领域）计算；每条都记录了来源编号与食材清单。

- 方法、许可、限制与重新生成：见 [doc/food-data.md](doc/food-data.md)
- 内置数据版本变化时，应用启动会整批替换预设；自建条目不受影响
- 联网搜索（OpenFoodFacts）只作为补录入口，不作为营养来源

## 开发

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest 核心算法与备份单测
npm run build    # dist/
npm run preview
```

开发模式下访问 `/?seed=1` 会写入一份示例数据（仅 DEV 生效，生产构建会移除）。清空数据：浏览器开发者工具 → Application → IndexedDB → 删掉 `HealthTrackerDB`。

## 部署

- 产物是纯静态文件，放在任意静态服务器即可；`base` 保持相对路径，子路径或子域名都能跑。
- 目标地址 `health.wayne-apps.online`，由门户共享网关托管；前端只读取门户登录态，不做自己的鉴权。
- 数据默认留在本机 IndexedDB；换域名会读不到老数据，迁移前先「我 → 导出 JSON」。

## 目录

```
src/
├── components/   Sheet / FoodSelector / ActivitySheet / CoachCard / WeightSpark / DishThumb
├── data/         193 条内置食谱（TFND + USDA v4）、13 种运动
├── db/           Dexie 定义与迁移
├── dev/          开发用示例数据（?seed=1）
├── pages/        Dashboard / FoodLog / Trends / Recipes / Settings
├── stores/       Zustand：食谱、饮食、运动、体重、目标、云同步
├── utils/        tdee / date / backup / csv / stats / suggest / foodMeta / aiEstimate / sync / portalAuth（含 __tests__ 单测）
├── App.tsx       顶部导航 + 手机底部导航
└── index.css     设计系统（纸白／墨／朱、册页、建议卡、面板）
```

## 设计来源

方向来自「02 日课」：时间栏、点线引导、行内编辑、跨页周报；建议卡来自「03 下一步」：一句判断 + 三样食物 + 一个动作。三方向的对比页与过程记录在 `design-demos/`。

## 后续

- [x] 界面里的菜品视觉与份量提示（11 类日课风 SVG 徽标、烹饪方式/份量参照与自建菜品配图）
- [x] 门户账号登录态（读取 id.wayne-apps.online/api/session）
- [ ] 云端同步服务端接入（前端 `SyncAdapter` 协议与设置页状态卡已就绪，待服务端 `/api/sync` 上线）
- [ ] 自然语言 AI 热量估算服务端接入（前端入口、接口适配层与本地口语解析兜底已就绪，待服务端 `/api/ai/estimate-meal` 上线）
