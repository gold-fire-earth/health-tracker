import type { Recipe } from '../db/database';

/**
 * 内置食谱（数据版本 4，2026-12-18）：
 * - 单一食材/可直接测量的食物：食品營養成分資料庫 TFND（台灣食藥署）
 * - 混合菜品：食材克数 × USDA FoodData Central SR Legacy
 * 生成脚本 scripts/food-data/build.py；说明见 doc/food-data.md。
 */
export const PRESET_DATA_VERSION = 4;

const presetRecipes: Omit<Recipe, 'id'>[] = [
  {
    "name": "冰美式咖啡（无糖）",
    "mealType": "breakfast",
    "category": "beverage",
    "servingSize": 350.0,
    "servingUnit": "ml",
    "calories": 7,
    "protein": 0.7,
    "carbs": 1.1,
    "fat": 0.4,
    "isPreset": true,
    "per100": {
      "calories": 2,
      "protein": 0.2,
      "carbs": 0.3,
      "fat": 0.1,
      "fiber": 0.0,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0700101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "美式咖啡(無糖)",
        "grams": 350
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "拿铁咖啡（无糖）",
    "mealType": "breakfast",
    "category": "beverage",
    "servingSize": 350.0,
    "servingUnit": "ml",
    "calories": 151,
    "protein": 10.5,
    "carbs": 11.9,
    "fat": 7.0,
    "isPreset": true,
    "per100": {
      "calories": 43,
      "protein": 3.0,
      "carbs": 3.4,
      "fat": 2.0,
      "fiber": 0.0,
      "sodium": 28
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0700301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "拿鐵咖啡(無糖)",
        "grams": 350
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "燕麦奶（250 ml）",
    "mealType": "breakfast",
    "category": "beverage",
    "servingSize": 250.0,
    "servingUnit": "ml",
    "calories": 110,
    "protein": 2.5,
    "carbs": 20.3,
    "fat": 2.0,
    "isPreset": true,
    "per100": {
      "calories": 44,
      "protein": 1.0,
      "carbs": 8.1,
      "fat": 0.8,
      "fiber": 1.1,
      "sodium": 14
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R1500101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "燕麥奶",
        "grams": 250
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "燕麦拿铁（无糖）",
    "mealType": "breakfast",
    "category": "beverage",
    "servingSize": 350.0,
    "servingUnit": "ml",
    "calories": 77,
    "protein": 2.8,
    "carbs": 13.5,
    "fat": 1.3,
    "isPreset": true,
    "per100": {
      "calories": 22,
      "protein": 0.8,
      "carbs": 3.9,
      "fat": 0.4,
      "fiber": 0.6,
      "sodium": 1
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171890,
        173904
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "黑咖啡",
        "grams": 150
      },
      {
        "name": "燕麦片",
        "grams": 20
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "牛奶",
    "mealType": "breakfast",
    "category": "beverage",
    "servingSize": 250.0,
    "servingUnit": "ml",
    "calories": 158,
    "protein": 8.0,
    "carbs": 11.5,
    "fat": 9.0,
    "isPreset": true,
    "per100": {
      "calories": 63,
      "protein": 3.2,
      "carbs": 4.6,
      "fat": 3.6,
      "fiber": 0.0,
      "sodium": 36
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "L0102103"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "全脂鮮乳(6月取樣)",
        "grams": 250
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "豆浆",
    "mealType": "breakfast",
    "category": "beverage",
    "servingSize": 250.0,
    "servingUnit": "ml",
    "calories": 150,
    "protein": 8.0,
    "carbs": 22.5,
    "fat": 3.3,
    "isPreset": true,
    "per100": {
      "calories": 60,
      "protein": 3.2,
      "carbs": 9.0,
      "fat": 1.3,
      "fiber": 2.1,
      "sodium": 36
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R5000101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "豆漿",
        "grams": 250
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "卤蛋（1 个）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 55.0,
    "servingUnit": "g",
    "calories": 98,
    "protein": 9.1,
    "carbs": 1.7,
    "fat": 6.1,
    "isPreset": true,
    "per100": {
      "calories": 178,
      "protein": 16.6,
      "carbs": 3.1,
      "fat": 11.1,
      "fiber": 0.0,
      "sodium": 1278
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "K0120102"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "雞滷蛋(現煮)",
        "grams": 55
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "小笼包（6 个）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 363,
    "protein": 14.4,
    "carbs": 23.9,
    "fat": 23.3,
    "isPreset": true,
    "per100": {
      "calories": 242,
      "protein": 9.6,
      "carbs": 15.9,
      "fat": 15.5,
      "fiber": 1.2,
      "sodium": 248
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2301101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "小籠包",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "小米粥",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 320.0,
    "servingUnit": "g",
    "calories": 143,
    "protein": 4.2,
    "carbs": 28.4,
    "fat": 1.2,
    "isPreset": true,
    "per100": {
      "calories": 45,
      "protein": 1.3,
      "carbs": 8.9,
      "fat": 0.4,
      "fiber": 0.5,
      "sodium": 1
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168871
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "熟小米",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "广式猪肉肠粉",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 270.0,
    "servingUnit": "g",
    "calories": 314,
    "protein": 18.2,
    "carbs": 37.6,
    "fat": 9.6,
    "isPreset": true,
    "per100": {
      "calories": 116,
      "protein": 6.7,
      "carbs": 13.9,
      "fat": 3.6,
      "fiber": 0.7,
      "sodium": 245
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168914,
        169248,
        171287,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "米粉（煮）",
        "grams": 150
      },
      {
        "name": "猪瘦肉",
        "grams": 45
      },
      {
        "name": "鸡蛋",
        "grams": 30
      },
      {
        "name": "生菜",
        "grams": 30
      },
      {
        "name": "酱油",
        "grams": 10
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "广式萝卜糕（2 块）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 133,
    "protein": 2.6,
    "carbs": 24.5,
    "fat": 2.8,
    "isPreset": true,
    "per100": {
      "calories": 111,
      "protein": 2.2,
      "carbs": 20.4,
      "fat": 2.3,
      "fiber": 0.9,
      "sodium": 251
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q0100401"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷藏廣式蘿蔔糕",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "手抓饼（加蛋生菜）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 191.0,
    "servingUnit": "g",
    "calories": 507,
    "protein": 14.7,
    "carbs": 62.0,
    "fat": 21.6,
    "isPreset": true,
    "per100": {
      "calories": 265,
      "protein": 7.7,
      "carbs": 32.5,
      "fat": 11.3,
      "fiber": 1.3,
      "sodium": 39
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168894,
        169248,
        171287,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面粉（中筋）",
        "grams": 80
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "生菜",
        "grams": 20
      },
      {
        "name": "大豆油",
        "grams": 16
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "水煎包（2 个）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 199,
    "protein": 5.2,
    "carbs": 30.2,
    "fat": 6.5,
    "isPreset": true,
    "per100": {
      "calories": 166,
      "protein": 4.3,
      "carbs": 25.2,
      "fat": 5.4,
      "fiber": 2.0,
      "sodium": 310
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2800301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "水煎包",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "水煮蛋",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 139,
    "protein": 12.9,
    "carbs": 1.3,
    "fat": 9.2,
    "isPreset": true,
    "per100": {
      "calories": 139,
      "protein": 12.9,
      "carbs": 1.3,
      "fat": 9.2,
      "fiber": 0.0,
      "sodium": 129
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "K0100101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "雞蛋(白殼)",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "油条（1 根）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 60.0,
    "servingUnit": "g",
    "calories": 331,
    "protein": 6.1,
    "carbs": 22.4,
    "fat": 24.1,
    "isPreset": true,
    "per100": {
      "calories": 551,
      "protein": 10.1,
      "carbs": 37.3,
      "fat": 40.2,
      "fiber": 1.6,
      "sodium": 341
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R3000101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "油條",
        "grams": 60
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火腿蛋三明治",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 330,
    "protein": 13.1,
    "carbs": 33.8,
    "fat": 15.8,
    "isPreset": true,
    "per100": {
      "calories": 275,
      "protein": 10.9,
      "carbs": 28.2,
      "fat": 13.2,
      "fiber": 1.3,
      "sodium": 426
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2500101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "火腿蛋三明治",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "烧饼（1 个）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 258,
    "protein": 7.3,
    "carbs": 40.9,
    "fat": 7.3,
    "isPreset": true,
    "per100": {
      "calories": 323,
      "protein": 9.1,
      "carbs": 51.1,
      "fat": 9.1,
      "fiber": 1.2,
      "sodium": 458
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2700401"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "燒餅",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "煎蛋",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 55.0,
    "servingUnit": "g",
    "calories": 116,
    "protein": 6.3,
    "carbs": 0.4,
    "fat": 9.8,
    "isPreset": true,
    "per100": {
      "calories": 210,
      "protein": 11.4,
      "carbs": 0.7,
      "fat": 17.7,
      "fiber": 0.0,
      "sodium": 129
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171287,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "煎饼果子（加蛋薄脆）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 215.0,
    "servingUnit": "g",
    "calories": 458,
    "protein": 14.9,
    "carbs": 58.7,
    "fat": 17.6,
    "isPreset": true,
    "per100": {
      "calories": 213,
      "protein": 6.9,
      "carbs": 27.3,
      "fat": 8.2,
      "fiber": 1.1,
      "sodium": 239
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168894,
        169248,
        171287,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面粉（中筋）",
        "grams": 75
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "生菜",
        "grams": 25
      },
      {
        "name": "大豆油",
        "grams": 12
      },
      {
        "name": "酱油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "燕麦粥",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 240.0,
    "servingUnit": "g",
    "calories": 274,
    "protein": 11.6,
    "carbs": 36.7,
    "fat": 9.1,
    "isPreset": true,
    "per100": {
      "calories": 114,
      "protein": 4.8,
      "carbs": 15.3,
      "fat": 3.8,
      "fiber": 1.7,
      "sodium": 37
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171265,
        173904
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "燕麦片",
        "grams": 40
      },
      {
        "name": "牛奶",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "皮蛋瘦肉粥",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 425.0,
    "servingUnit": "g",
    "calories": 263,
    "protein": 18.4,
    "carbs": 34.4,
    "fat": 5.1,
    "isPreset": true,
    "per100": {
      "calories": 62,
      "protein": 4.3,
      "carbs": 8.1,
      "fat": 1.2,
      "fiber": 0.1,
      "sodium": 21
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168878,
        170005,
        171287
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 120
      },
      {
        "name": "猪瘦肉",
        "grams": 45
      },
      {
        "name": "鸡蛋",
        "grams": 35
      },
      {
        "name": "小葱",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "糯米饭团（1 个）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 160.0,
    "servingUnit": "g",
    "calories": 536,
    "protein": 9.4,
    "carbs": 61.3,
    "fat": 28.2,
    "isPreset": true,
    "per100": {
      "calories": 335,
      "protein": 5.9,
      "carbs": 38.3,
      "fat": 17.6,
      "fiber": 1.1,
      "sodium": 393
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R0300201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "糯米飯糰",
        "grams": 160
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "素包子",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 147.0,
    "servingUnit": "g",
    "calories": 244,
    "protein": 6.8,
    "carbs": 47.4,
    "fat": 2.7,
    "isPreset": true,
    "per100": {
      "calories": 166,
      "protein": 4.6,
      "carbs": 32.2,
      "fat": 1.8,
      "fiber": 1.5,
      "sodium": 4
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168894,
        169979,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面粉（中筋）",
        "grams": 60
      },
      {
        "name": "大白菜",
        "grams": 50
      },
      {
        "name": "大豆油",
        "grams": 2
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "肉包子",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 142.0,
    "servingUnit": "g",
    "calories": 369,
    "protein": 8.8,
    "carbs": 46.4,
    "fat": 15.9,
    "isPreset": true,
    "per100": {
      "calories": 260,
      "protein": 6.2,
      "carbs": 32.7,
      "fat": 11.2,
      "fiber": 1.3,
      "sodium": 8
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167812,
        168894,
        169979,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面粉（中筋）",
        "grams": 60
      },
      {
        "name": "猪五花肉",
        "grams": 25
      },
      {
        "name": "大白菜",
        "grams": 20
      },
      {
        "name": "大豆油",
        "grams": 2
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "茶叶蛋（1 个）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 55.0,
    "servingUnit": "g",
    "calories": 81,
    "protein": 7.4,
    "carbs": 1.9,
    "fat": 4.8,
    "isPreset": true,
    "per100": {
      "calories": 147,
      "protein": 13.5,
      "carbs": 3.5,
      "fat": 8.7,
      "fiber": 0.0,
      "sodium": 430
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "K0112101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "茶葉蛋(市售)",
        "grams": 55
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "葱油饼（1 张）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 305,
    "protein": 8.3,
    "carbs": 46.9,
    "fat": 9.3,
    "isPreset": true,
    "per100": {
      "calories": 305,
      "protein": 8.3,
      "carbs": 46.9,
      "fat": 9.3,
      "fiber": 2.4,
      "sodium": 257
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2700101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "蔥油餅",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "豆腐脑（无糖豆花）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 250.0,
    "servingUnit": "g",
    "calories": 98,
    "protein": 8.0,
    "carbs": 5.3,
    "fat": 4.8,
    "isPreset": true,
    "per100": {
      "calories": 39,
      "protein": 3.2,
      "carbs": 2.1,
      "fat": 1.9,
      "fiber": 0.6,
      "sodium": 22
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q2104201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "傳統豆花(未加糖)",
        "grams": 250
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "鸡蛋灌饼",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 197.0,
    "servingUnit": "g",
    "calories": 454,
    "protein": 14.3,
    "carbs": 58.3,
    "fat": 17.5,
    "isPreset": true,
    "per100": {
      "calories": 230,
      "protein": 7.2,
      "carbs": 29.6,
      "fat": 8.9,
      "fiber": 1.2,
      "sodium": 38
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168894,
        169248,
        171287,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面粉（中筋）",
        "grams": 75
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "生菜",
        "grams": 25
      },
      {
        "name": "大豆油",
        "grams": 12
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "鸡蛋羹（蒸蛋）",
    "mealType": "breakfast",
    "category": "breakfast",
    "servingSize": 226.0,
    "servingUnit": "g",
    "calories": 163,
    "protein": 12.9,
    "carbs": 0.9,
    "fat": 11.5,
    "isPreset": true,
    "per100": {
      "calories": 72,
      "protein": 5.7,
      "carbs": 0.4,
      "fat": 5.1,
      "fiber": 0.0,
      "sodium": 160
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171016,
        171287,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡蛋",
        "grams": 100
      },
      {
        "name": "酱油",
        "grams": 4
      },
      {
        "name": "香油",
        "grams": 2
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "馄饨",
    "mealType": "breakfast",
    "category": "home-cooking",
    "servingSize": 243.0,
    "servingUnit": "g",
    "calories": 258,
    "protein": 14.7,
    "carbs": 38.2,
    "fat": 4.7,
    "isPreset": true,
    "per100": {
      "calories": 106,
      "protein": 6.0,
      "carbs": 15.7,
      "fat": 1.9,
      "fiber": 0.6,
      "sodium": 15
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168894,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面粉（中筋）",
        "grams": 50
      },
      {
        "name": "猪瘦肉",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 3
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "低脂奶酪片（2 片）",
    "mealType": "breakfast",
    "category": "packaged",
    "servingSize": 36.0,
    "servingUnit": "g",
    "calories": 145,
    "protein": 8.2,
    "carbs": 1.2,
    "fat": 12.0,
    "isPreset": true,
    "per100": {
      "calories": 403,
      "protein": 22.9,
      "carbs": 3.4,
      "fat": 33.3,
      "fiber": 0.0,
      "sodium": 653
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        173414
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "切达奶酪",
        "grams": 36
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "便利店三角饭团",
    "mealType": "breakfast",
    "category": "packaged",
    "servingSize": 110.0,
    "servingUnit": "g",
    "calories": 241,
    "protein": 6.4,
    "carbs": 40.3,
    "fat": 6.1,
    "isPreset": true,
    "per100": {
      "calories": 219,
      "protein": 5.8,
      "carbs": 36.6,
      "fat": 5.5,
      "fiber": 1.9,
      "sodium": 224
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R0300101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "三角飯糰(肉鬆)",
        "grams": 110
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "全麦面包（2 片）",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 234,
    "protein": 8.0,
    "carbs": 39.4,
    "fat": 4.9,
    "isPreset": true,
    "per100": {
      "calories": 292,
      "protein": 10.0,
      "carbs": 49.2,
      "fat": 6.1,
      "fiber": 4.2,
      "sodium": 355
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q1000201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "土司(含全穀粉)",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "玉米",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 144,
    "protein": 5.1,
    "carbs": 31.5,
    "fat": 2.3,
    "isPreset": true,
    "per100": {
      "calories": 96,
      "protein": 3.4,
      "carbs": 21.0,
      "fat": 1.5,
      "fiber": 2.4,
      "sodium": 1
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169999
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "玉米（煮）",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "白吐司（2 片）",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 70.0,
    "servingUnit": "g",
    "calories": 202,
    "protein": 6.7,
    "carbs": 34.0,
    "fat": 4.4,
    "isPreset": true,
    "per100": {
      "calories": 289,
      "protein": 9.5,
      "carbs": 48.6,
      "fat": 6.3,
      "fiber": 3.0,
      "sodium": 443
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q1000101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "土司",
        "grams": 70
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "白粥",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 330.0,
    "servingUnit": "g",
    "calories": 39,
    "protein": 0.8,
    "carbs": 8.5,
    "fat": 0.1,
    "isPreset": true,
    "per100": {
      "calories": 12,
      "protein": 0.2,
      "carbs": 2.6,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 0
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 30
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "红薯",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 180,
    "protein": 4.0,
    "carbs": 41.4,
    "fat": 0.3,
    "isPreset": true,
    "per100": {
      "calories": 90,
      "protein": 2.0,
      "carbs": 20.7,
      "fat": 0.2,
      "fiber": 3.3,
      "sodium": 36
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168483
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "红薯（烤）",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "芋头馒头（1 个）",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 155,
    "protein": 5.7,
    "carbs": 31.5,
    "fat": 0.6,
    "isPreset": true,
    "per100": {
      "calories": 155,
      "protein": 5.7,
      "carbs": 31.5,
      "fat": 0.6,
      "fiber": 2.2,
      "sodium": 71
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2400301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "芋頭饅頭",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "馒头",
    "mealType": "breakfast",
    "category": "staple",
    "servingSize": 148.0,
    "servingUnit": "g",
    "calories": 367,
    "protein": 12.0,
    "carbs": 75.9,
    "fat": 1.8,
    "isPreset": true,
    "per100": {
      "calories": 248,
      "protein": 8.1,
      "carbs": 51.3,
      "fat": 1.2,
      "fiber": 1.1,
      "sodium": 182
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2400201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "白饅頭",
        "grams": 148
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "三文鱼牛油果波奇碗",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 408.0,
    "servingUnit": "g",
    "calories": 549,
    "protein": 31.5,
    "carbs": 49.3,
    "fat": 25.9,
    "isPreset": true,
    "per100": {
      "calories": 134,
      "protein": 7.7,
      "carbs": 12.1,
      "fat": 6.3,
      "fiber": 2.2,
      "sodium": 126
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168409,
        168411,
        169704,
        171705,
        174277,
        175167
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "糙米饭",
        "grams": 150
      },
      {
        "name": "三文鱼",
        "grams": 100
      },
      {
        "name": "牛油果",
        "grams": 60
      },
      {
        "name": "毛豆",
        "grams": 40
      },
      {
        "name": "黄瓜",
        "grams": 50
      },
      {
        "name": "酱油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "日式咖喱鸡肉饭",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 590.0,
    "servingUnit": "g",
    "calories": 596,
    "protein": 30.6,
    "carbs": 85.6,
    "fat": 13.5,
    "isPreset": true,
    "per100": {
      "calories": 101,
      "protein": 5.2,
      "carbs": 14.5,
      "fat": 2.3,
      "fiber": 0.7,
      "sodium": 14
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878,
        170000,
        170393,
        170440,
        171077,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 220
      },
      {
        "name": "鸡胸肉",
        "grams": 100
      },
      {
        "name": "土豆（煮）",
        "grams": 80
      },
      {
        "name": "胡萝卜",
        "grams": 40
      },
      {
        "name": "洋葱",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "板烧鸡腿堡",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 213.0,
    "servingUnit": "g",
    "calories": 394,
    "protein": 28.0,
    "carbs": 35.3,
    "fat": 14.9,
    "isPreset": true,
    "per100": {
      "calories": 185,
      "protein": 13.2,
      "carbs": 16.6,
      "fat": 7.0,
      "fiber": 1.0,
      "sodium": 211
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169248,
        171411,
        173627,
        174924
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白吐司",
        "grams": 70
      },
      {
        "name": "鸡腿肉",
        "grams": 110
      },
      {
        "name": "生菜",
        "grams": 25
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "汉堡",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 110.0,
    "servingUnit": "g",
    "calories": 327,
    "protein": 18.2,
    "carbs": 34.7,
    "fat": 13.2,
    "isPreset": true,
    "per100": {
      "calories": 297,
      "protein": 16.5,
      "carbs": 31.5,
      "fat": 12.0,
      "fiber": 1.7,
      "sodium": 331
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170693
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "汉堡",
        "grams": 110
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "沙县卤鸡腿饭（含饭）",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 540.0,
    "servingUnit": "g",
    "calories": 600,
    "protein": 48.6,
    "carbs": 65.7,
    "fat": 14.8,
    "isPreset": true,
    "per100": {
      "calories": 111,
      "protein": 9.0,
      "carbs": 12.2,
      "fat": 2.7,
      "fiber": 0.5,
      "sodium": 151
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878,
        170390,
        171287,
        172475,
        173627,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 220
      },
      {
        "name": "鸡腿肉",
        "grams": 140
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "小油菜",
        "grams": 80
      },
      {
        "name": "北豆腐",
        "grams": 40
      },
      {
        "name": "酱油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "沙县花生酱拌面",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 234.0,
    "servingUnit": "g",
    "calories": 446,
    "protein": 15.4,
    "carbs": 54.8,
    "fat": 19.4,
    "isPreset": true,
    "per100": {
      "calories": 190,
      "protein": 6.6,
      "carbs": 23.4,
      "fat": 8.3,
      "fiber": 1.6,
      "sodium": 232
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169732,
        171411,
        172459,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 200
      },
      {
        "name": "花生酱",
        "grams": 22
      },
      {
        "name": "酱油",
        "grams": 8
      },
      {
        "name": "大豆油",
        "grams": 4
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "照烧鸡排饭（含饭）",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 446.0,
    "servingUnit": "g",
    "calories": 583,
    "protein": 35.9,
    "carbs": 74.4,
    "fat": 14.7,
    "isPreset": true,
    "per100": {
      "calories": 131,
      "protein": 8.1,
      "carbs": 16.7,
      "fat": 3.3,
      "fiber": 0.6,
      "sodium": 158
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878,
        169655,
        170379,
        171411,
        173627,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 220
      },
      {
        "name": "鸡腿肉",
        "grams": 140
      },
      {
        "name": "西兰花",
        "grams": 60
      },
      {
        "name": "大豆油",
        "grams": 8
      },
      {
        "name": "酱油",
        "grams": 10
      },
      {
        "name": "白砂糖",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "酸辣粉",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 457.0,
    "servingUnit": "g",
    "calories": 462,
    "protein": 4.6,
    "carbs": 67.9,
    "fat": 19.5,
    "isPreset": true,
    "per100": {
      "calories": 101,
      "protein": 1.0,
      "carbs": 14.9,
      "fat": 4.3,
      "fiber": 0.4,
      "sodium": 8
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170390,
        171411,
        172237,
        172430,
        174258
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "粉丝（干）",
        "grams": 75
      },
      {
        "name": "花生",
        "grams": 15
      },
      {
        "name": "小油菜",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 12
      },
      {
        "name": "米醋",
        "grams": 15
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "隆江猪脚饭（含饭）",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 465.0,
    "servingUnit": "g",
    "calories": 973,
    "protein": 24.5,
    "carbs": 72.0,
    "fat": 63.9,
    "isPreset": true,
    "per100": {
      "calories": 209,
      "protein": 5.3,
      "carbs": 15.5,
      "fat": 13.7,
      "fiber": 0.3,
      "sodium": 150
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167812,
        168878,
        169655,
        170390,
        171287,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 230
      },
      {
        "name": "猪五花肉",
        "grams": 110
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "小油菜",
        "grams": 60
      },
      {
        "name": "酱油",
        "grams": 10
      },
      {
        "name": "白砂糖",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "鸡胸肉轻食沙拉碗",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 476.0,
    "servingUnit": "g",
    "calories": 425,
    "protein": 40.3,
    "carbs": 32.7,
    "fat": 15.3,
    "isPreset": true,
    "per100": {
      "calories": 89,
      "protein": 8.5,
      "carbs": 6.9,
      "fat": 3.2,
      "fiber": 1.2,
      "sodium": 36
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168483,
        169248,
        169999,
        170457,
        171077,
        171287,
        171413
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡胸肉",
        "grams": 130
      },
      {
        "name": "生菜",
        "grams": 100
      },
      {
        "name": "番茄",
        "grams": 60
      },
      {
        "name": "玉米（煮）",
        "grams": 50
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "红薯（烤）",
        "grams": 80
      },
      {
        "name": "橄榄油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "黄焖鸡米饭（含饭）",
    "mealType": "lunch",
    "category": "fast-food",
    "servingSize": 602.0,
    "servingUnit": "g",
    "calories": 650,
    "protein": 38.4,
    "carbs": 78.6,
    "fat": 19.2,
    "isPreset": true,
    "per100": {
      "calories": 108,
      "protein": 6.4,
      "carbs": 13.1,
      "fat": 3.2,
      "fiber": 0.6,
      "sodium": 117
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878,
        169242,
        170427,
        170440,
        171411,
        173627,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 220
      },
      {
        "name": "鸡腿肉",
        "grams": 150
      },
      {
        "name": "香菇",
        "grams": 40
      },
      {
        "name": "土豆（煮）",
        "grams": 60
      },
      {
        "name": "青椒",
        "grams": 30
      },
      {
        "name": "大豆油",
        "grams": 12
      },
      {
        "name": "酱油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "兰州牛肉拉面",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 586.0,
    "servingUnit": "g",
    "calories": 448,
    "protein": 24.4,
    "carbs": 57.7,
    "fat": 13.4,
    "isPreset": true,
    "per100": {
      "calories": 76,
      "protein": 4.2,
      "carbs": 9.9,
      "fat": 2.3,
      "fiber": 0.6,
      "sodium": 8
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168451,
        169732,
        170005,
        171411,
        171766
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 220
      },
      {
        "name": "牛里脊",
        "grams": 60
      },
      {
        "name": "白萝卜",
        "grams": 40
      },
      {
        "name": "小葱",
        "grams": 10
      },
      {
        "name": "大豆油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "干炒牛河",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 398.0,
    "servingUnit": "g",
    "calories": 509,
    "protein": 24.5,
    "carbs": 58.1,
    "fat": 20.1,
    "isPreset": true,
    "per100": {
      "calories": 128,
      "protein": 6.2,
      "carbs": 14.6,
      "fat": 5.1,
      "fiber": 0.9,
      "sodium": 186
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168914,
        169957,
        170005,
        171411,
        171766,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "米粉（煮）",
        "grams": 220
      },
      {
        "name": "牛里脊",
        "grams": 75
      },
      {
        "name": "绿豆芽",
        "grams": 60
      },
      {
        "name": "小葱",
        "grams": 15
      },
      {
        "name": "酱油",
        "grams": 12
      },
      {
        "name": "大豆油",
        "grams": 16
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "干煸四季豆",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 210.0,
    "servingUnit": "g",
    "calories": 242,
    "protein": 8.8,
    "carbs": 11.6,
    "fat": 19.2,
    "isPreset": true,
    "per100": {
      "calories": 115,
      "protein": 4.2,
      "carbs": 5.5,
      "fat": 9.1,
      "fiber": 2.1,
      "sodium": 171
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168372,
        169961,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "豆角",
        "grams": 160
      },
      {
        "name": "猪肉馅",
        "grams": 30
      },
      {
        "name": "大豆油",
        "grams": 14
      },
      {
        "name": "酱油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "扬州炒饭",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 400.0,
    "servingUnit": "g",
    "calories": 562,
    "protein": 27.4,
    "carbs": 73.2,
    "fat": 16.6,
    "isPreset": true,
    "per100": {
      "calories": 140,
      "protein": 6.8,
      "carbs": 18.3,
      "fat": 4.2,
      "fiber": 0.4,
      "sodium": 40
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168878,
        170393,
        171287,
        171411,
        175179
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 250
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "虾仁",
        "grams": 35
      },
      {
        "name": "猪瘦肉",
        "grams": 30
      },
      {
        "name": "胡萝卜",
        "grams": 25
      },
      {
        "name": "大豆油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "木须肉",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 276.0,
    "servingUnit": "g",
    "calories": 297,
    "protein": 28.8,
    "carbs": 4.9,
    "fat": 18.4,
    "isPreset": true,
    "per100": {
      "calories": 107,
      "protein": 10.4,
      "carbs": 1.8,
      "fat": 6.7,
      "fiber": 0.3,
      "sodium": 177
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168409,
        169251,
        171287,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪瘦肉",
        "grams": 80
      },
      {
        "name": "鸡蛋",
        "grams": 60
      },
      {
        "name": "黄瓜",
        "grams": 80
      },
      {
        "name": "白蘑菇",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "酱油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "洋葱炒牛肉",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 236.0,
    "servingUnit": "g",
    "calories": 277,
    "protein": 29.2,
    "carbs": 10.2,
    "fat": 13.7,
    "isPreset": true,
    "per100": {
      "calories": 117,
      "protein": 12.4,
      "carbs": 4.3,
      "fat": 5.8,
      "fiber": 0.7,
      "sodium": 118
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170000,
        171411,
        171766,
        174529
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛里脊",
        "grams": 120
      },
      {
        "name": "洋葱",
        "grams": 100
      },
      {
        "name": "大豆油",
        "grams": 8
      },
      {
        "name": "蚝油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "炒面",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 345.0,
    "servingUnit": "g",
    "calories": 441,
    "protein": 22.3,
    "carbs": 53.2,
    "fat": 15.9,
    "isPreset": true,
    "per100": {
      "calories": 128,
      "protein": 6.5,
      "carbs": 15.4,
      "fat": 4.6,
      "fiber": 1.0,
      "sodium": 97
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        169732,
        169979,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 200
      },
      {
        "name": "大白菜",
        "grams": 80
      },
      {
        "name": "猪瘦肉",
        "grams": 50
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "酱油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "牛肉面",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 485.0,
    "servingUnit": "g",
    "calories": 428,
    "protein": 27.7,
    "carbs": 50.3,
    "fat": 12.9,
    "isPreset": true,
    "per100": {
      "calories": 88,
      "protein": 5.7,
      "carbs": 10.4,
      "fat": 2.7,
      "fiber": 0.5,
      "sodium": 10
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169732,
        171411,
        171766
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 200
      },
      {
        "name": "牛里脊",
        "grams": 80
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "番茄炒蛋",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 288.0,
    "servingUnit": "g",
    "calories": 246,
    "protein": 14.1,
    "carbs": 7.7,
    "fat": 17.9,
    "isPreset": true,
    "per100": {
      "calories": 85,
      "protein": 4.9,
      "carbs": 2.7,
      "fat": 6.2,
      "fiber": 0.8,
      "sodium": 52
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170457,
        171287,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "番茄",
        "grams": 180
      },
      {
        "name": "鸡蛋",
        "grams": 100
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "老北京炸酱面",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 415.0,
    "servingUnit": "g",
    "calories": 574,
    "protein": 25.4,
    "carbs": 61.0,
    "fat": 26.0,
    "isPreset": true,
    "per100": {
      "calories": 138,
      "protein": 6.1,
      "carbs": 14.7,
      "fat": 6.3,
      "fiber": 0.9,
      "sodium": 214
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168372,
        168409,
        169732,
        169957,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 220
      },
      {
        "name": "猪肉馅",
        "grams": 70
      },
      {
        "name": "黄瓜",
        "grams": 60
      },
      {
        "name": "绿豆芽",
        "grams": 40
      },
      {
        "name": "酱油",
        "grams": 15
      },
      {
        "name": "大豆油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蛋炒饭",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 338.0,
    "servingUnit": "g",
    "calories": 480,
    "protein": 13.3,
    "carbs": 73.7,
    "fat": 13.5,
    "isPreset": true,
    "per100": {
      "calories": 142,
      "protein": 3.9,
      "carbs": 21.8,
      "fat": 4.0,
      "fiber": 0.5,
      "sodium": 28
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878,
        170393,
        171287,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 250
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "胡萝卜",
        "grams": 30
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "西芹炒百合/虾仁",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 227.0,
    "servingUnit": "g",
    "calories": 155,
    "protein": 20.9,
    "carbs": 3.6,
    "fat": 6.7,
    "isPreset": true,
    "per100": {
      "calories": 68,
      "protein": 9.2,
      "carbs": 1.6,
      "fat": 3.0,
      "fiber": 0.8,
      "sodium": 265
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169988,
        171411,
        173468,
        175179
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "芹菜",
        "grams": 120
      },
      {
        "name": "虾仁",
        "grams": 100
      },
      {
        "name": "大豆油",
        "grams": 6
      },
      {
        "name": "盐",
        "grams": 1
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "过桥米线",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 713.0,
    "servingUnit": "g",
    "calories": 522,
    "protein": 31.1,
    "carbs": 57.8,
    "fat": 18.5,
    "isPreset": true,
    "per100": {
      "calories": 73,
      "protein": 4.4,
      "carbs": 8.1,
      "fat": 2.6,
      "fiber": 0.5,
      "sodium": 28
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168914,
        170390,
        171287,
        171411,
        172475
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "米粉（煮）",
        "grams": 230
      },
      {
        "name": "猪瘦肉",
        "grams": 55
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "小油菜",
        "grams": 50
      },
      {
        "name": "北豆腐",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "酸辣土豆丝",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 178.0,
    "servingUnit": "g",
    "calories": 204,
    "protein": 2.7,
    "carbs": 30.9,
    "fat": 8.2,
    "isPreset": true,
    "per100": {
      "calories": 114,
      "protein": 1.5,
      "carbs": 17.4,
      "fat": 4.6,
      "fiber": 1.7,
      "sodium": 5
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170427,
        170440,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "土豆（煮）",
        "grams": 150
      },
      {
        "name": "青椒",
        "grams": 20
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "重庆小面",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 464.0,
    "servingUnit": "g",
    "calories": 468,
    "protein": 13.2,
    "carbs": 53.5,
    "fat": 23.2,
    "isPreset": true,
    "per100": {
      "calories": 101,
      "protein": 2.9,
      "carbs": 11.5,
      "fat": 5.0,
      "fiber": 0.8,
      "sodium": 128
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169732,
        170390,
        171411,
        172430,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 200
      },
      {
        "name": "小油菜",
        "grams": 50
      },
      {
        "name": "花生",
        "grams": 10
      },
      {
        "name": "大豆油",
        "grams": 14
      },
      {
        "name": "酱油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "青椒肉丝",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 213.0,
    "servingUnit": "g",
    "calories": 196,
    "protein": 20.4,
    "carbs": 5.8,
    "fat": 10.7,
    "isPreset": true,
    "per100": {
      "calories": 92,
      "protein": 9.6,
      "carbs": 2.7,
      "fat": 5.0,
      "fiber": 1.0,
      "sodium": 163
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        170427,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "青椒",
        "grams": 120
      },
      {
        "name": "猪瘦肉",
        "grams": 80
      },
      {
        "name": "大豆油",
        "grams": 8
      },
      {
        "name": "酱油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "饺子（10 个）",
    "mealType": "lunch",
    "category": "home-cooking",
    "servingSize": 235.0,
    "servingUnit": "g",
    "calories": 552,
    "protein": 16.9,
    "carbs": 67.9,
    "fat": 23.7,
    "isPreset": true,
    "per100": {
      "calories": 235,
      "protein": 7.2,
      "carbs": 28.9,
      "fat": 10.1,
      "fiber": 2.1,
      "sodium": 333
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2200801"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷凍豬肉熟水餃",
        "grams": 235
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "三文鱼",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 155,
    "protein": 23.6,
    "carbs": 0.0,
    "fat": 6.0,
    "isPreset": true,
    "per100": {
      "calories": 155,
      "protein": 23.6,
      "carbs": 0.0,
      "fat": 6.0,
      "fiber": 0.0,
      "sodium": 45
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "J0402401"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "大西洋鮭魚(台灣養殖)",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "北豆腐",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 132,
    "protein": 12.8,
    "carbs": 9.0,
    "fat": 5.1,
    "isPreset": true,
    "per100": {
      "calories": 88,
      "protein": 8.5,
      "carbs": 6.0,
      "fat": 3.4,
      "fiber": 0.6,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R4700901"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "傳統豆腐",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "牛里脊",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 135,
    "protein": 23.3,
    "carbs": 0.0,
    "fat": 4.7,
    "isPreset": true,
    "per100": {
      "calories": 135,
      "protein": 23.3,
      "carbs": 0.0,
      "fat": 4.7,
      "fiber": 0.0,
      "sodium": 47
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171766
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛里脊",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "猪瘦肉",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 123,
    "protein": 23.8,
    "carbs": 0.0,
    "fat": 3.1,
    "isPreset": true,
    "per100": {
      "calories": 123,
      "protein": 23.8,
      "carbs": 0.0,
      "fat": 3.1,
      "fiber": 0.0,
      "sodium": 87
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪瘦肉",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "虾仁",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 85,
    "protein": 20.1,
    "carbs": 0.0,
    "fat": 0.5,
    "isPreset": true,
    "per100": {
      "calories": 85,
      "protein": 20.1,
      "carbs": 0.0,
      "fat": 0.5,
      "fiber": 0.0,
      "sodium": 119
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        175179
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "虾仁",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "鸡胸肉",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 180,
    "protein": 33.8,
    "carbs": 0.0,
    "fat": 3.9,
    "isPreset": true,
    "per100": {
      "calories": 120,
      "protein": 22.5,
      "carbs": 0.0,
      "fat": 2.6,
      "fiber": 0.0,
      "sodium": 45
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171077
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡胸肉",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "鸡腿肉",
    "mealType": "lunch",
    "category": "meat",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 145,
    "protein": 23.6,
    "carbs": 0.0,
    "fat": 4.9,
    "isPreset": true,
    "per100": {
      "calories": 121,
      "protein": 19.7,
      "carbs": 0.0,
      "fat": 4.1,
      "fiber": 0.0,
      "sodium": 95
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        173627
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡腿肉",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "螺蛳粉（常规一碗）",
    "mealType": "lunch",
    "category": "packaged",
    "servingSize": 661.0,
    "servingUnit": "g",
    "calories": 557,
    "protein": 16.5,
    "carbs": 63.6,
    "fat": 27.5,
    "isPreset": true,
    "per100": {
      "calories": 84,
      "protein": 2.5,
      "carbs": 9.6,
      "fat": 4.2,
      "fiber": 0.9,
      "sodium": 12
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168914,
        169210,
        170390,
        171411,
        172430,
        172475
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "米粉（煮）",
        "grams": 240
      },
      {
        "name": "北豆腐",
        "grams": 40
      },
      {
        "name": "花生",
        "grams": 15
      },
      {
        "name": "竹笋",
        "grams": 30
      },
      {
        "name": "小油菜",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 16
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "乌冬面（1 份）",
    "mealType": "lunch",
    "category": "staple",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 258,
    "protein": 6.8,
    "carbs": 56.4,
    "fat": 0.6,
    "isPreset": true,
    "per100": {
      "calories": 129,
      "protein": 3.4,
      "carbs": 28.2,
      "fat": 0.3,
      "fiber": 1.5,
      "sodium": 192
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2001301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷凍烏龍麵",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "宁波年糕（1 份）",
    "mealType": "lunch",
    "category": "staple",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 330,
    "protein": 5.9,
    "carbs": 74.6,
    "fat": 0.9,
    "isPreset": true,
    "per100": {
      "calories": 220,
      "protein": 3.9,
      "carbs": 49.7,
      "fat": 0.6,
      "fiber": 0.6,
      "sodium": 62
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q0100101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷藏寧波年糕",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "白米饭",
    "mealType": "lunch",
    "category": "staple",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 260,
    "protein": 5.4,
    "carbs": 56.3,
    "fat": 0.6,
    "isPreset": true,
    "per100": {
      "calories": 130,
      "protein": 2.7,
      "carbs": 28.2,
      "fat": 0.3,
      "fiber": 0.4,
      "sodium": 1
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168878
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "糙米饭",
    "mealType": "lunch",
    "category": "staple",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 246,
    "protein": 5.5,
    "carbs": 51.2,
    "fat": 1.9,
    "isPreset": true,
    "per100": {
      "calories": 123,
      "protein": 2.7,
      "carbs": 25.6,
      "fat": 1.0,
      "fiber": 1.6,
      "sodium": 4
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169704
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "糙米饭",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "阳春面",
    "mealType": "lunch",
    "category": "staple",
    "servingSize": 475.0,
    "servingUnit": "g",
    "calories": 331,
    "protein": 10.5,
    "carbs": 51.7,
    "fat": 9.3,
    "isPreset": true,
    "per100": {
      "calories": 70,
      "protein": 2.2,
      "carbs": 10.9,
      "fat": 2.0,
      "fiber": 0.6,
      "sodium": 123
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169732,
        170390,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 200
      },
      {
        "name": "小油菜",
        "grams": 40
      },
      {
        "name": "酱油",
        "grams": 10
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "凉拌海带丝",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 44,
    "protein": 1.7,
    "carbs": 9.8,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 29,
      "protein": 1.1,
      "carbs": 6.5,
      "fat": 0.0,
      "fiber": 1.9,
      "sodium": 208
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "F0700102"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "海帶茸",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "凉拌黄瓜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 208.0,
    "servingUnit": "g",
    "calories": 82,
    "protein": 1.3,
    "carbs": 9.3,
    "fat": 5.2,
    "isPreset": true,
    "per100": {
      "calories": 39,
      "protein": 0.6,
      "carbs": 4.5,
      "fat": 2.5,
      "fiber": 0.5,
      "sodium": 188
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168409,
        169655,
        171411,
        173468
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "黄瓜",
        "grams": 200
      },
      {
        "name": "大豆油",
        "grams": 5
      },
      {
        "name": "白砂糖",
        "grams": 2
      },
      {
        "name": "盐",
        "grams": 1
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清炒小油菜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 211.0,
    "servingUnit": "g",
    "calories": 86,
    "protein": 3.3,
    "carbs": 6.0,
    "fat": 6.4,
    "isPreset": true,
    "per100": {
      "calories": 41,
      "protein": 1.6,
      "carbs": 2.8,
      "fat": 3.0,
      "fiber": 1.0,
      "sodium": 62
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169230,
        170390,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "小油菜",
        "grams": 200
      },
      {
        "name": "大蒜",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清炒绿豆芽",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 211.0,
    "servingUnit": "g",
    "calories": 114,
    "protein": 6.1,
    "carbs": 11.9,
    "fat": 6.4,
    "isPreset": true,
    "per100": {
      "calories": 54,
      "protein": 2.9,
      "carbs": 5.6,
      "fat": 3.0,
      "fiber": 1.7,
      "sodium": 6
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169957,
        171411,
        172237
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "绿豆芽",
        "grams": 200
      },
      {
        "name": "大豆油",
        "grams": 6
      },
      {
        "name": "米醋",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清炒菠菜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 211.0,
    "servingUnit": "g",
    "calories": 106,
    "protein": 6.0,
    "carbs": 8.9,
    "fat": 6.8,
    "isPreset": true,
    "per100": {
      "calories": 50,
      "protein": 2.9,
      "carbs": 4.2,
      "fat": 3.2,
      "fiber": 2.1,
      "sodium": 75
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168462,
        169230,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "菠菜",
        "grams": 200
      },
      {
        "name": "大蒜",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清炒西葫芦",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 211.0,
    "servingUnit": "g",
    "calories": 94,
    "protein": 2.7,
    "carbs": 7.9,
    "fat": 6.7,
    "isPreset": true,
    "per100": {
      "calories": 45,
      "protein": 1.3,
      "carbs": 3.7,
      "fat": 3.2,
      "fiber": 1.0,
      "sodium": 8
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169230,
        169291,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "西葫芦",
        "grams": 200
      },
      {
        "name": "大蒜",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "炒大白菜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 208.0,
    "servingUnit": "g",
    "calories": 103,
    "protein": 2.4,
    "carbs": 6.5,
    "fat": 8.4,
    "isPreset": true,
    "per100": {
      "calories": 49,
      "protein": 1.2,
      "carbs": 3.1,
      "fat": 4.0,
      "fiber": 1.2,
      "sodium": 9
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169979,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "大白菜",
        "grams": 200
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蒜蓉小白菜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 28,
    "protein": 2.4,
    "carbs": 4.8,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 14,
      "protein": 1.2,
      "carbs": 2.4,
      "fat": 0.1,
      "fiber": 1.4,
      "sodium": 51
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "E3200602"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "小白菜(土植)(3月取樣)",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蒜蓉西兰花",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 210.0,
    "servingUnit": "g",
    "calories": 120,
    "protein": 6.0,
    "carbs": 14.9,
    "fat": 5.8,
    "isPreset": true,
    "per100": {
      "calories": 57,
      "protein": 2.8,
      "carbs": 7.1,
      "fat": 2.7,
      "fiber": 2.5,
      "sodium": 32
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169230,
        170379,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "西兰花",
        "grams": 200
      },
      {
        "name": "大蒜",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蚝油生菜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 222.0,
    "servingUnit": "g",
    "calories": 86,
    "protein": 2.3,
    "carbs": 8.9,
    "fat": 5.3,
    "isPreset": true,
    "per100": {
      "calories": 39,
      "protein": 1.0,
      "carbs": 4.0,
      "fat": 2.4,
      "fiber": 1.1,
      "sodium": 157
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169230,
        169248,
        171411,
        174529
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "生菜",
        "grams": 200
      },
      {
        "name": "蚝油",
        "grams": 12
      },
      {
        "name": "大蒜",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "西兰花",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 204.0,
    "servingUnit": "g",
    "calories": 103,
    "protein": 5.6,
    "carbs": 13.3,
    "fat": 4.7,
    "isPreset": true,
    "per100": {
      "calories": 51,
      "protein": 2.8,
      "carbs": 6.5,
      "fat": 2.3,
      "fiber": 2.5,
      "sodium": 32
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170379,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "西兰花",
        "grams": 200
      },
      {
        "name": "大豆油",
        "grams": 4
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "香菇青菜",
    "mealType": "lunch",
    "category": "vegetable",
    "servingSize": 234.0,
    "servingUnit": "g",
    "calories": 98,
    "protein": 3.9,
    "carbs": 8.4,
    "fat": 6.6,
    "isPreset": true,
    "per100": {
      "calories": 42,
      "protein": 1.6,
      "carbs": 3.6,
      "fat": 2.8,
      "fiber": 1.3,
      "sodium": 140
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169242,
        170390,
        171411,
        174529
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "小油菜",
        "grams": 160
      },
      {
        "name": "香菇",
        "grams": 60
      },
      {
        "name": "大豆油",
        "grams": 6
      },
      {
        "name": "蚝油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "广式腊味煲仔饭",
    "mealType": "dinner",
    "category": "fast-food",
    "servingSize": 443.0,
    "servingUnit": "g",
    "calories": 789,
    "protein": 20.8,
    "carbs": 70.1,
    "fat": 46.1,
    "isPreset": true,
    "per100": {
      "calories": 178,
      "protein": 4.7,
      "carbs": 15.8,
      "fat": 10.4,
      "fiber": 0.4,
      "sodium": 180
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167812,
        168878,
        170390,
        171287,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白米饭",
        "grams": 240
      },
      {
        "name": "猪五花肉",
        "grams": 65
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "小油菜",
        "grams": 70
      },
      {
        "name": "酱油",
        "grams": 12
      },
      {
        "name": "大豆油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "炸鸡",
    "mealType": "dinner",
    "category": "fast-food",
    "servingSize": 155.0,
    "servingUnit": "g",
    "calories": 351,
    "protein": 25.7,
    "carbs": 15.3,
    "fat": 20.1,
    "isPreset": true,
    "per100": {
      "calories": 226,
      "protein": 16.6,
      "carbs": 9.8,
      "fat": 13.0,
      "fiber": 0.3,
      "sodium": 74
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168894,
        171411,
        173627
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡腿肉",
        "grams": 120
      },
      {
        "name": "面粉（中筋）",
        "grams": 20
      },
      {
        "name": "大豆油",
        "grams": 15
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "麻辣烫（减脂轻油版）",
    "mealType": "dinner",
    "category": "fast-food",
    "servingSize": 744.0,
    "servingUnit": "g",
    "calories": 397,
    "protein": 56.2,
    "carbs": 11.6,
    "fat": 16.2,
    "isPreset": true,
    "per100": {
      "calories": 53,
      "protein": 7.5,
      "carbs": 1.6,
      "fat": 2.2,
      "fiber": 0.8,
      "sodium": 31
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170379,
        170390,
        171077,
        171411,
        172475,
        175179
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡胸肉",
        "grams": 100
      },
      {
        "name": "虾仁",
        "grams": 60
      },
      {
        "name": "北豆腐",
        "grams": 100
      },
      {
        "name": "西兰花",
        "grams": 100
      },
      {
        "name": "小油菜",
        "grams": 100
      },
      {
        "name": "大豆油",
        "grams": 4
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "麻辣烫（标准一碗）",
    "mealType": "dinner",
    "category": "fast-food",
    "servingSize": 695.0,
    "servingUnit": "g",
    "calories": 551,
    "protein": 41.9,
    "carbs": 34.3,
    "fat": 30.3,
    "isPreset": true,
    "per100": {
      "calories": 79,
      "protein": 6.0,
      "carbs": 4.9,
      "fat": 4.4,
      "fiber": 0.8,
      "sodium": 26
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169251,
        169732,
        170390,
        171411,
        171766,
        172459,
        172475
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "面条（煮）",
        "grams": 100
      },
      {
        "name": "牛里脊",
        "grams": 70
      },
      {
        "name": "北豆腐",
        "grams": 80
      },
      {
        "name": "小油菜",
        "grams": 100
      },
      {
        "name": "白蘑菇",
        "grams": 60
      },
      {
        "name": "花生酱",
        "grams": 15
      },
      {
        "name": "大豆油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "麻辣香锅（1 人份）",
    "mealType": "dinner",
    "category": "fast-food",
    "servingSize": 442.0,
    "servingUnit": "g",
    "calories": 581,
    "protein": 47.4,
    "carbs": 29.0,
    "fat": 33.4,
    "isPreset": true,
    "per100": {
      "calories": 132,
      "protein": 10.7,
      "carbs": 6.6,
      "fat": 7.5,
      "fiber": 1.7,
      "sodium": 160
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169250,
        169986,
        170440,
        171411,
        171766,
        172475,
        174277,
        175179
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛里脊",
        "grams": 80
      },
      {
        "name": "虾仁",
        "grams": 50
      },
      {
        "name": "北豆腐",
        "grams": 80
      },
      {
        "name": "莲藕",
        "grams": 60
      },
      {
        "name": "花菜",
        "grams": 80
      },
      {
        "name": "土豆（煮）",
        "grams": 60
      },
      {
        "name": "大豆油",
        "grams": 22
      },
      {
        "name": "酱油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "京酱肉丝",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 248.0,
    "servingUnit": "g",
    "calories": 365,
    "protein": 40.6,
    "carbs": 11.2,
    "fat": 19.1,
    "isPreset": true,
    "per100": {
      "calories": 147,
      "protein": 16.4,
      "carbs": 4.5,
      "fat": 7.7,
      "fiber": 1.0,
      "sodium": 314
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        169655,
        170005,
        171411,
        172475,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪瘦肉",
        "grams": 120
      },
      {
        "name": "小葱",
        "grams": 40
      },
      {
        "name": "北豆腐",
        "grams": 60
      },
      {
        "name": "酱油",
        "grams": 12
      },
      {
        "name": "白砂糖",
        "grams": 6
      },
      {
        "name": "大豆油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "冬瓜排骨汤",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 505.0,
    "servingUnit": "g",
    "calories": 273,
    "protein": 14.6,
    "carbs": 5.4,
    "fat": 21.4,
    "isPreset": true,
    "per100": {
      "calories": 54,
      "protein": 2.9,
      "carbs": 1.1,
      "fat": 4.2,
      "fiber": 0.9,
      "sodium": 48
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167853,
        169231,
        170069
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "冬瓜",
        "grams": 150
      },
      {
        "name": "猪排骨",
        "grams": 90
      },
      {
        "name": "生姜",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "可乐鸡翅（4 个）",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 316.0,
    "servingUnit": "g",
    "calories": 453,
    "protein": 32.4,
    "carbs": 12.9,
    "fat": 29.5,
    "isPreset": true,
    "per100": {
      "calories": 143,
      "protein": 10.2,
      "carbs": 4.1,
      "fat": 9.3,
      "fiber": 0.0,
      "sodium": 223
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171411,
        172390,
        174277,
        174852
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡翅",
        "grams": 180
      },
      {
        "name": "可乐",
        "grams": 120
      },
      {
        "name": "酱油",
        "grams": 10
      },
      {
        "name": "大豆油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "回锅肉",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 228.0,
    "servingUnit": "g",
    "calories": 686,
    "protein": 12.1,
    "carbs": 5.8,
    "fat": 68.5,
    "isPreset": true,
    "per100": {
      "calories": 301,
      "protein": 5.3,
      "carbs": 2.6,
      "fat": 30.1,
      "fiber": 0.9,
      "sodium": 211
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167812,
        170005,
        170427,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪五花肉",
        "grams": 110
      },
      {
        "name": "青椒",
        "grams": 70
      },
      {
        "name": "小葱",
        "grams": 30
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "酱油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "地三鲜",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 296.0,
    "servingUnit": "g",
    "calories": 289,
    "protein": 4.0,
    "carbs": 29.8,
    "fat": 18.4,
    "isPreset": true,
    "per100": {
      "calories": 98,
      "protein": 1.3,
      "carbs": 10.1,
      "fat": 6.2,
      "fiber": 2.1,
      "sodium": 151
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169228,
        170427,
        170440,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "茄子",
        "grams": 120
      },
      {
        "name": "土豆（煮）",
        "grams": 100
      },
      {
        "name": "青椒",
        "grams": 50
      },
      {
        "name": "大豆油",
        "grams": 18
      },
      {
        "name": "酱油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "宫保鸡丁",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 151.0,
    "servingUnit": "g",
    "calories": 314,
    "protein": 31.3,
    "carbs": 5.7,
    "fat": 18.6,
    "isPreset": true,
    "per100": {
      "calories": 208,
      "protein": 20.7,
      "carbs": 3.8,
      "fat": 12.3,
      "fiber": 0.9,
      "sodium": 219
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169655,
        171077,
        171411,
        172430,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡胸肉",
        "grams": 120
      },
      {
        "name": "花生",
        "grams": 15
      },
      {
        "name": "大豆油",
        "grams": 8
      },
      {
        "name": "酱油",
        "grams": 5
      },
      {
        "name": "白砂糖",
        "grams": 3
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "小炒黄牛肉",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 243.0,
    "servingUnit": "g",
    "calories": 304,
    "protein": 32.0,
    "carbs": 8.7,
    "fat": 16.4,
    "isPreset": true,
    "per100": {
      "calories": 125,
      "protein": 13.2,
      "carbs": 3.6,
      "fat": 6.7,
      "fiber": 0.6,
      "sodium": 134
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169230,
        169988,
        170106,
        171411,
        171766,
        174529
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛里脊",
        "grams": 130
      },
      {
        "name": "辣椒",
        "grams": 35
      },
      {
        "name": "芹菜",
        "grams": 50
      },
      {
        "name": "大蒜",
        "grams": 10
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "蚝油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "水煮肉片",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 444.0,
    "servingUnit": "g",
    "calories": 370,
    "protein": 32.1,
    "carbs": 13.5,
    "fat": 22.1,
    "isPreset": true,
    "per100": {
      "calories": 83,
      "protein": 7.2,
      "carbs": 3.0,
      "fat": 5.0,
      "fiber": 0.6,
      "sodium": 27
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        169698,
        169957,
        169979,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪瘦肉",
        "grams": 120
      },
      {
        "name": "大白菜",
        "grams": 100
      },
      {
        "name": "绿豆芽",
        "grams": 80
      },
      {
        "name": "大豆油",
        "grams": 18
      },
      {
        "name": "玉米淀粉",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "番茄牛腩",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 375.0,
    "servingUnit": "g",
    "calories": 233,
    "protein": 29.3,
    "carbs": 5.8,
    "fat": 10.9,
    "isPreset": true,
    "per100": {
      "calories": 62,
      "protein": 7.8,
      "carbs": 1.6,
      "fat": 2.9,
      "fiber": 0.5,
      "sodium": 17
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170457,
        171411,
        171766
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛里脊",
        "grams": 120
      },
      {
        "name": "番茄",
        "grams": 150
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "番茄蛋花汤",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 402.0,
    "servingUnit": "g",
    "calories": 107,
    "protein": 7.2,
    "carbs": 4.3,
    "fat": 7.0,
    "isPreset": true,
    "per100": {
      "calories": 27,
      "protein": 1.8,
      "carbs": 1.1,
      "fat": 1.7,
      "fiber": 0.3,
      "sodium": 19
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170457,
        171016,
        171287
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "番茄",
        "grams": 100
      },
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "香油",
        "grams": 2
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "糖醋排骨",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 182.0,
    "servingUnit": "g",
    "calories": 529,
    "protein": 22.3,
    "carbs": 12.4,
    "fat": 42.8,
    "isPreset": true,
    "per100": {
      "calories": 291,
      "protein": 12.3,
      "carbs": 6.8,
      "fat": 23.5,
      "fiber": 0.0,
      "sodium": 304
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167853,
        169655,
        171411,
        172237,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪排骨",
        "grams": 140
      },
      {
        "name": "白砂糖",
        "grams": 12
      },
      {
        "name": "米醋",
        "grams": 12
      },
      {
        "name": "酱油",
        "grams": 8
      },
      {
        "name": "大豆油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "糖醋里脊",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 157.0,
    "servingUnit": "g",
    "calories": 363,
    "protein": 29.5,
    "carbs": 19.6,
    "fat": 18.8,
    "isPreset": true,
    "per100": {
      "calories": 231,
      "protein": 18.8,
      "carbs": 12.5,
      "fat": 12.0,
      "fiber": 0.2,
      "sodium": 67
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        168894,
        169655,
        171411
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪瘦肉",
        "grams": 120
      },
      {
        "name": "面粉（中筋）",
        "grams": 10
      },
      {
        "name": "白砂糖",
        "grams": 12
      },
      {
        "name": "大豆油",
        "grams": 15
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "紫菜蛋花汤",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 327.0,
    "servingUnit": "g",
    "calories": 96,
    "protein": 6.5,
    "carbs": 1.8,
    "fat": 6.8,
    "isPreset": true,
    "per100": {
      "calories": 29,
      "protein": 2.0,
      "carbs": 0.5,
      "fat": 2.1,
      "fiber": 0.1,
      "sodium": 32
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168457,
        171016,
        171287
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡蛋",
        "grams": 50
      },
      {
        "name": "海带",
        "grams": 15
      },
      {
        "name": "香油",
        "grams": 2
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "红烧排骨",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 173.0,
    "servingUnit": "g",
    "calories": 511,
    "protein": 24.0,
    "carbs": 5.5,
    "fat": 43.2,
    "isPreset": true,
    "per100": {
      "calories": 295,
      "protein": 13.9,
      "carbs": 3.2,
      "fat": 24.9,
      "fiber": 0.0,
      "sodium": 388
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167853,
        169655,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪排骨",
        "grams": 150
      },
      {
        "name": "酱油",
        "grams": 10
      },
      {
        "name": "白砂糖",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "红烧肉",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 133.0,
    "servingUnit": "g",
    "calories": 645,
    "protein": 11.9,
    "carbs": 5.4,
    "fat": 63.7,
    "isPreset": true,
    "per100": {
      "calories": 485,
      "protein": 8.9,
      "carbs": 4.1,
      "fat": 47.9,
      "fiber": 0.0,
      "sodium": 359
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167812,
        169655,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪五花肉",
        "grams": 120
      },
      {
        "name": "白砂糖",
        "grams": 5
      },
      {
        "name": "酱油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "莲藕排骨汤",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 475.0,
    "servingUnit": "g",
    "calories": 342,
    "protein": 17.1,
    "carbs": 21.6,
    "fat": 21.2,
    "isPreset": true,
    "per100": {
      "calories": 72,
      "protein": 3.6,
      "carbs": 4.5,
      "fat": 4.5,
      "fiber": 1.3,
      "sodium": 26
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167853,
        169231,
        169250
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "莲藕",
        "grams": 120
      },
      {
        "name": "猪排骨",
        "grams": 90
      },
      {
        "name": "生姜",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "酸菜鱼（1 人份）",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 417.0,
    "servingUnit": "g",
    "calories": 293,
    "protein": 30.5,
    "carbs": 7.1,
    "fat": 15.4,
    "isPreset": true,
    "per100": {
      "calories": 70,
      "protein": 7.3,
      "carbs": 1.7,
      "fat": 3.7,
      "fiber": 0.2,
      "sodium": 28
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169698,
        169979,
        171411,
        175142
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鲈鱼",
        "grams": 160
      },
      {
        "name": "大白菜",
        "grams": 80
      },
      {
        "name": "大豆油",
        "grams": 12
      },
      {
        "name": "玉米淀粉",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "鱼香肉丝",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 190.0,
    "servingUnit": "g",
    "calories": 256,
    "protein": 24.8,
    "carbs": 10.5,
    "fat": 13.3,
    "isPreset": true,
    "per100": {
      "calories": 135,
      "protein": 13.0,
      "carbs": 5.5,
      "fat": 7.0,
      "fiber": 0.9,
      "sodium": 205
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        169655,
        170393,
        170427,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "猪瘦肉",
        "grams": 100
      },
      {
        "name": "胡萝卜",
        "grams": 40
      },
      {
        "name": "青椒",
        "grams": 30
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "白砂糖",
        "grams": 5
      },
      {
        "name": "酱油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "麻婆豆腐",
    "mealType": "dinner",
    "category": "home-cooking",
    "servingSize": 255.0,
    "servingUnit": "g",
    "calories": 428,
    "protein": 44.4,
    "carbs": 5.8,
    "fat": 28.7,
    "isPreset": true,
    "per100": {
      "calories": 168,
      "protein": 17.4,
      "carbs": 2.3,
      "fat": 11.3,
      "fiber": 1.8,
      "sodium": 132
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168263,
        171411,
        172475,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "北豆腐",
        "grams": 200
      },
      {
        "name": "猪瘦肉",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "酱油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "杏鲍菇（1 份）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 40,
    "protein": 2.5,
    "carbs": 8.2,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 40,
      "protein": 2.5,
      "carbs": 8.2,
      "fat": 0.2,
      "fiber": 2.9,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "G1300202"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "杏鮑菇(中)",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "油豆腐泡（火锅）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 128,
    "protein": 10.2,
    "carbs": 0.0,
    "fat": 10.6,
    "isPreset": true,
    "per100": {
      "calories": 160,
      "protein": 12.7,
      "carbs": 0.0,
      "fat": 13.3,
      "fiber": 0.7,
      "sodium": 1
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R4701101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "小三角油豆腐",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅拼盘",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 900.0,
    "servingUnit": "g",
    "calories": 397,
    "protein": 54.1,
    "carbs": 12.3,
    "fat": 18.4,
    "isPreset": true,
    "per100": {
      "calories": 44,
      "protein": 6.0,
      "carbs": 1.4,
      "fat": 2.0,
      "fiber": 0.7,
      "sodium": 10
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169251,
        169979,
        171766,
        172475
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛里脊",
        "grams": 100
      },
      {
        "name": "北豆腐",
        "grams": 150
      },
      {
        "name": "大白菜",
        "grams": 150
      },
      {
        "name": "白蘑菇",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅海带结（1 份）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 17,
    "protein": 0.8,
    "carbs": 3.6,
    "fat": 0.1,
    "isPreset": true,
    "per100": {
      "calories": 17,
      "protein": 0.8,
      "carbs": 3.6,
      "fat": 0.1,
      "fiber": 2.4,
      "sodium": 230
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "F0700104"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "海帶結",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅粉丝（干重 50 g）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 50.0,
    "servingUnit": "g",
    "calories": 176,
    "protein": 0.1,
    "carbs": 43.8,
    "fat": 0.1,
    "isPreset": true,
    "per100": {
      "calories": 351,
      "protein": 0.1,
      "carbs": 87.5,
      "fat": 0.1,
      "fiber": 1.4,
      "sodium": 10
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R4600201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冬粉",
        "grams": 50
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅羊肉卷（1 盘）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 188,
    "protein": 30.8,
    "carbs": 0.0,
    "fat": 6.3,
    "isPreset": true,
    "per100": {
      "calories": 125,
      "protein": 20.5,
      "carbs": 0.0,
      "fat": 4.2,
      "fiber": 0.0,
      "sodium": 61
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        172486
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "羊腿肉",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅肥牛卷（1 盘）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 236,
    "protein": 31.1,
    "carbs": 0.9,
    "fat": 11.1,
    "isPreset": true,
    "per100": {
      "calories": 157,
      "protein": 20.7,
      "carbs": 0.6,
      "fat": 7.4,
      "fiber": 0.0,
      "sodium": 79
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168607
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛腩",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅藕片（1 份）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 50,
    "protein": 1.1,
    "carbs": 11.0,
    "fat": 0.1,
    "isPreset": true,
    "per100": {
      "calories": 50,
      "protein": 1.1,
      "carbs": 11.0,
      "fat": 0.1,
      "fiber": 1.4,
      "sodium": 29
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "B0900201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "熟蓮藕",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅贡丸（4 颗）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 195,
    "protein": 13.3,
    "carbs": 0.0,
    "fat": 16.2,
    "isPreset": true,
    "per100": {
      "calories": 244,
      "protein": 16.6,
      "carbs": 0.0,
      "fat": 20.3,
      "fiber": 0.0,
      "sodium": 580
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R5400201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷凍貢丸",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "火锅鳕鱼丸（5 颗）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 79,
    "protein": 6.8,
    "carbs": 8.6,
    "fat": 1.9,
    "isPreset": true,
    "per100": {
      "calories": 99,
      "protein": 8.5,
      "carbs": 10.7,
      "fat": 2.4,
      "fiber": 0.0,
      "sodium": 459
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R6100501"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷凍鱈魚丸",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "百叶豆腐（火锅）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 196,
    "protein": 13.4,
    "carbs": 6.3,
    "fat": 13.1,
    "isPreset": true,
    "per100": {
      "calories": 196,
      "protein": 13.4,
      "carbs": 6.3,
      "fat": 13.1,
      "fiber": 0.5,
      "sodium": 425
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R4700801"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "百頁豆腐",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "金针菇（1 份）",
    "mealType": "dinner",
    "category": "hotpot",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 37,
    "protein": 2.6,
    "carbs": 7.2,
    "fat": 0.3,
    "isPreset": true,
    "per100": {
      "calories": 37,
      "protein": 2.6,
      "carbs": 7.2,
      "fat": 0.3,
      "fiber": 2.3,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "G1600101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "金針菇",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "北京烤鸭卷（3 卷）",
    "mealType": "dinner",
    "category": "meat",
    "servingSize": 210.0,
    "servingUnit": "g",
    "calories": 584,
    "protein": 17.5,
    "carbs": 37.4,
    "fat": 39.9,
    "isPreset": true,
    "per100": {
      "calories": 278,
      "protein": 8.3,
      "carbs": 17.8,
      "fat": 19.0,
      "fiber": 0.9,
      "sodium": 294
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168409,
        168894,
        170005,
        172408,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸭肉",
        "grams": 100
      },
      {
        "name": "面粉（中筋）",
        "grams": 45
      },
      {
        "name": "黄瓜",
        "grams": 40
      },
      {
        "name": "小葱",
        "grams": 15
      },
      {
        "name": "酱油",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "卤酱牛肉",
    "mealType": "dinner",
    "category": "meat",
    "servingSize": 128.0,
    "servingUnit": "g",
    "calories": 193,
    "protein": 25.5,
    "carbs": 1.1,
    "fat": 8.9,
    "isPreset": true,
    "per100": {
      "calories": 151,
      "protein": 19.9,
      "carbs": 0.9,
      "fat": 6.9,
      "fiber": 0.1,
      "sodium": 417
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168607,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "牛腩",
        "grams": 120
      },
      {
        "name": "酱油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清蒸鲈鱼",
    "mealType": "dinner",
    "category": "meat",
    "servingSize": 160.0,
    "servingUnit": "g",
    "calories": 192,
    "protein": 28.1,
    "carbs": 0.2,
    "fat": 8.0,
    "isPreset": true,
    "per100": {
      "calories": 120,
      "protein": 17.5,
      "carbs": 0.2,
      "fat": 5.0,
      "fiber": 0.0,
      "sodium": 235
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171411,
        174277,
        175142
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鲈鱼",
        "grams": 150
      },
      {
        "name": "酱油",
        "grams": 5
      },
      {
        "name": "大豆油",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "白灼大虾",
    "mealType": "dinner",
    "category": "meat",
    "servingSize": 163.0,
    "servingUnit": "g",
    "calories": 136,
    "protein": 30.9,
    "carbs": 1.3,
    "fat": 0.8,
    "isPreset": true,
    "per100": {
      "calories": 83,
      "protein": 19.0,
      "carbs": 0.8,
      "fat": 0.5,
      "fiber": 0.1,
      "sodium": 380
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169231,
        174277,
        175179
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "虾仁",
        "grams": 150
      },
      {
        "name": "酱油",
        "grams": 8
      },
      {
        "name": "生姜",
        "grams": 5
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "铁板/爆炒鱿鱼",
    "mealType": "dinner",
    "category": "meat",
    "servingSize": 246.0,
    "servingUnit": "g",
    "calories": 232,
    "protein": 22.8,
    "carbs": 11.7,
    "fat": 10.1,
    "isPreset": true,
    "per100": {
      "calories": 94,
      "protein": 9.3,
      "carbs": 4.8,
      "fat": 4.1,
      "fiber": 0.6,
      "sodium": 115
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170000,
        170427,
        171411,
        174223,
        174529
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鱿鱼",
        "grams": 140
      },
      {
        "name": "洋葱",
        "grams": 50
      },
      {
        "name": "青椒",
        "grams": 40
      },
      {
        "name": "大豆油",
        "grams": 8
      },
      {
        "name": "蚝油",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "香煎鳕鱼",
    "mealType": "dinner",
    "category": "meat",
    "servingSize": 156.0,
    "servingUnit": "g",
    "calories": 176,
    "protein": 26.7,
    "carbs": 0.0,
    "fat": 7.0,
    "isPreset": true,
    "per100": {
      "calories": 113,
      "protein": 17.1,
      "carbs": 0.0,
      "fat": 4.5,
      "fiber": 0.0,
      "sodium": 52
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171413,
        171955
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鳕鱼",
        "grams": 150
      },
      {
        "name": "橄榄油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "便利店关东煮拼盘",
    "mealType": "dinner",
    "category": "packaged",
    "servingSize": 475.0,
    "servingUnit": "g",
    "calories": 279,
    "protein": 31.7,
    "carbs": 11.2,
    "fat": 13.0,
    "isPreset": true,
    "per100": {
      "calories": 59,
      "protein": 6.7,
      "carbs": 2.4,
      "fat": 2.7,
      "fiber": 0.8,
      "sodium": 52
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        168451,
        168457,
        171077,
        171287,
        172475
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "白萝卜",
        "grams": 100
      },
      {
        "name": "海带",
        "grams": 50
      },
      {
        "name": "北豆腐",
        "grams": 70
      },
      {
        "name": "鸡蛋",
        "grams": 55
      },
      {
        "name": "鸡胸肉",
        "grams": 50
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "方便面（牛肉味 1 包）",
    "mealType": "dinner",
    "category": "packaged",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 473,
    "protein": 9.6,
    "carbs": 53.6,
    "fat": 24.5,
    "isPreset": true,
    "per100": {
      "calories": 473,
      "protein": 9.6,
      "carbs": 53.6,
      "fat": 24.5,
      "fiber": 1.8,
      "sodium": 2077
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R2100201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "泡麵(牛肉口味)",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蒸山药",
    "mealType": "dinner",
    "category": "staple",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 110,
    "protein": 3.9,
    "carbs": 22.5,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 73,
      "protein": 2.6,
      "carbs": 15.0,
      "fat": 0.1,
      "fiber": 1.3,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "B0100203"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "山藥(大汕3號)",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蒸栗子南瓜",
    "mealType": "dinner",
    "category": "staple",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 172,
    "protein": 2.8,
    "carbs": 41.4,
    "fat": 0.4,
    "isPreset": true,
    "per100": {
      "calories": 86,
      "protein": 1.4,
      "carbs": 20.7,
      "fat": 0.2,
      "fiber": 3.3,
      "sodium": 1
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "E6300103"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "栗子南瓜",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蒸芋头",
    "mealType": "dinner",
    "category": "staple",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 170,
    "protein": 3.5,
    "carbs": 34.2,
    "fat": 1.8,
    "isPreset": true,
    "per100": {
      "calories": 113,
      "protein": 2.3,
      "carbs": 22.8,
      "fat": 1.2,
      "fiber": 2.9,
      "sodium": 5
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "B0500201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "小芋頭(山芋)",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "凉拌黑木耳",
    "mealType": "dinner",
    "category": "vegetable",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 61,
    "protein": 1.1,
    "carbs": 14.9,
    "fat": 0.1,
    "isPreset": true,
    "per100": {
      "calories": 51,
      "protein": 0.9,
      "carbs": 12.4,
      "fat": 0.1,
      "fiber": 12.3,
      "sodium": 35
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "G0100201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷凍木耳",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "干锅花菜",
    "mealType": "dinner",
    "category": "vegetable",
    "servingSize": 221.0,
    "servingUnit": "g",
    "calories": 266,
    "protein": 6.3,
    "carbs": 9.2,
    "fat": 23.8,
    "isPreset": true,
    "per100": {
      "calories": 120,
      "protein": 2.8,
      "carbs": 4.2,
      "fat": 10.8,
      "fiber": 1.7,
      "sodium": 177
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        167812,
        169986,
        171411,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "花菜",
        "grams": 180
      },
      {
        "name": "猪五花肉",
        "grams": 25
      },
      {
        "name": "大豆油",
        "grams": 10
      },
      {
        "name": "酱油",
        "grams": 6
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清炒丝瓜",
    "mealType": "dinner",
    "category": "vegetable",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 38,
    "protein": 2.2,
    "carbs": 7.8,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 19,
      "protein": 1.1,
      "carbs": 3.9,
      "fat": 0.1,
      "fiber": 1.0,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "E6800101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "絲瓜",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "清炒苦瓜",
    "mealType": "dinner",
    "category": "vegetable",
    "servingSize": 180.0,
    "servingUnit": "g",
    "calories": 36,
    "protein": 1.6,
    "carbs": 7.6,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 20,
      "protein": 0.9,
      "carbs": 4.2,
      "fat": 0.1,
      "fiber": 3.6,
      "sodium": 1
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "E6500201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "苦瓜(青皮)",
        "grams": 180
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "白灼秋葵",
    "mealType": "dinner",
    "category": "vegetable",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 54,
    "protein": 3.2,
    "carbs": 11.3,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 36,
      "protein": 2.1,
      "carbs": 7.5,
      "fat": 0.1,
      "fiber": 3.7,
      "sodium": 9
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "E7600101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "黃秋葵",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "冬瓜茶",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 350.0,
    "servingUnit": "ml",
    "calories": 116,
    "protein": 0.0,
    "carbs": 29.1,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 33,
      "protein": 0.0,
      "carbs": 8.3,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 16
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0702801"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冬瓜茶",
        "grams": 350
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "可乐",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 330.0,
    "servingUnit": "ml",
    "calories": 168,
    "protein": 0.0,
    "carbs": 42.2,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 51,
      "protein": 0.0,
      "carbs": 12.8,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 7
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0600101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "可樂",
        "grams": 330
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "啤酒",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 330.0,
    "servingUnit": "ml",
    "calories": 162,
    "protein": 0.0,
    "carbs": 29.4,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 49,
      "protein": 0.0,
      "carbs": 8.9,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 3
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R9900102"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "啤酒",
        "grams": 330
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "手打柠檬茶（微糖）",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 445.0,
    "servingUnit": "ml",
    "calories": 84,
    "protein": 0.4,
    "carbs": 21.3,
    "fat": 0.1,
    "isPreset": true,
    "per100": {
      "calories": 19,
      "protein": 0.1,
      "carbs": 4.8,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 3
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169098,
        169655,
        173227
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "茶汤",
        "grams": 380
      },
      {
        "name": "橙汁",
        "grams": 50
      },
      {
        "name": "白砂糖",
        "grams": 15
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "无糖乌龙茶（东方树叶）",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 500.0,
    "servingUnit": "ml",
    "calories": 0,
    "protein": 0.0,
    "carbs": 0.0,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 0,
      "protein": 0.0,
      "carbs": 0.0,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0700801"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "烏龍茶茶湯",
        "grams": 500
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "无糖红茶",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 500.0,
    "servingUnit": "ml",
    "calories": 0,
    "protein": 0.5,
    "carbs": 0.0,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 0,
      "protein": 0.1,
      "carbs": 0.0,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0700501"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "紅茶茶湯",
        "grams": 500
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "无糖绿茶",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 500.0,
    "servingUnit": "ml",
    "calories": 0,
    "protein": 0.5,
    "carbs": 0.0,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 0,
      "protein": 0.1,
      "carbs": 0.0,
      "fat": 0.0,
      "fiber": 0.0,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0701301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "綠茶茶湯",
        "grams": 500
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "橙汁",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 250.0,
    "servingUnit": "ml",
    "calories": 120,
    "protein": 1.5,
    "carbs": 26.8,
    "fat": 0.8,
    "isPreset": true,
    "per100": {
      "calories": 48,
      "protein": 0.6,
      "carbs": 10.7,
      "fat": 0.3,
      "fiber": 0.3,
      "sodium": 8
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0100401"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "柳橙汁(100%)",
        "grams": 250
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "珍珠奶茶（半糖）",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 500.0,
    "servingUnit": "ml",
    "calories": 420,
    "protein": 1.0,
    "carbs": 72.5,
    "fat": 13.5,
    "isPreset": true,
    "per100": {
      "calories": 84,
      "protein": 0.2,
      "carbs": 14.5,
      "fat": 2.7,
      "fiber": 0.0,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0702101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "珍珠奶茶(去冰,半糖)",
        "grams": 500
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "珍珠奶茶（微糖）",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 500.0,
    "servingUnit": "ml",
    "calories": 375,
    "protein": 1.0,
    "carbs": 67.5,
    "fat": 11.5,
    "isPreset": true,
    "per100": {
      "calories": 75,
      "protein": 0.2,
      "carbs": 13.5,
      "fat": 2.3,
      "fiber": 0.0,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "O0702001"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "珍珠奶茶(去冰,微糖)",
        "grams": 500
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "生椰拿铁（不另加糖）",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 358.0,
    "servingUnit": "ml",
    "calories": 269,
    "protein": 2.6,
    "carbs": 11.4,
    "fat": 25.6,
    "isPreset": true,
    "per100": {
      "calories": 75,
      "protein": 0.7,
      "carbs": 3.2,
      "fat": 7.2,
      "fiber": 0.0,
      "sodium": 5
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169655,
        170173,
        171890
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "黑咖啡",
        "grams": 150
      },
      {
        "name": "椰浆",
        "grams": 120
      },
      {
        "name": "白砂糖",
        "grams": 8
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "轻乳茶（鲜奶茶·微糖）",
    "mealType": "snack",
    "category": "beverage",
    "servingSize": 452.0,
    "servingUnit": "ml",
    "calories": 147,
    "protein": 5.0,
    "carbs": 20.5,
    "fat": 5.2,
    "isPreset": true,
    "per100": {
      "calories": 32,
      "protein": 1.1,
      "carbs": 4.5,
      "fat": 1.2,
      "fiber": 0.0,
      "sodium": 17
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169655,
        171265,
        173227
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "茶汤",
        "grams": 280
      },
      {
        "name": "牛奶",
        "grams": 160
      },
      {
        "name": "白砂糖",
        "grams": 12
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "烤鸡翅（2 个）",
    "mealType": "snack",
    "category": "fast-food",
    "servingSize": 130.0,
    "servingUnit": "g",
    "calories": 245,
    "protein": 21.5,
    "carbs": 3.6,
    "fat": 15.5,
    "isPreset": true,
    "per100": {
      "calories": 188,
      "protein": 16.6,
      "carbs": 2.8,
      "fat": 11.9,
      "fiber": 0.0,
      "sodium": 331
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169640,
        172390,
        174277
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡翅",
        "grams": 120
      },
      {
        "name": "酱油",
        "grams": 6
      },
      {
        "name": "蜂蜜",
        "grams": 4
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "薯条",
    "mealType": "snack",
    "category": "fast-food",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 312,
    "protein": 3.4,
    "carbs": 41.4,
    "fat": 14.7,
    "isPreset": true,
    "per100": {
      "calories": 312,
      "protein": 3.4,
      "carbs": 41.4,
      "fat": 14.7,
      "fiber": 3.8,
      "sodium": 210
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170698
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "薯条",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "圣女果（小番茄）",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 51,
    "protein": 1.4,
    "carbs": 12.2,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 34,
      "protein": 0.9,
      "carbs": 8.1,
      "fat": 0.1,
      "fiber": 1.6,
      "sodium": 6
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "E7400403"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "櫻桃小番茄",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "木瓜",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 66,
    "protein": 1.0,
    "carbs": 17.6,
    "fat": 0.0,
    "isPreset": true,
    "per100": {
      "calories": 33,
      "protein": 0.5,
      "carbs": 8.8,
      "fat": 0.0,
      "fiber": 1.4,
      "sodium": 3
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D0200103"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "木瓜(8月取樣)",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "桃",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 77,
    "protein": 1.8,
    "carbs": 19.2,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 51,
      "protein": 1.2,
      "carbs": 12.8,
      "fat": 0.1,
      "fiber": 1.7,
      "sodium": 7
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D2800202"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "玫瑰桃",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "梨",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 124,
    "protein": 0.6,
    "carbs": 33.0,
    "fat": 0.4,
    "isPreset": true,
    "per100": {
      "calories": 62,
      "protein": 0.3,
      "carbs": 16.5,
      "fat": 0.2,
      "fiber": 2.6,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D3000101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "西洋梨(青皮)",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "樱桃 / 车厘子",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 90,
    "protein": 1.4,
    "carbs": 22.9,
    "fat": 0.4,
    "isPreset": true,
    "per100": {
      "calories": 75,
      "protein": 1.2,
      "carbs": 19.1,
      "fat": 0.3,
      "fiber": 1.3,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D3300101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "櫻桃",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "橙子",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 66,
    "protein": 1.2,
    "carbs": 16.5,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 44,
      "protein": 0.8,
      "carbs": 11.0,
      "fat": 0.1,
      "fiber": 2.1,
      "sodium": 5
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D3600101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "柳橙",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "牛油果（半个）",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 67,
    "protein": 1.1,
    "carbs": 5.0,
    "fat": 5.4,
    "isPreset": true,
    "per100": {
      "calories": 84,
      "protein": 1.4,
      "carbs": 6.3,
      "fat": 6.8,
      "fiber": 2.9,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D0900301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "酪梨(室溫存放3天)",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "猕猴桃",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 56,
    "protein": 1.1,
    "carbs": 14.0,
    "fat": 0.3,
    "isPreset": true,
    "per100": {
      "calories": 56,
      "protein": 1.1,
      "carbs": 14.0,
      "fat": 0.3,
      "fiber": 2.7,
      "sodium": 3
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D0500201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "奇異果",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "红心芭乐（番石榴）",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 180.0,
    "servingUnit": "g",
    "calories": 76,
    "protein": 1.4,
    "carbs": 19.3,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 42,
      "protein": 0.8,
      "carbs": 10.7,
      "fat": 0.1,
      "fiber": 3.9,
      "sodium": 1
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D1500301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "紅心芭樂",
        "grams": 180
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "芒果",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 78,
    "protein": 1.2,
    "carbs": 19.5,
    "fat": 0.3,
    "isPreset": true,
    "per100": {
      "calories": 52,
      "protein": 0.8,
      "carbs": 13.0,
      "fat": 0.2,
      "fiber": 1.4,
      "sodium": 8
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D2100403"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "金煌芒果",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "苹果",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 180.0,
    "servingUnit": "g",
    "calories": 88,
    "protein": 0.4,
    "carbs": 23.6,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 49,
      "protein": 0.2,
      "carbs": 13.1,
      "fat": 0.1,
      "fiber": 1.3,
      "sodium": 3
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D3200404"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "富士蘋果",
        "grams": 180
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "草莓",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 59,
    "protein": 1.5,
    "carbs": 14.0,
    "fat": 0.3,
    "isPreset": true,
    "per100": {
      "calories": 39,
      "protein": 1.0,
      "carbs": 9.3,
      "fat": 0.2,
      "fiber": 1.8,
      "sodium": 7
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D1400101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "草莓",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "荔枝（6 颗）",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 68,
    "protein": 1.2,
    "carbs": 17.3,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 68,
      "protein": 1.2,
      "carbs": 17.3,
      "fat": 0.2,
      "fiber": 0.8,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D2200101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "玉荷苞荔枝",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "葡萄",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 150.0,
    "servingUnit": "g",
    "calories": 78,
    "protein": 0.8,
    "carbs": 20.6,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 52,
      "protein": 0.5,
      "carbs": 13.7,
      "fat": 0.1,
      "fiber": 0.4,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D1700302"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "意大利葡萄",
        "grams": 150
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "蓝莓",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 53,
    "protein": 0.5,
    "carbs": 13.6,
    "fat": 0.3,
    "isPreset": true,
    "per100": {
      "calories": 53,
      "protein": 0.5,
      "carbs": 13.6,
      "fat": 0.3,
      "fiber": 1.8,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D5000101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "藍莓(台灣)",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "西瓜",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 300.0,
    "servingUnit": "g",
    "calories": 81,
    "protein": 2.1,
    "carbs": 19.5,
    "fat": 0.6,
    "isPreset": true,
    "per100": {
      "calories": 27,
      "protein": 0.7,
      "carbs": 6.5,
      "fat": 0.2,
      "fiber": 0.5,
      "sodium": 1
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D1900204"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "鳳光西瓜",
        "grams": 300
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "香蕉",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 120.0,
    "servingUnit": "g",
    "calories": 82,
    "protein": 1.6,
    "carbs": 20.5,
    "fat": 0.2,
    "isPreset": true,
    "per100": {
      "calories": 68,
      "protein": 1.3,
      "carbs": 17.1,
      "fat": 0.2,
      "fiber": 1.6,
      "sodium": 0
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D0800501"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "北蕉(7天)",
        "grams": 120
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "龙眼（桂圆）",
    "mealType": "snack",
    "category": "fruit",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 72,
    "protein": 1.1,
    "carbs": 18.0,
    "fat": 0.4,
    "isPreset": true,
    "per100": {
      "calories": 72,
      "protein": 1.1,
      "carbs": 18.0,
      "fat": 0.4,
      "fiber": 1.8,
      "sodium": 3
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "D2300101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "龍眼",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "五香豆干（2 块）",
    "mealType": "snack",
    "category": "meat",
    "servingSize": 70.0,
    "servingUnit": "g",
    "calories": 138,
    "protein": 13.3,
    "carbs": 1.5,
    "fat": 8.8,
    "isPreset": true,
    "per100": {
      "calories": 197,
      "protein": 19.0,
      "carbs": 2.1,
      "fat": 12.5,
      "fiber": 0.0,
      "sodium": 123
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R4700301"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "黑豆干",
        "grams": 70
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "即食鸡胸肉（1 袋）",
    "mealType": "snack",
    "category": "packaged",
    "servingSize": 101.0,
    "servingUnit": "g",
    "calories": 120,
    "protein": 22.5,
    "carbs": 0.0,
    "fat": 2.6,
    "isPreset": true,
    "per100": {
      "calories": 119,
      "protein": 22.3,
      "carbs": 0.0,
      "fat": 2.6,
      "fiber": 0.0,
      "sodium": 428
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171077,
        173468
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "鸡胸肉",
        "grams": 100
      },
      {
        "name": "盐",
        "grams": 1
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "即食海苔（10 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 10.0,
    "servingUnit": "g",
    "calories": 28,
    "protein": 4.7,
    "carbs": 3.2,
    "fat": 0.4,
    "isPreset": true,
    "per100": {
      "calories": 278,
      "protein": 46.5,
      "carbs": 32.1,
      "fat": 3.7,
      "fiber": 26.5,
      "sodium": 387
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "F9900201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "壽司海苔片",
        "grams": 10
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "原味杏仁（25 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 25.0,
    "servingUnit": "g",
    "calories": 145,
    "protein": 5.3,
    "carbs": 5.4,
    "fat": 12.5,
    "isPreset": true,
    "per100": {
      "calories": 579,
      "protein": 21.2,
      "carbs": 21.6,
      "fat": 49.9,
      "fiber": 12.5,
      "sodium": 1
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170567
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "杏仁",
        "grams": 25
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "原味腰果（1 把 25 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 25.0,
    "servingUnit": "g",
    "calories": 142,
    "protein": 4.1,
    "carbs": 8.8,
    "fat": 10.9,
    "isPreset": true,
    "per100": {
      "calories": 566,
      "protein": 16.4,
      "carbs": 35.2,
      "fat": 43.7,
      "fiber": 5.0,
      "sodium": 10
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "C0810101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "原味腰果",
        "grams": 25
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "原味酸奶",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 200.0,
    "servingUnit": "g",
    "calories": 122,
    "protein": 6.9,
    "carbs": 9.3,
    "fat": 6.5,
    "isPreset": true,
    "per100": {
      "calories": 61,
      "protein": 3.5,
      "carbs": 4.7,
      "fat": 3.3,
      "fiber": 0.0,
      "sodium": 46
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        171284
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "原味酸奶",
        "grams": 200
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "开心果（1 把 25 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 25.0,
    "servingUnit": "g",
    "calories": 150,
    "protein": 5.6,
    "carbs": 5.0,
    "fat": 13.2,
    "isPreset": true,
    "per100": {
      "calories": 601,
      "protein": 22.4,
      "carbs": 20.1,
      "fat": 52.7,
      "fiber": 13.6,
      "sodium": 462
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "C0710101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "開心果",
        "grams": 25
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "核桃仁（25 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 25.0,
    "servingUnit": "g",
    "calories": 164,
    "protein": 3.8,
    "carbs": 3.4,
    "fat": 16.3,
    "isPreset": true,
    "per100": {
      "calories": 654,
      "protein": 15.2,
      "carbs": 13.7,
      "fat": 65.2,
      "fiber": 6.7,
      "sodium": 2
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        170187
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "核桃",
        "grams": 25
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "消化饼干",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 30.0,
    "servingUnit": "g",
    "calories": 129,
    "protein": 2.0,
    "carbs": 23.3,
    "fat": 3.2,
    "isPreset": true,
    "per100": {
      "calories": 430,
      "protein": 6.7,
      "carbs": 77.7,
      "fat": 10.6,
      "fiber": 3.4,
      "sodium": 516
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        174957
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "消化饼干",
        "grams": 30
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "熟花生（30 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 30.0,
    "servingUnit": "g",
    "calories": 170,
    "protein": 7.7,
    "carbs": 4.8,
    "fat": 14.8,
    "isPreset": true,
    "per100": {
      "calories": 567,
      "protein": 25.8,
      "carbs": 16.1,
      "fat": 49.2,
      "fiber": 8.5,
      "sodium": 18
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        172430
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "花生",
        "grams": 30
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "瓜子仁（25 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 25.0,
    "servingUnit": "g",
    "calories": 141,
    "protein": 6.7,
    "carbs": 6.5,
    "fat": 9.8,
    "isPreset": true,
    "per100": {
      "calories": 564,
      "protein": 26.8,
      "carbs": 25.8,
      "fat": 39.3,
      "fiber": 19.7,
      "sodium": 637
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R7101701"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "甘草葵瓜子(帶殼)",
        "grams": 25
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "糖炒栗子（100 g）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 209,
    "protein": 4.2,
    "carbs": 46.3,
    "fat": 0.8,
    "isPreset": true,
    "per100": {
      "calories": 209,
      "protein": 4.2,
      "carbs": 46.3,
      "fat": 0.8,
      "fiber": 5.7,
      "sodium": 2
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R7100601"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "糖炒栗子",
        "grams": 100
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "苏打饼干（3 片）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 30.0,
    "servingUnit": "g",
    "calories": 154,
    "protein": 2.3,
    "carbs": 19.4,
    "fat": 7.4,
    "isPreset": true,
    "per100": {
      "calories": 512,
      "protein": 7.8,
      "carbs": 64.5,
      "fat": 24.7,
      "fiber": 2.8,
      "sodium": 388
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q4100701"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "蘇打餅乾(蔬菜)",
        "grams": 30
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "薯片",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 30.0,
    "servingUnit": "g",
    "calories": 166,
    "protein": 1.6,
    "carbs": 16.7,
    "fat": 10.3,
    "isPreset": true,
    "per100": {
      "calories": 553,
      "protein": 5.2,
      "carbs": 55.8,
      "fat": 34.3,
      "fiber": 2.2,
      "sodium": 383
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "Q4200201"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "洋芋片",
        "grams": 30
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "黑巧克力",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 20.0,
    "servingUnit": "g",
    "calories": 111,
    "protein": 1.1,
    "carbs": 12.1,
    "fat": 6.5,
    "isPreset": true,
    "per100": {
      "calories": 556,
      "protein": 5.5,
      "carbs": 60.5,
      "fat": 32.4,
      "fiber": 6.5,
      "sodium": 6
    },
    "source": {
      "name": "USDA FoodData Central",
      "version": "SR Legacy (2018-04)",
      "ids": [
        169592
      ],
      "url": "https://fdc.nal.usda.gov/"
    },
    "ingredients": [
      {
        "name": "黑巧克力",
        "grams": 20
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "黑芝麻汤圆（4 颗）",
    "mealType": "snack",
    "category": "snack-dessert",
    "servingSize": 80.0,
    "servingUnit": "g",
    "calories": 282,
    "protein": 3.8,
    "carbs": 37.4,
    "fat": 13.0,
    "isPreset": true,
    "per100": {
      "calories": 352,
      "protein": 4.8,
      "carbs": 46.7,
      "fat": 16.3,
      "fiber": 0.9,
      "sodium": 3
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "R0900101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "冷凍芝麻湯圓",
        "grams": 80
      }
    ],
    "dataVersion": 4
  },
  {
    "name": "盐水毛豆（1 盘）",
    "mealType": "snack",
    "category": "vegetable",
    "servingSize": 100.0,
    "servingUnit": "g",
    "calories": 129,
    "protein": 14.6,
    "carbs": 12.5,
    "fat": 3.3,
    "isPreset": true,
    "per100": {
      "calories": 129,
      "protein": 14.6,
      "carbs": 12.5,
      "fat": 3.3,
      "fiber": 6.4,
      "sodium": 1
    },
    "source": {
      "name": "食品營養成分資料庫 TFND",
      "version": "食品藥物管理署（2025-10）",
      "ids": [
        "H1100101"
      ],
      "url": "https://data.fda.gov.tw/"
    },
    "ingredients": [
      {
        "name": "毛豆仁",
        "grams": 100
      }
    ],
    "dataVersion": 4
  }
];

export default presetRecipes;
