import { describe, it, expect } from 'vitest';
import { buildHealthCsv, csvCell } from '../csv';
import type { ActivityLog, FoodLog, WeightLog } from '../../db/database';

const MEAL_FOOD: FoodLog = {
  id: 1,
  date: '2026-01-01',
  mealType: 'breakfast',
  recipeId: 11,
  recipeName: '燕麦, "牛奶"',
  servings: 1,
  calories: 300,
  protein: 10,
  carbs: 50,
  fat: 6,
  createdAt: 1767225600000,
};

const DINNER_FOOD: FoodLog = {
  id: 2,
  date: '2026-01-03',
  mealType: 'dinner',
  recipeId: 12,
  recipeName: '番茄炒蛋',
  servings: 1.5,
  calories: 200,
  protein: 12,
  carbs: 10,
  fat: 14,
  createdAt: 1767312000000,
};

const RUN: ActivityLog = {
  id: 1,
  date: '2026-01-02',
  activityType: '跑步',
  duration: 30,
  caloriesBurned: 250,
  note: '户外, 早上',
  createdAt: 1767312000000,
};

const WEIGHT: WeightLog = {
  id: 1,
  date: '2026-01-02',
  weight: 70.5,
  createdAt: 1767312000000,
};

const LATER_WEIGHT: WeightLog = {
  id: 2,
  date: '2026-01-04',
  weight: 70.1,
  createdAt: 1767398400000,
};

const HEADER =
  '日期,类型,餐段/运动,名称,份数/时长,热量(kcal),蛋白(g),碳水(g),脂肪(g),体重(kg),备注';

describe('csvCell', () => {
  it('returns plain text and numbers unchanged', () => {
    expect(csvCell('燕麦')).toBe('燕麦');
    expect(csvCell(42)).toBe('42');
    expect(csvCell(1.5)).toBe('1.5');
  });

  it('returns empty string for null and undefined', () => {
    expect(csvCell(null)).toBe('');
    expect(csvCell(undefined)).toBe('');
  });

  it('quotes cells containing commas', () => {
    expect(csvCell('户外, 早上')).toBe('"户外, 早上"');
  });

  it('doubles internal quotes and wraps the cell in quotes', () => {
    expect(csvCell('He said "hi"')).toBe('"He said ""hi"""');
    expect(csvCell('"')).toBe('""""');
  });

  it('quotes cells containing newlines', () => {
    expect(csvCell('第一行\n第二行')).toBe('"第一行\n第二行"');
    expect(csvCell('第一行\r\n第二行')).toBe('"第一行\r\n第二行"');
  });

  it('handles combined commas, quotes, and newlines', () => {
    expect(csvCell('a, "b"\nc')).toBe('"a, ""b""\nc"');
  });
});

describe('buildHealthCsv', () => {
  it('starts with a UTF-8 BOM followed by the exact header', () => {
    const csv = buildHealthCsv({ foodLogs: [], activityLogs: [], weightLogs: [] });

    expect(csv.charCodeAt(0)).toBe(0xfeff);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv.slice(1)).toBe(HEADER);
    expect(csv.split('\r\n')).toHaveLength(1);
  });

  it('returns only the BOM and header for empty data', () => {
    const csv = buildHealthCsv({ foodLogs: [], activityLogs: [], weightLogs: [] });

    expect(csv).toBe(`\uFEFF${HEADER}`);
  });

  it('builds food, activity, and weight rows sorted by date ascending', () => {
    const csv = buildHealthCsv({
      foodLogs: [DINNER_FOOD, MEAL_FOOD],
      activityLogs: [RUN],
      weightLogs: [LATER_WEIGHT, WEIGHT],
    });

    expect(csv.slice(1).split('\r\n')).toEqual([
      HEADER,
      '2026-01-01,饮食,早餐,"燕麦, ""牛奶""",1,300,10,50,6,,',
      '2026-01-02,运动,跑步,,30,250,,,,,"户外, 早上"',
      '2026-01-02,体重,,,,,,,,70.5,',
      '2026-01-03,饮食,晚餐,番茄炒蛋,1.5,300,18,15,21,,',
      '2026-01-04,体重,,,,,,,,70.1,',
    ]);
  });

  it('escapes commas, quotes, and newlines in output rows with CRLF line breaks', () => {
    const trickyFood: FoodLog = {
      ...MEAL_FOOD,
      id: 3,
      date: '2026-01-05',
      recipeName: '吐司, "全麦"\n加蛋',
    };
    const csv = buildHealthCsv({
      foodLogs: [trickyFood],
      activityLogs: [],
      weightLogs: [],
    });

    expect(csv).toContain('2026-01-05,饮食,早餐,"吐司, ""全麦""\n加蛋",1,300,10,50,6,,');
    expect(csv.slice(1).split('\r\n')).toHaveLength(2);
  });

  it('scales food macros by servings and rounds to one decimal', () => {
    const food: FoodLog = {
      ...DINNER_FOOD,
      id: 4,
      date: '2026-01-06',
      servings: 0.5,
      calories: 200.3,
      protein: 12.1,
      carbs: 10,
      fat: 14.4,
    };
    const csv = buildHealthCsv({
      foodLogs: [food],
      activityLogs: [],
      weightLogs: [],
    });

    // 200.3*0.5=100.15 -> 100.2; 12.1*0.5=6.05 -> 6.1; 10*0.5=5; 14.4*0.5=7.2
    expect(csv.slice(1).split('\r\n')[1]).toBe(
      '2026-01-06,饮食,晚餐,番茄炒蛋,0.5,100.2,6.1,5,7.2,,',
    );
  });

  it('does not mutate the input arrays while sorting', () => {
    const foodLogs = [DINNER_FOOD, MEAL_FOOD];
    const weightLogs = [LATER_WEIGHT, WEIGHT];

    buildHealthCsv({ foodLogs, activityLogs: [RUN], weightLogs });

    expect(foodLogs.map((l) => l.date)).toEqual(['2026-01-03', '2026-01-01']);
    expect(weightLogs.map((l) => l.date)).toEqual(['2026-01-04', '2026-01-02']);
  });
});
