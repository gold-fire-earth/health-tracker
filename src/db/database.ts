import Dexie, { Table } from 'dexie';

export type Category =
  | 'breakfast'
  | 'staple'
  | 'meat'
  | 'home-cooking'
  | 'vegetable'
  | 'hotpot'
  | 'fast-food'
  | 'packaged'
  | 'fruit'
  | 'snack-dessert'
  | 'beverage';

export const CATEGORY_LABELS: Record<Category, string> = {
  breakfast: '🥟 早餐',
  staple: '🍚 主食',
  meat: '🥩 肉类蛋白',
  'home-cooking': '🍳 家常菜',
  vegetable: '🥬 蔬菜',
  hotpot: '🍲 火锅',
  'fast-food': '🍔 快餐',
  packaged: '📦 包装速食',
  fruit: '🍑 水果',
  'snack-dessert': '🍰 零食甜品',
  beverage: '🥤 饮品',
};

/** 不带 emoji 的分类名：页面上用这一套，保持版面的安静。 */
export const CATEGORY_NAMES: Record<Category, string> = {
  breakfast: '早餐',
  staple: '主食',
  meat: '肉类蛋白',
  'home-cooking': '家常菜',
  vegetable: '蔬菜',
  hotpot: '火锅',
  'fast-food': '快餐',
  packaged: '包装速食',
  fruit: '水果',
  'snack-dessert': '零食甜品',
  beverage: '饮品',
};

export type CookingMethod =
  | 'steamed'
  | 'boiled'
  | 'stir-fried'
  | 'deep-fried'
  | 'baked'
  | 'raw'
  | 'stewed'
  | 'other';

export interface Recipe {
  id?: number;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  category: Category;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: number;
  servingUnit: string;
  isPreset: boolean;
  /** 常见份量参照提示（如“约 1 小碗”），未填时由前端按分类与克数推断。 */
  portionHint?: string;
  /** 烹饪方式，未填时由前端按菜名关键词推断。 */
  cookingMethod?: CookingMethod;
  /** 自建食谱可选本地压缩缩略图（JPEG Data URL，<= 160px）。 */
  imageDataUrl?: string;
  /** 每 100 g 营养值：内置食谱随数据版本生成，自建条目可空。 */
  per100?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sodium: number;
  };
  source?: {
    name: string;
    version: string;
    ids: Array<number | string>;
    url: string;
  };
  ingredients?: Array<{ name: string; grams: number }>;
  dataVersion?: number;
}

export interface FoodLog {
  id?: number;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recipeId: number;
  recipeName: string;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: number;
}

export interface ActivityLog {
  id?: number;
  date: string;
  activityType: string;
  duration: number;
  caloriesBurned: number;
  note: string;
  createdAt: number;
}

export interface WeightLog {
  id?: number;
  date: string;
  weight: number;
  createdAt: number;
}

export interface UserProfile {
  id?: number;
  displayName?: string;
  height: number;
  weight: number;
  age: number;
  gender: 'male' | 'female';
  activityLevel: 1 | 2 | 3 | 4 | 5;
  goal: 'lose' | 'maintain' | 'gain';
}

export interface DailyTarget {
  id?: number;
  date: string;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}

class HealthDB extends Dexie {
  recipes!: Table<Recipe, number>;
  foodLogs!: Table<FoodLog, number>;
  activityLogs!: Table<ActivityLog, number>;
  weightLogs!: Table<WeightLog, number>;
  userProfile!: Table<UserProfile, number>;
  dailyTargets!: Table<DailyTarget, number>;

  constructor() {
    super('HealthTrackerDB');
    this.version(1).stores({
      recipes: '++id, mealType, name, isPreset',
      foodLogs: '++id, date, mealType, [date+mealType]',
      activityLogs: '++id, date',
      userProfile: '++id',
      dailyTargets: '++id, date',
    });
    this.version(2).stores({
      recipes: '++id, mealType, category, name, isPreset',
      foodLogs: '++id, date, mealType, [date+mealType]',
      activityLogs: '++id, date',
      userProfile: '++id',
      dailyTargets: '++id, date',
    });
    this.version(3).stores({
      recipes: '++id, mealType, category, name, isPreset',
      foodLogs: '++id, date, mealType, [date+mealType]',
      activityLogs: '++id, date',
      weightLogs: '++id, date',
      userProfile: '++id',
      dailyTargets: '++id, date',
    });
  }
}

export const db = new HealthDB();