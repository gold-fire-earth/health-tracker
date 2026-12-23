import { describe, it, expect } from 'vitest';
import { estimateMeal, estimateMealLocally } from '../aiEstimate';
import type { Recipe } from '../../db/database';

const makeRecipe = (
  overrides: Partial<Recipe> &
    Pick<
      Recipe,
      'id' | 'name' | 'calories' | 'protein' | 'carbs' | 'fat' | 'servingSize' | 'servingUnit'
    >,
): Recipe => ({
  mealType: 'lunch',
  category: 'home-cooking',
  isPreset: true,
  ...overrides,
});

const rice = makeRecipe({
  id: 1,
  name: '米饭',
  calories: 200,
  protein: 4,
  carbs: 44,
  fat: 0.4,
  servingSize: 150,
  servingUnit: 'g',
  category: 'staple',
});

const tomatoEgg = makeRecipe({
  id: 2,
  name: '番茄炒蛋',
  calories: 220,
  protein: 10,
  carbs: 12,
  fat: 14,
  servingSize: 200,
  servingUnit: 'g',
});

const egg = makeRecipe({
  id: 3,
  name: '鸡蛋',
  calories: 70,
  protein: 6,
  carbs: 0.5,
  fat: 5,
  servingSize: 50,
  servingUnit: 'g',
  category: 'breakfast',
  mealType: 'breakfast',
});

const chicken = makeRecipe({
  id: 4,
  name: '鸡胸肉',
  calories: 165,
  protein: 31,
  carbs: 0,
  fat: 3.6,
  servingSize: 100,
  servingUnit: 'g',
  category: 'meat',
});

const latte = makeRecipe({
  id: 5,
  name: '拿铁',
  calories: 200,
  protein: 10,
  carbs: 20,
  fat: 8,
  servingSize: 350,
  servingUnit: 'ml',
  category: 'beverage',
  mealType: 'breakfast',
});

const recipes = [rice, tomatoEgg, egg, chicken, latte];

describe('estimateMealLocally', () => {
  it('splits multiple dishes and parses Chinese fractions and no-sugar modifier', () => {
    const result = estimateMealLocally(
      '半碗米饭 + 一份番茄炒蛋 + 一杯无糖拿铁',
      recipes,
    );

    expect(result.source).toBe('local');
    expect(result.items).toHaveLength(3);

    expect(result.items[0]).toEqual({
      name: '米饭',
      calories: 100,
      protein: 2,
      carbs: 22,
      fat: 0.2,
      servings: 0.5,
      servingLabel: '半碗',
      matchedRecipeId: 1,
      confidence: 'local-match',
    });

    expect(result.items[1]).toEqual({
      name: '番茄炒蛋',
      calories: 220,
      protein: 10,
      carbs: 12,
      fat: 14,
      servings: 1,
      servingLabel: '一份',
      matchedRecipeId: 2,
      confidence: 'local-match',
    });

    // 无糖：热量 × 0.75，蛋白/碳水/脂肪不变，份量为 1 杯。
    expect(result.items[2]).toEqual({
      name: '拿铁',
      calories: 150,
      protein: 10,
      carbs: 20,
      fat: 8,
      servings: 1,
      servingLabel: '一杯',
      matchedRecipeId: 5,
      confidence: 'local-match',
    });
    expect(result.note).toContain('3 项');
  });

  it('splits on Chinese enumeration comma, comma, plus, spaces, newlines, and 和/配/加', () => {
    const result = estimateMealLocally(
      '米饭、鸡蛋，鸡胸肉 + 番茄炒蛋 米饭和鸡蛋配鸡胸肉加米饭\n鸡蛋',
      recipes,
    );

    expect(result.items).toHaveLength(9);
    expect(result.items.map((item) => item.matchedRecipeId)).toEqual([
      1, 3, 4, 2, 1, 3, 4, 1, 3,
    ]);
    expect(result.items.every((item) => item.confidence === 'local-match')).toBe(true);
  });

  it('parses numeric and Chinese quantities in prefix position', () => {
    const numeric = estimateMealLocally('1份米饭 2份鸡蛋 1.5份鸡胸肉', recipes);
    expect(numeric.items.map((item) => item.matchedRecipeId)).toEqual([1, 3, 4]);
    expect(numeric.items.map((item) => item.servings)).toEqual([1, 2, 1.5]);

    const chinese = estimateMealLocally('两份米饭、三份鸡胸肉、二份鸡蛋', recipes);
    expect(chinese.items.map((item) => item.matchedRecipeId)).toEqual([1, 4, 3]);
    expect(chinese.items.map((item) => item.servings)).toEqual([2, 3, 2]);
  });

  it('converts explicit gram and milliliter amounts by recipe servingSize', () => {
    const grams = estimateMealLocally('200g 鸡胸肉', recipes);
    expect(grams.items).toHaveLength(1);
    expect(grams.items[0]).toMatchObject({
      name: '鸡胸肉',
      calories: 330,
      protein: 62,
      carbs: 0,
      fat: 7.2,
      servings: 2,
      servingLabel: '200g',
      matchedRecipeId: 4,
      confidence: 'local-match',
    });

    const milliliters = estimateMealLocally('350ml 拿铁', recipes);
    expect(milliliters.items).toHaveLength(1);
    expect(milliliters.items[0]).toMatchObject({
      name: '拿铁',
      calories: 200,
      protein: 10,
      carbs: 20,
      fat: 8,
      servings: 1,
      servingLabel: '350ml',
      matchedRecipeId: 5,
      confidence: 'local-match',
    });
  });

  it('supports postfix quantities such as 米饭半碗', () => {
    const result = estimateMealLocally('米饭半碗', recipes);
    expect(result.items).toHaveLength(1);
    expect(result.items[0]).toMatchObject({
      name: '米饭',
      calories: 100,
      protein: 2,
      carbs: 22,
      fat: 0.2,
      servings: 0.5,
      servingLabel: '半碗',
      matchedRecipeId: 1,
    });
  });

  it('applies 少糖/微糖/三分糖 calorie modifier', () => {
    for (const text of ['微糖拿铁', '少糖拿铁', '三分糖拿铁']) {
      const result = estimateMealLocally(text, recipes);
      expect(result.items).toHaveLength(1);
      expect(result.items[0].matchedRecipeId).toBe(5);
      expect(result.items[0].calories).toBe(170); // round(200 * 0.85)
      expect(result.items[0].protein).toBe(10);
    }
  });

  it('matches the longest recipe name first so 鸡蛋 does not steal 番茄炒蛋', () => {
    const weEggFirst = estimateMealLocally('番茄炒蛋', [egg, tomatoEgg]);
    expect(weEggFirst.items).toHaveLength(1);
    expect(weEggFirst.items[0].name).toBe('番茄炒蛋');
    expect(weEggFirst.items[0].matchedRecipeId).toBe(2);

    const withEgg = estimateMealLocally('鸡蛋', [tomatoEgg, egg]);
    expect(withEgg.items).toHaveLength(1);
    expect(withEgg.items[0].name).toBe('鸡蛋');
    expect(withEgg.items[0].matchedRecipeId).toBe(3);
  });

  it('matches bidirectionally when the recipe name contains the input text', () => {
    const latteCoffee = makeRecipe({
      id: 6,
      name: '拿铁咖啡（无糖）',
      calories: 151,
      protein: 10.5,
      carbs: 11.9,
      fat: 7,
      servingSize: 350,
      servingUnit: 'ml',
      category: 'beverage',
      mealType: 'breakfast',
    });
    const result = estimateMealLocally('一杯拿铁', [latteCoffee, rice]);

    expect(result.items).toHaveLength(1);
    expect(result.items[0].name).toBe('拿铁咖啡（无糖）');
    expect(result.items[0].matchedRecipeId).toBe(6);
    expect(result.items[0].confidence).toBe('local-match');
  });

  it('keeps unmatched items with a conservative fallback estimate', () => {
    const result = estimateMealLocally('神秘料理 + 米饭', recipes);

    expect(result.items).toHaveLength(2);
    expect(result.items[0]).toEqual({
      name: '神秘料理',
      calories: 250,
      protein: 10,
      carbs: 30,
      fat: 9,
      servings: 1,
      servingLabel: '1份',
      confidence: 'local-fallback',
      note: '未在本地库命中，可入账后微调',
    });
    expect(result.items[0].matchedRecipeId).toBeUndefined();
    expect(result.items[1].matchedRecipeId).toBe(1);
    expect(result.note).toContain('1 项未命中');
  });

  it('returns an empty result for empty or separator-only input', () => {
    for (const input of ['', '   ', '\n\t', '、、 + ']) {
      const result = estimateMealLocally(input, recipes);
      expect(result.items).toEqual([]);
      expect(result.source).toBe('local');
      expect(result.note).toBeTruthy();
    }
  });

  it('falls back to local estimation through the async API when no endpoint is configured', async () => {
    const result = await estimateMeal('半碗米饭', 'lunch', recipes);
    expect(result.source).toBe('local');
    expect(result.items).toHaveLength(1);
    expect(result.items[0]).toMatchObject({
      name: '米饭',
      calories: 100,
      matchedRecipeId: 1,
      confidence: 'local-match',
    });
  });
});
