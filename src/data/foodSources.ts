export const FOOD_DATA = {
  "version": 3,
  "updatedAt": "2026-12-02",
  "sources": [
    {
      "id": "usda",
      "name": "USDA FoodData Central",
      "dataset": "SR Legacy",
      "released": "2018-04",
      "url": "https://fdc.nal.usda.gov/download-datasets.html",
      "license": "Public domain（美国政府作品）",
      "usedFor": "混合菜品的食材每 100 g 值"
    },
    {
      "id": "tfnd",
      "name": "食品營養成分資料庫（TFND）",
      "dataset": "衛生福利部食品藥物管理署",
      "released": "2025-10",
      "url": "https://data.fda.gov.tw/",
      "license": "政府資料開放授權條款第 1 版（OGDL 1.0），使用時須標示來源",
      "usedFor": "单一食材、可直接测量的食物（水果、蔬菜、乳品、蛋、豆腐、水餃、飲料等）"
    }
  ],
  "method": "TFND 条目直接取每 100 g 值；其余菜品按食材克数加权，食材值来自 USDA SR Legacy。",
  "limitations": [
    "混合菜品的配比是编辑设定，不是实验室实测；烹饪损失与吸油量未建模。",
    "食材按生重计；TFND 条目按其原始样态（生/熟）记录。",
    "白飯、糙米飯未切换到 TFND：其每 100 g 熱量（183/…) 与常见食物成分表差异较大，待人工核对。",
    "飲品按 1 ml ≈ 1 g 处理。"
  ]
} as const;
