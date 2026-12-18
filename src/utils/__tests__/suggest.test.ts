import { describe, it, expect } from 'vitest';
import { buildSuggestions } from '../suggest';
import type { Recipe } from '../../db/database';

const makeRecipe = (
  overrides: Partial<Recipe> & Pick<Recipe, 'id' | 'name' | 'calories' | 'protein'>,
): Recipe => ({
  mealType: 'lunch',
  category: 'meat',
  carbs: 0,
  fat: 0,
  servingSize: 100,
  servingUnit: 'g',
  isPreset: false,
  ...overrides,
});

const chicken = makeRecipe({
  id: 1,
  name: '鸡胸肉',
  calories: 165,
  protein: 31,
  carbs: 0,
  fat: 3.6,
  category: 'meat',
  mealType: 'lunch',
});

const eggWhite = makeRecipe({
  id: 2,
  name: '鸡蛋白',
  calories: 100,
  protein: 20,
  carbs: 1,
  fat: 0,
  category: 'breakfast',
  mealType: 'breakfast',
});

const broccoli = makeRecipe({
  id: 3,
  name: '西兰花',
  calories: 40,
  protein: 4,
  carbs: 7,
  fat: 0.4,
  category: 'vegetable',
  mealType: 'dinner',
});

const rice = makeRecipe({
  id: 4,
  name: '米饭',
  calories: 200,
  protein: 4,
  carbs: 44,
  fat: 0.4,
  category: 'staple',
  mealType: 'lunch',
});

describe('buildSuggestions', () => {
  it('returns a 0-item exhausted headline when no calories remain', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken, eggWhite],
      proteinTarget: 120,
      proteinConsumed: 60,
      calorieTarget: 1800,
      calorieConsumed: 1800,
      burned: 0,
    });

    expect(suggestions).toHaveLength(1);
    expect(suggestions[0]).toEqual({
      items: [],
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      gapProtein: 60,
      gapCalories: 0,
      headline: '今天的热量额度用完了。',
      note: '再吃就会超标；如果确实饿，先记下来，明天从早餐找回来。',
    });
  });

  it('treats over-consumption and burned calories at or above the gap as exhausted', () => {
    const atLimit = buildSuggestions({
      recipes: [chicken],
      proteinTarget: 100,
      proteinConsumed: 40,
      calorieTarget: 1000,
      calorieConsumed: 1200,
      burned: 200,
    });
    expect(atLimit).toHaveLength(1);
    expect(atLimit[0].items).toEqual([]);
    expect(atLimit[0].gapCalories).toBe(0);
    expect(atLimit[0].headline).toBe('今天的热量额度用完了。');

    const over = buildSuggestions({
      recipes: [chicken],
      proteinTarget: 100,
      proteinConsumed: 40,
      calorieTarget: 1000,
      calorieConsumed: 1500,
      burned: 0,
    });
    expect(over).toHaveLength(1);
    expect(over[0].items).toEqual([]);
    expect(over[0].gapCalories).toBe(0);
  });

  it('includes burned calories in the remaining calorie gap', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1500,
      burned: 150,
    });
    expect(suggestions).toHaveLength(1);
    expect(suggestions[0].gapCalories).toBe(650);
    expect(suggestions[0].gapProtein).toBe(50);
    // 2000 - 1500 + 150 = 650 remaining
  });

  it('builds protein-gap combos from anchor, lean complement, vegetable, and staple', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken, eggWhite, broccoli, rice],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1200,
      burned: 0,
    });

    // Two unique combos: [eggWhite, chicken, broccoli] and that plus rice.
    // The second anchor would produce the same signatures and is deduped.
    expect(suggestions).toHaveLength(2);

    const first = suggestions[0];
    expect(first.items.map((i) => i.recipe.id)).toEqual([2, 1, 3]);
    expect(first.items.map((i) => i.servings)).toEqual([1, 1, 1]);
    expect(first.calories).toBe(305);
    expect(first.protein).toBe(55);
    expect(first.carbs).toBe(8);
    expect(first.fat).toBe(4);
    expect(first.gapProtein).toBe(50);
    expect(first.gapCalories).toBe(800);
    expect(first.headline).toBe('还差 50 g 蛋白。鸡蛋白、鸡胸肉、西兰花，热量仍有余量。');
    expect(first.note).toBe('按 2000 kcal 目标与 100 g 蛋白目标计算');

    const second = suggestions[1];
    expect(second.items.map((i) => i.recipe.id)).toEqual([2, 1, 3, 4]);
    expect(second.calories).toBe(505);
    expect(second.protein).toBe(59);
    expect(second.carbs).toBe(52);
    expect(second.fat).toBe(4);
  });

  it('adds a lean complement when the anchor alone leaves a protein gap > 12 g', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken, eggWhite],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1200,
      burned: 0,
    });

    expect(suggestions).toHaveLength(1);
    expect(suggestions[0].items.map((i) => i.recipe.name)).toEqual(['鸡蛋白', '鸡胸肉']);
    expect(suggestions[0].calories).toBe(265);
    expect(suggestions[0].protein).toBe(51);
    expect(suggestions[0].gapCalories).toBe(800);
  });

  it('scales down to 0.5 servings when the calories left are tight', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1900,
      burned: 0,
    });

    expect(suggestions).toHaveLength(1);
    const suggestion = suggestions[0];
    expect(suggestion.items).toHaveLength(1);
    expect(suggestion.items[0].recipe.id).toBe(1);
    expect(suggestion.items[0].servings).toBe(0.5);
    expect(suggestion.calories).toBe(83); // round(165 * 0.5) = round(82.5)
    expect(suggestion.protein).toBe(16); // round(31 * 0.5) = round(15.5)
    expect(suggestion.fat).toBe(2); // round(3.6 * 0.5) = round(1.8)
    expect(suggestion.gapCalories).toBe(100);
    expect(suggestion.headline).toBe('只剩 100 kcal 了，优先补蛋白：鸡胸肉 0.5 份。');
  });

  it('keeps the 0.5 serving minimum even when the calorie budget is tiny', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1990,
      burned: 0,
    });

    expect(suggestions).toHaveLength(1);
    expect(suggestions[0].gapCalories).toBe(10);
    expect(suggestions[0].items[0].servings).toBe(0.5);
    expect(suggestions[0].calories).toBe(83);
  });

  it('excludes recipes listed in excludeIds from anchors', () => {
    const excluded = makeRecipe({
      id: 10,
      name: '被排除的菜',
      calories: 120,
      protein: 12,
      category: 'meat',
    });
    const kept = makeRecipe({
      id: 11,
      name: '保留的菜',
      calories: 200,
      protein: 16,
      category: 'meat',
    });

    const withoutExclusion = buildSuggestions({
      recipes: [excluded, kept],
      proteinTarget: 100,
      proteinConsumed: 100,
      calorieTarget: 2000,
      calorieConsumed: 1400,
      burned: 0,
    });
    expect(withoutExclusion).toHaveLength(2);
    expect(withoutExclusion.some((s) => s.items.some((i) => i.recipe.id === 10))).toBe(true);

    const withExclusion = buildSuggestions({
      recipes: [excluded, kept],
      proteinTarget: 100,
      proteinConsumed: 100,
      calorieTarget: 2000,
      calorieConsumed: 1400,
      burned: 0,
      excludeIds: [10],
    });
    expect(withExclusion).toHaveLength(1);
    expect(withExclusion[0].items.map((i) => i.recipe.id)).toEqual([11]);
    expect(
      withExclusion.some((s) => s.items.some((i) => i.recipe.id === 10)),
    ).toBe(false);
  });

  it('returns no suggestions when all eligible recipes are excluded', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken, eggWhite],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1200,
      burned: 0,
      excludeIds: [1, 2],
    });
    expect(suggestions).toEqual([]);
  });

  it('deduplicates combos that contain the same recipe set in a different order', () => {
    // Both anchors pick each other as complement, producing the same set {eggWhite, chicken}.
    const suggestions = buildSuggestions({
      recipes: [chicken, eggWhite],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1200,
      burned: 0,
      count: 5,
    });

    expect(suggestions).toHaveLength(1);
    const ids = suggestions[0].items.map((i) => i.recipe.id).sort().join('-');
    expect(ids).toBe('1-2');
  });

  it('returns only unique combos and respects the default count of 3', () => {
    const anchors = [
      makeRecipe({ id: 21, name: 'A', calories: 100, protein: 10 }),
      makeRecipe({ id: 22, name: 'B', calories: 150, protein: 20 }),
      makeRecipe({ id: 23, name: 'C', calories: 200, protein: 15 }),
      makeRecipe({ id: 24, name: 'D', calories: 300, protein: 12 }),
    ];

    const suggestions = buildSuggestions({
      recipes: anchors,
      proteinTarget: 100,
      proteinConsumed: 100,
      calorieTarget: 2000,
      calorieConsumed: 1100,
      burned: 0,
    });

    expect(suggestions).toHaveLength(3);
    const signatures = suggestions.map((s) =>
      s.items.map((i) => i.recipe.id).sort().join('-'),
    );
    expect(new Set(signatures).size).toBe(signatures.length);
  });

  it('respects a custom count and returns all unique combos when count is larger', () => {
    const anchors = [
      makeRecipe({ id: 21, name: 'A', calories: 100, protein: 10 }),
      makeRecipe({ id: 22, name: 'B', calories: 150, protein: 20 }),
      makeRecipe({ id: 23, name: 'C', calories: 200, protein: 15 }),
      makeRecipe({ id: 24, name: 'D', calories: 300, protein: 12 }),
    ];

    const two = buildSuggestions({
      recipes: anchors,
      proteinTarget: 100,
      proteinConsumed: 100,
      calorieTarget: 2000,
      calorieConsumed: 1100,
      burned: 0,
      count: 2,
    });
    expect(two).toHaveLength(2);

    const all = buildSuggestions({
      recipes: anchors,
      proteinTarget: 100,
      proteinConsumed: 100,
      calorieTarget: 2000,
      calorieConsumed: 1100,
      burned: 0,
      count: 10,
    });
    expect(all).toHaveLength(4);
    const signatures = all.map((s) =>
      s.items.map((i) => i.recipe.id).sort().join('-'),
    );
    expect(new Set(signatures).size).toBe(4);
  });

  it('uses the protein-already-met headline when gapProtein <= 8', () => {
    const suggestions = buildSuggestions({
      recipes: [chicken, broccoli],
      proteinTarget: 100,
      proteinConsumed: 96,
      calorieTarget: 2000,
      calorieConsumed: 1500,
      burned: 0,
    });

    expect(suggestions).toHaveLength(2);
    expect(suggestions[0].protein).toBe(35);
    expect(suggestions[0].headline).toBe('蛋白已经够了。鸡胸肉、西兰花，热量还剩 500 kcal。');

    // Small protein gap with vegetables adds a light half-serving option.
    expect(suggestions[1].items).toHaveLength(1);
    expect(suggestions[1].items[0].recipe.id).toBe(1);
    expect(suggestions[1].items[0].servings).toBe(0.5);
    expect(suggestions[1].headline).toBe('蛋白已经够了。鸡胸肉 0.5 份，热量还剩 500 kcal。');
  });

  it('uses the "first half" headline when the combo covers less than 55% of the protein gap', () => {
    const lowProtein = makeRecipe({
      id: 30,
      name: '小食',
      calories: 100,
      protein: 10,
      category: 'snack-dessert',
      mealType: 'snack',
    });

    const suggestions = buildSuggestions({
      recipes: [lowProtein],
      proteinTarget: 100,
      proteinConsumed: 50,
      calorieTarget: 2000,
      calorieConsumed: 1400,
      burned: 0,
    });

    expect(suggestions).toHaveLength(1);
    expect(suggestions[0].protein).toBe(10);
    expect(suggestions[0].headline).toBe('还差 50 g 蛋白。小食，先补上一半。');
  });
});
