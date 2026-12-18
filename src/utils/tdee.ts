import type { UserProfile } from '../db/database';

const ACTIVITY_MULTIPLIERS: Record<number, number> = {
  1: 1.2,   // sedentary
  2: 1.375, // light
  3: 1.55,  // moderate
  4: 1.725, // active
  5: 1.9,   // very active
};

const GOAL_ADJUSTMENTS: Record<string, number> = {
  lose: -500,
  maintain: 0,
  gain: 300,
};

/** 按体重（g/kg）设定每日蛋白目标，避免高热量预算下按比例算出过高蛋白。 */
const PROTEIN_G_PER_KG: Record<UserProfile['goal'], number> = {
  lose: 2.0,
  maintain: 1.6,
  gain: 1.8,
};

const FAT_CALORIE_RATIO = 0.30;
const MAX_PROTEIN_CALORIE_RATIO = 0.35;
const MIN_CALORIE_TARGET = 1200;

export function calcBMR(p: UserProfile): number {
  if (p.gender === 'male') {
    return 10 * p.weight + 6.25 * p.height - 5 * p.age + 5;
  }
  return 10 * p.weight + 6.25 * p.height - 5 * p.age - 161;
}

export function calcTDEE(p: UserProfile): number {
  return Math.round(calcBMR(p) * ACTIVITY_MULTIPLIERS[p.activityLevel]);
}

export function calcCalorieTarget(p: UserProfile): number {
  return Math.max(MIN_CALORIE_TARGET, calcTDEE(p) + GOAL_ADJUSTMENTS[p.goal]);
}

export function calcMacroTargets(p: UserProfile) {
  const calories = calcCalorieTarget(p);
  const rawProtein = Math.round(p.weight * PROTEIN_G_PER_KG[p.goal]);
  const maxProtein = Math.round((calories * MAX_PROTEIN_CALORIE_RATIO) / 4);
  const proteinTarget = Math.min(rawProtein, maxProtein);
  const fatTarget = Math.round((calories * FAT_CALORIE_RATIO) / 9);
  const remainingCalories = Math.max(0, calories - proteinTarget * 4 - fatTarget * 9);
  const carbsTarget = Math.round(remainingCalories / 4);
  return {
    calorieTarget: calories,
    proteinTarget,
    carbsTarget,
    fatTarget,
  };
}

export function calcActivityCalories(met: number, weightKg: number, durationMin: number): number {
  return Math.round(met * weightKg * (durationMin / 60));
}

export const ACTIVITY_LEVEL_LABELS: Record<number, string> = {
  1: '久坐 (几乎不运动)',
  2: '轻度 (每周1-2次)',
  3: '中度 (每周3-5次)',
  4: '活跃 (每周6-7次)',
  5: '高强度 (每天高强度训练)',
};

export const GOAL_LABELS: Record<string, string> = {
  lose: '减脂',
  maintain: '保持',
  gain: '增肌',
};
