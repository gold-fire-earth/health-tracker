# 食物与营养数据

## 现在用的是什么

两个来源，按食物类型分工：

| 来源 | 用于 | 许可 | 下载 |
|---|---|---|---|
| **食品營養成分資料庫（TFND）** · 衛生福利部食品藥物管理署 | 单一食材与可直接测量的食物：水果、蔬菜、乳品、蛋、豆腐、豆浆、水饺、馒头、吐司、饮料、零食等 **83 条** | 政府資料開放授權條款第 1 版（OGDL 1.0），使用须标示来源 | https://data.fda.gov.tw/ |
| **USDA FoodData Central · SR Legacy**（2018-04） | 混合菜品、快餐、火锅与家常菜的食材值，按克数加权计算 **110 条** | 美国政府作品，公有领域 | https://fdc.nal.usda.gov/download-datasets.html |

数据版本 4（2026-12-18），共 **193 条** 内置食谱。TFND 条目直接取每 100 g 值；其余菜品由食材克数计算。

> 引用格式（TFND）：資料來源：衛生福利部食品藥物管理署「食品營養成分資料庫」。

## 计算方式

1. **单一食物**：TFND 每 100 g 值 × 份量克数。
2. **菜品**：\`dishes.json\` 写清配料与克数（生重），食材值取自 USDA SR Legacy，按克数加权求和，再反推每 100 g。
3. **单位**：固体按 g；牛奶、豆浆、可乐、橙汁、啤酒按 ml（1 ml ≈ 1 g）。
4. **水**：带汤水的菜把水计入总重（0 kcal），避免每 100 g 被凭空稀释。

> 例：番茄炒蛋 = 番茄 180 g + 鸡蛋 100 g + 大豆油 8 g，每份 288 g / 246 kcal，每 100 g 85 kcal。

## 为什么是「TFND 单品 + USDA 组合」

- TFND 有实测的中式单品（白饅頭、水餃、豆漿、傳統豆腐、水果蔬菜），比二手组合更可信；
- TFND 没有「番茄炒蛋」「宫保鸡丁」这类混合菜，强行用单品拼会引入更多假设，所以这类保留「食材 × 克数」并标明是编辑配比；
- 《中国食物成分表（第 6 版）》是出版物，无开放数据集；中国疾控营养所站点在当前网络仍不可达（Clash 代理下也是 000）。

## 已知限制

- 混合菜品的配比是编辑设定，不是实验室实测；用油量、勾芡、糖色未建模。
- 食材按生重计；TFND 条目按其原始样态（生/熟）记录。
- **白飯、糙米飯没有切到 TFND**：其每 100 g 熱量（183 kcal）与常见成分表（约 116–130 kcal）差异较大，待人工核对后再决定。
- **虾仁没有切到 TFND**：草蝦仁条目 44 kcal/100 g、钠 431 mg，判断为熟制/复水样态，与「生虾仁」不一致，保留 USDA。
- 饮品按 1 ml ≈ 1 g；浓缩还原果汁与鲜榨有差异。

## 重新生成

\`\`\`bash
# USDA SR Legacy
curl -L "https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip" -o .data-src/usda_sr.zip
unzip -o .data-src/usda_sr.zip -d .data-src/usda_sr

# TFND（需要能访问 data.fda.gov.tw；本机通过 Clash 7897 端口）
curl -x http://127.0.0.1:7897 -L "https://data.fda.gov.tw/data/opendata/export/20/csv" -o .data-src/tfnd.zip
unzip -o .data-src/tfnd.zip -d .data-src/tfnd

# 生成
<bundled-python> scripts/food-data/build.py
# 输出：src/data/presetRecipes.ts、src/data/foodSources.ts、build-report.json
\`\`\`

改配比编辑 \`dishes.json\`；改食材绑定编辑 \`ingredients.json\`；切换某条到 TFND 时在菜里加 \`"tfnd": "整合編號"\`。版本号在 \`build.py\` 顶部，改版本后应用启动时会整批替换旧预设（自建条目保留）。

## 下一步

- 人工核对白飯/糙米飯的 TFND 数值，决定是否切换；
- 给食材补「可食部」「常见份量」；
- 记录烹饪方式（蒸/炒/炸）对吸油量的影响；
- 等网络允许时补充《中国食物成分表》数据，替换差异较大的条目。
