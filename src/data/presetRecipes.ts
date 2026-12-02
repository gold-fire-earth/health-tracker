import type { Recipe } from '../db/database';

/**
 * 内置食谱（数据版本 3，2026-12-02）：
 * - 单一食材/可直接测量的食物：食品營養成分資料庫 TFND（台灣食藥署）
 * - 混合菜品：食材克数 × USDA FoodData Central SR Legacy
 * 生成脚本 scripts/food-data/build.py；说明见 doc/food-data.md。
 */
export const PRESET_DATA_VERSION = 3;

const presetRecipes: Omit<Recipe, 'id'>[] = [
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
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
    "dataVersion": 3
  }
];

export default presetRecipes;
