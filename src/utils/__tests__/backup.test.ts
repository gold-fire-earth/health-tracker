import { describe, it, expect } from 'vitest';
import { validateBackup } from '../backup';
import type {
  ActivityLog,
  DailyTarget,
  FoodLog,
  Recipe,
  UserProfile,
  WeightLog,
} from '../../db/database';

const recipe: Recipe = {
  id: 1,
  name: '测试食谱',
  mealType: 'lunch',
  category: 'meat',
  calories: 300,
  protein: 25,
  carbs: 20,
  fat: 10,
  servingSize: 100,
  servingUnit: 'g',
  isPreset: false,
};

const foodLog: FoodLog = {
  id: 1,
  date: '2026-01-01',
  mealType: 'breakfast',
  recipeId: 1,
  recipeName: '测试食谱',
  servings: 1,
  calories: 300,
  protein: 25,
  carbs: 20,
  fat: 10,
  createdAt: 1767225600000,
};

const activityLog: ActivityLog = {
  id: 1,
  date: '2026-01-01',
  activityType: '跑步',
  duration: 30,
  caloriesBurned: 250,
  note: '',
  createdAt: 1767225600000,
};

const weightLog: WeightLog = {
  id: 1,
  date: '2026-01-01',
  weight: 70.5,
  createdAt: 1767225600000,
};

const userProfile: UserProfile = {
  id: 1,
  height: 175,
  weight: 70,
  age: 30,
  gender: 'male',
  activityLevel: 3,
  goal: 'maintain',
};

const dailyTarget: DailyTarget = {
  id: 1,
  date: '2026-01-01',
  calorieTarget: 2000,
  proteinTarget: 150,
  carbsTarget: 250,
  fatTarget: 60,
};

const validV2 = {
  app: 'health-tracker' as const,
  version: 2 as const,
  exportedAt: '2026-01-02T03:04:05.000Z',
  tables: {
    recipes: [recipe],
    foodLogs: [foodLog],
    activityLogs: [activityLog],
    weightLogs: [weightLog],
    userProfile: [userProfile],
    dailyTargets: [dailyTarget],
  },
};

const TABLE_KEYS = [
  'recipes',
  'foodLogs',
  'activityLogs',
  'weightLogs',
  'userProfile',
  'dailyTargets',
] as const;

describe('validateBackup', () => {
  it('accepts a valid v2 backup and returns all six tables', () => {
    const result = validateBackup(validV2);

    expect(result).toEqual(validV2);
    expect(result.app).toBe('health-tracker');
    expect(result.version).toBe(2);
    expect(result.exportedAt).toBe('2026-01-02T03:04:05.000Z');
    expect(result.tables.recipes).toEqual([recipe]);
    expect(result.tables.foodLogs).toEqual([foodLog]);
    expect(result.tables.activityLogs).toEqual([activityLog]);
    expect(result.tables.weightLogs).toEqual([weightLog]);
    expect(result.tables.userProfile).toEqual([userProfile]);
    expect(result.tables.dailyTargets).toEqual([dailyTarget]);
  });

  it('fills exportedAt when it is missing from a valid v2 backup', () => {
    const { exportedAt: _omit, ...withoutExportedAt } = validV2;
    const result = validateBackup(withoutExportedAt);

    expect(typeof result.exportedAt).toBe('string');
    expect(Number.isNaN(Date.parse(result.exportedAt))).toBe(false);
    expect(result.version).toBe(2);
  });

  it('upgrades a v1 backup with an empty weightLogs table', () => {
    const v1 = {
      app: 'health-tracker',
      version: 1,
      exportedAt: '2025-05-06T07:08:09.000Z',
      tables: {
        recipes: [recipe],
        foodLogs: [foodLog],
        activityLogs: [activityLog],
        userProfile: [userProfile],
        dailyTargets: [dailyTarget],
        // v1 has no weightLogs table at all.
      },
    };

    const result = validateBackup(v1);

    expect(result.app).toBe('health-tracker');
    expect(result.version).toBe(2);
    expect(result.exportedAt).toBe('2025-05-06T07:08:09.000Z');
    expect(result.tables.recipes).toEqual([recipe]);
    expect(result.tables.foodLogs).toEqual([foodLog]);
    expect(result.tables.activityLogs).toEqual([activityLog]);
    expect(result.tables.userProfile).toEqual([userProfile]);
    expect(result.tables.dailyTargets).toEqual([dailyTarget]);
    expect(result.tables.weightLogs).toEqual([]);
  });

  it('rejects non-object backup values with a clear error', () => {
    for (const raw of [null, undefined, 42, 'backup', true]) {
      expect(() => validateBackup(raw)).toThrow('不是有效的备份文件');
    }
  });

  it('rejects backups from a different app', () => {
    expect(() => validateBackup({ ...validV2, app: 'other-app' })).toThrow(
      '不是 Health Tracker 的备份文件',
    );
    const { app: _omit, ...missingApp } = validV2;
    expect(() => validateBackup(missingApp)).toThrow(
      '不是 Health Tracker 的备份文件',
    );
  });

  it('rejects unsupported backup versions with a clear error', () => {
    expect(() => validateBackup({ ...validV2, version: 3 })).toThrow(
      '不支持的备份版本：3',
    );
    expect(() => validateBackup({ ...validV2, version: 0 })).toThrow(
      '不支持的备份版本：0',
    );
    expect(() => validateBackup({ ...validV2, version: '2' })).toThrow(
      '不支持的备份版本：2',
    );
    const { version: _omit, ...missingVersion } = validV2;
    expect(() => validateBackup(missingVersion)).toThrow(
      '不支持的备份版本：undefined',
    );
  });

  it('rejects backups without a tables object', () => {
    expect(() => validateBackup({ ...validV2, tables: undefined })).toThrow(
      '备份文件缺少数据内容',
    );
    expect(() => validateBackup({ ...validV2, tables: null })).toThrow(
      '备份文件缺少数据内容',
    );
    expect(() => validateBackup({ ...validV2, tables: 'oops' })).toThrow(
      '备份文件缺少数据内容',
    );
  });

  it('rejects a v2 backup missing any required table, naming the table', () => {
    for (const key of TABLE_KEYS) {
      const incomplete = {
        ...validV2,
        tables: {
          ...validV2.tables,
          [key]: undefined,
        },
      };
      expect(() => validateBackup(incomplete)).toThrow(
        `备份文件缺少 ${key} 数据`,
      );
    }
  });

  it('rejects v2 backups where a table is not an array', () => {
    expect(() =>
      validateBackup({
        ...validV2,
        tables: { ...validV2.tables, recipes: {} },
      }),
    ).toThrow('备份文件缺少 recipes 数据');

    expect(() =>
      validateBackup({
        ...validV2,
        tables: { ...validV2.tables, weightLogs: 'not-an-array' },
      }),
    ).toThrow('备份文件缺少 weightLogs 数据');
  });

  it('still validates other tables in a v1 backup', () => {
    const v1MissingRecipes = {
      app: 'health-tracker',
      version: 1,
      exportedAt: '2025-05-06T07:08:09.000Z',
      tables: {
        foodLogs: [foodLog],
        activityLogs: [activityLog],
        userProfile: [userProfile],
        dailyTargets: [dailyTarget],
      },
    };
    expect(() => validateBackup(v1MissingRecipes)).toThrow(
      '备份文件缺少 recipes 数据',
    );
  });
});
