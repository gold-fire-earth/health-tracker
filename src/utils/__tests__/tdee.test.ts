import { describe, it, expect } from 'vitest';
import {
  calcActivityCalories,
  calcBMR,
  calcCalorieTarget,
  calcMacroTargets,
  calcTDEE,
} from '../tdee';
import type { UserProfile } from '../../db/database';

const baseProfile: UserProfile = {
  height: 175,
  weight: 70,
  age: 30,
  gender: 'male',
  activityLevel: 3,
  goal: 'maintain',
};

describe('calcBMR', () => {
  it('computes the male Mifflin-St Jeor formula', () => {
    // 10*70 + 6.25*175 - 5*30 + 5 = 1648.75
    expect(calcBMR({ ...baseProfile, gender: 'male' })).toBe(1648.75);
  });

  it('computes the female Mifflin-St Jeor formula', () => {
    // 10*70 + 6.25*175 - 5*30 - 161 = 1482.75
    expect(calcBMR({ ...baseProfile, gender: 'female' })).toBe(1482.75);
  });

  it('handles different body values', () => {
    // 800 + 1125 - 125 + 5 = 1805
    expect(
      calcBMR({ ...baseProfile, weight: 80, height: 180, age: 25 }),
    ).toBe(1805);
  });
});

describe('calcTDEE', () => {
  it('rounds BMR times each activity multiplier', () => {
    const expected: Record<number, number> = {
      1: 1979, // 1648.75 * 1.2 = 1978.5 -> 1979
      2: 2267, // 1648.75 * 1.375 = 2267.03125
      3: 2556, // 1648.75 * 1.55 = 2555.5625
      4: 2844, // 1648.75 * 1.725 = 2844.09375
      5: 3133, // 1648.75 * 1.9 = 3132.625
    };

    for (const level of [1, 2, 3, 4, 5] as const) {
      expect(
        calcTDEE({ ...baseProfile, activityLevel: level }),
      ).toBe(expected[level]);
    }
  });

  it('uses the correct BMR for females', () => {
    // 1482.75 * 1.2 = 1779.3 -> 1779
    expect(
      calcTDEE({ ...baseProfile, gender: 'female', activityLevel: 1 }),
    ).toBe(1779);
  });
});

describe('calcCalorieTarget', () => {
  it('applies goal adjustments to TDEE', () => {
    // TDEE = 2556
    expect(calcCalorieTarget({ ...baseProfile, goal: 'maintain' })).toBe(2556);
    expect(calcCalorieTarget({ ...baseProfile, goal: 'lose' })).toBe(2056);
    expect(calcCalorieTarget({ ...baseProfile, goal: 'gain' })).toBe(2856);
  });

  it('enforces the 1200 kcal minimum target floor', () => {
    const smallFemale: UserProfile = {
      height: 150,
      weight: 40,
      age: 60,
      gender: 'female',
      activityLevel: 1,
      goal: 'lose',
    };
    // BMR = 400 + 937.5 - 300 - 161 = 876.5
    // TDEE = round(876.5 * 1.2) = round(1051.8) = 1052
    // 1052 - 500 = 552 -> clamped to 1200
    expect(calcBMR(smallFemale)).toBe(876.5);
    expect(calcTDEE(smallFemale)).toBe(1052);
    expect(calcCalorieTarget(smallFemale)).toBe(1200);
  });

  it('does not clamp a target above the floor', () => {
    const higher: UserProfile = {
      height: 150,
      weight: 60,
      age: 60,
      gender: 'female',
      activityLevel: 1,
      goal: 'maintain',
    };
    // BMR = 600 + 937.5 - 300 - 161 = 1076.5
    // TDEE = round(1076.5 * 1.2) = round(1291.8) = 1292
    expect(calcCalorieTarget(higher)).toBe(1292);
  });
});

describe('calcMacroTargets', () => {
  it('uses weight-based protein for maintain with 30% fat and remaining carbs', () => {
    const targets = calcMacroTargets({ ...baseProfile, goal: 'maintain' });
    // calories = 2556
    // protein = round(70 * 1.6) = 112 (cap = round(2556 * 0.35 / 4) = 224)
    // fat = round(2556 * 0.30 / 9) = round(85.2) = 85
    // remaining = 2556 - 112*4 - 85*9 = 1343
    // carbs = round(1343 / 4) = round(335.75) = 336
    expect(targets).toEqual({
      calorieTarget: 2556,
      proteinTarget: 112,
      carbsTarget: 336,
      fatTarget: 85,
    });
  });

  it('uses 2.0 g/kg protein when losing and 1.8 g/kg when gaining', () => {
    const lose = calcMacroTargets({ ...baseProfile, goal: 'lose' });
    // calories = 2056
    // protein = round(70 * 2.0) = 140 (cap = round(2056 * 0.35 / 4) = 180)
    // fat = round(2056 * 0.30 / 9) = round(68.533...) = 69
    // remaining = 2056 - 560 - 621 = 875 -> carbs = round(218.75) = 219
    expect(lose).toEqual({
      calorieTarget: 2056,
      proteinTarget: 140,
      carbsTarget: 219,
      fatTarget: 69,
    });

    const gain = calcMacroTargets({ ...baseProfile, goal: 'gain' });
    // calories = 2856
    // protein = round(70 * 1.8) = 126 (cap = round(2856 * 0.35 / 4) = 250)
    // fat = round(2856 * 0.30 / 9) = round(95.2) = 95
    // remaining = 2856 - 504 - 855 = 1497 -> carbs = round(374.25) = 374
    expect(gain).toEqual({
      calorieTarget: 2856,
      proteinTarget: 126,
      carbsTarget: 374,
      fatTarget: 95,
    });
  });

  it('caps protein at 35% of calories', () => {
    const heavy: UserProfile = {
      height: 150,
      weight: 100,
      age: 70,
      gender: 'female',
      activityLevel: 1,
      goal: 'lose',
    };
    // BMR = 1000 + 937.5 - 350 - 161 = 1426.5
    // TDEE = round(1426.5 * 1.2) = round(1711.8) = 1712
    // calories = 1712 - 500 = 1212
    // raw protein = round(100 * 2.0) = 200
    // cap = round(1212 * 0.35 / 4) = round(106.05) = 106
    // fat = round(1212 * 0.30 / 9) = round(40.4) = 40
    // remaining = 1212 - 106*4 - 40*9 = 428 -> carbs = round(107) = 107
    const targets = calcMacroTargets(heavy);
    expect(targets).toEqual({
      calorieTarget: 1212,
      proteinTarget: 106,
      carbsTarget: 107,
      fatTarget: 40,
    });
    expect(targets.proteinTarget).toBeLessThan(200);
  });

  it('never produces negative carbs', () => {
    const targets = calcMacroTargets({
      height: 150,
      weight: 300,
      age: 80,
      gender: 'female',
      activityLevel: 1,
      goal: 'lose',
    });
    expect(targets.carbsTarget).toBeGreaterThanOrEqual(0);
    expect(targets.proteinTarget * 4 + targets.fatTarget * 9).toBeLessThanOrEqual(
      targets.calorieTarget,
    );
  });
});

describe('calcActivityCalories', () => {
  it('computes MET * weight * hours and rounds', () => {
    expect(calcActivityCalories(6, 70, 30)).toBe(210);
    // 3.5 * 60 * 0.75 = 157.5 -> 158
    expect(calcActivityCalories(3.5, 60, 45)).toBe(158);
    // 5 * 72.5 * (20/60) = 120.833... -> 121
    expect(calcActivityCalories(5, 72.5, 20)).toBe(121);
    expect(calcActivityCalories(1, 50, 10)).toBe(8);
  });

  it('returns 0 for zero duration', () => {
    expect(calcActivityCalories(8, 80, 0)).toBe(0);
  });
});
