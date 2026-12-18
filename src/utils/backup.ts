import { db, type ActivityLog, type DailyTarget, type FoodLog, type Recipe, type UserProfile, type WeightLog } from '../db/database';

export interface BackupFile {
  app: 'health-tracker';
  version: 2;
  exportedAt: string;
  tables: {
    recipes: Recipe[];
    foodLogs: FoodLog[];
    activityLogs: ActivityLog[];
    weightLogs: WeightLog[];
    userProfile: UserProfile[];
    dailyTargets: DailyTarget[];
  };
}

const TABLE_KEYS = ['recipes', 'foodLogs', 'activityLogs', 'weightLogs', 'userProfile', 'dailyTargets'] as const;

/** 导出全部 6 张表为一个 JSON 结构。 */
export async function exportBackup(): Promise<BackupFile> {
  const [recipes, foodLogs, activityLogs, weightLogs, userProfile, dailyTargets] = await Promise.all([
    db.recipes.toArray(),
    db.foodLogs.toArray(),
    db.activityLogs.toArray(),
    db.weightLogs.toArray(),
    db.userProfile.toArray(),
    db.dailyTargets.toArray(),
  ]);
  return {
    app: 'health-tracker',
    version: 2,
    exportedAt: new Date().toISOString(),
    tables: { recipes, foodLogs, activityLogs, weightLogs, userProfile, dailyTargets },
  };
}

/** 校验备份文件结构，避免导入损坏文件时清空本地数据。 */
export function validateBackup(raw: unknown): BackupFile {
  if (!raw || typeof raw !== 'object') {
    throw new Error('不是有效的备份文件');
  }
  const data = raw as Partial<BackupFile>;
  if (data.app !== 'health-tracker') {
    throw new Error('不是 Health Tracker 的备份文件');
  }
  const rawVersion = data.version as unknown;
  if (rawVersion !== 1 && rawVersion !== 2) {
    throw new Error(`不支持的备份版本：${String(data.version)}`);
  }
  if (!data.tables || typeof data.tables !== 'object') {
    throw new Error('备份文件缺少数据内容');
  }
  for (const key of TABLE_KEYS) {
    // v1 备份没有 weightLogs 表，视为空数组
    if (key === 'weightLogs' && rawVersion === 1) continue;
    if (!Array.isArray(data.tables[key])) {
      throw new Error(`备份文件缺少 ${key} 数据`);
    }
  }
  return {
    app: 'health-tracker',
    version: 2,
    exportedAt: data.exportedAt ?? new Date().toISOString(),
    tables: {
      recipes: data.tables.recipes as Recipe[],
      foodLogs: data.tables.foodLogs as FoodLog[],
      activityLogs: data.tables.activityLogs as ActivityLog[],
      weightLogs: (data.tables.weightLogs as WeightLog[] | undefined) ?? [],
      userProfile: data.tables.userProfile as UserProfile[],
      dailyTargets: data.tables.dailyTargets as DailyTarget[],
    },
  };
}

/**
 * 导入备份：在单个事务内清空并重建 6 张表。
 * 任一步失败都会整体回滚，不会出现半导入状态。
 */
export async function importBackup(raw: unknown): Promise<BackupFile> {
  const backup = validateBackup(raw);
  await db.transaction(
    'rw',
    [db.recipes, db.foodLogs, db.activityLogs, db.weightLogs, db.userProfile, db.dailyTargets],
    async () => {
    await Promise.all([
      db.recipes.clear(),
      db.foodLogs.clear(),
      db.activityLogs.clear(),
      db.weightLogs.clear(),
      db.userProfile.clear(),
      db.dailyTargets.clear(),
    ]);
    const { recipes, foodLogs, activityLogs, weightLogs, userProfile, dailyTargets } = backup.tables;
    if (recipes.length > 0) await db.recipes.bulkAdd(recipes as Recipe[]);
    if (foodLogs.length > 0) await db.foodLogs.bulkAdd(foodLogs as FoodLog[]);
    if (activityLogs.length > 0) await db.activityLogs.bulkAdd(activityLogs as ActivityLog[]);
    if (weightLogs.length > 0) await db.weightLogs.bulkAdd(weightLogs as WeightLog[]);
    if (userProfile.length > 0) await db.userProfile.bulkAdd(userProfile as UserProfile[]);
    if (dailyTargets.length > 0) await db.dailyTargets.bulkAdd(dailyTargets as DailyTarget[]);
    },
  );
  return backup;
}
