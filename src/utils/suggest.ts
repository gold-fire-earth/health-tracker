import type { Recipe } from '../db/database';

export interface SuggestionItem {
  recipe: Recipe;
  servings: number;
}

export interface Suggestion {
  items: SuggestionItem[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  gapProtein: number;
  gapCalories: number;
  headline: string;
  note: string;
}

const density = (r: Recipe) => (r.calories > 0 ? (r.protein * 4) / r.calories : 0);

interface Params {
  recipes: Recipe[];
  proteinTarget: number;
  proteinConsumed: number;
  calorieTarget: number;
  calorieConsumed: number;
  burned: number;
  excludeIds?: number[];
  count?: number;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/**
 * 规则式建议：在「剩余热量」里挑蛋白密度最高的几样真实食谱。
 * 不编造营养学结论，只做「缺口 → 食物」的匹配；换一组会给出不同组合。
 */
export function buildSuggestions({
  recipes,
  proteinTarget,
  proteinConsumed,
  calorieTarget,
  calorieConsumed,
  burned,
  excludeIds = [],
  count = 3,
}: Params): Suggestion[] {
  const gapProtein = Math.max(0, proteinTarget - proteinConsumed);
  const gapCalories = Math.max(0, calorieTarget - calorieConsumed + burned);
  const excluded = new Set(excludeIds);

  const pool = recipes.filter((r) => r.calories > 0 && r.protein > 0);
  const anchors = pool
    .filter((r) => !excluded.has(r.id ?? -1) && r.protein >= 10 && r.calories <= 400)
    .sort((a, b) => density(b) - density(a))
    .slice(0, 8);
  const lean = pool
    .filter((r) => r.protein >= 15 && r.calories <= 250)
    .sort((a, b) => density(b) - density(a));
  const vegetables = pool.filter((r) => r.category === 'vegetable').slice(0, 4);
  const staples = pool
    .filter((r) => r.category === 'staple' && r.calories <= 300)
    .sort((a, b) => a.calories - b.calories);

  if (gapCalories <= 0) {
    return [
      {
        items: [],
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        gapProtein: Math.round(gapProtein),
        gapCalories: 0,
        headline: '今天的热量额度用完了。',
        note: '再吃就会超标；如果确实饿，先记下来，明天从早餐找回来。',
      },
    ];
  }

  const combos: Suggestion[] = [];
  const usedSignature = new Set<string>();

  const pushCombo = (items: SuggestionItem[]) => {
    const sig = items.map((i) => i.recipe.id).sort().join('-');
    if (!sig || usedSignature.has(sig)) return;
    usedSignature.add(sig);
    const totals = items.reduce(
      (acc, i) => ({
        calories: acc.calories + i.recipe.calories * i.servings,
        protein: acc.protein + i.recipe.protein * i.servings,
        carbs: acc.carbs + i.recipe.carbs * i.servings,
        fat: acc.fat + i.recipe.fat * i.servings,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
    // 放不下就整体按比例缩到 0.5 份为步进
    let scale = 1;
    if (totals.calories > gapCalories) {
      scale = Math.max(0.5, Math.floor((gapCalories / totals.calories) * 2) / 2);
    }
    const finalItems = items.map((i) => ({ ...i, servings: round1(i.servings * scale) }));
    const finalTotals = finalItems.reduce(
      (acc, i) => ({
        calories: acc.calories + i.recipe.calories * i.servings,
        protein: acc.protein + i.recipe.protein * i.servings,
        carbs: acc.carbs + i.recipe.carbs * i.servings,
        fat: acc.fat + i.recipe.fat * i.servings,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
    combos.push({
      items: finalItems,
      calories: Math.round(finalTotals.calories),
      protein: Math.round(finalTotals.protein),
      carbs: Math.round(finalTotals.carbs),
      fat: Math.round(finalTotals.fat),
      gapProtein: Math.round(gapProtein),
      gapCalories: Math.round(gapCalories),
      headline: '',
      note: '',
    });
  };

  anchors.forEach((anchor, index) => {
    if (combos.length >= count) return;
    const items: SuggestionItem[] = [{ recipe: anchor, servings: 1 }];
    let calories = anchor.calories;
    let protein = anchor.protein;

    if (gapCalories - calories > 80) {
      const complement = lean.find(
        (r) => r.id !== anchor.id && !items.some((i) => i.recipe.id === r.id) && r.calories + calories <= gapCalories,
      );
      if (complement && gapProtein - protein > 12) {
        items.push({ recipe: complement, servings: 1 });
        calories += complement.calories;
        protein += complement.protein;
      }
    }
    if (vegetables.length && gapCalories - calories > 50) {
      const veg = vegetables[index % vegetables.length];
      if (!items.some((i) => i.recipe.id === veg.id)) {
        items.push({ recipe: veg, servings: 1 });
        calories += veg.calories;
      }
    }
    pushCombo(items);

    if (staples.length && gapCalories - calories > 160 && combos.length < count) {
      const staple = staples[index % staples.length];
      if (!items.some((i) => i.recipe.id === staple.id)) {
        pushCombo([...items, { recipe: staple, servings: 1 }]);
      }
    }
  });

  // 缺口很小的时候，给一组轻的
  if (gapProtein <= 12 && vegetables.length && combos.length < count) {
    pushCombo([{ recipe: lean[0] ?? recipes[0], servings: 0.5 }]);
  }

  return combos.slice(0, count).map((c) => {
    const names = c.items.map((i) => `${i.recipe.name}${i.servings !== 1 ? ` ${i.servings} 份` : ''}`);
    const nameText = names.join('、');
    let headline: string;
    if (gapProtein <= 8) {
      headline = `蛋白已经够了。${nameText}，热量还剩 ${c.gapCalories} kcal。`;
    } else if (c.gapCalories < 250) {
      headline = `只剩 ${c.gapCalories} kcal 了，优先补蛋白：${nameText}。`;
    } else if (c.protein < gapProtein * 0.55) {
      headline = `还差 ${c.gapProtein} g 蛋白。${nameText}，先补上一半。`;
    } else {
      headline = `还差 ${c.gapProtein} g 蛋白。${nameText}，热量仍有余量。`;
    }
    return {
      ...c,
      headline,
      note: `按 ${Math.round(calorieTarget)} kcal 目标与 ${Math.round(proteinTarget)} g 蛋白目标计算`,
    };
  });
}
