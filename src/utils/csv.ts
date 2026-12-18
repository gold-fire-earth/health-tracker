import { db, type ActivityLog, type FoodLog, type WeightLog } from '../db/database';
import { todayKey } from './date';

const MEAL_LABEL: Record<FoodLog['mealType'], string> = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '加餐',
};

const HEADER = [
  '日期',
  '类型',
  '餐段/运动',
  '名称',
  '份数/时长',
  '热量(kcal)',
  '蛋白(g)',
  '碳水(g)',
  '脂肪(g)',
  '体重(kg)',
  '备注',
] as const;

const round1 = (n: number) => Math.round(n * 10) / 10;

/** RFC-4180 单元格转义：包含逗号、引号或换行时加双引号，内部引号翻倍。 */
export function csvCell(v: unknown): string {
  if (v === null || v === undefined) return '';
  const text = String(v);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export interface HealthCsvInput {
  foodLogs: FoodLog[];
  activityLogs: ActivityLog[];
  weightLogs: WeightLog[];
}

interface CsvRecord {
  date: string;
  kind: number;
  createdAt: number;
  id: number;
  cells: unknown[];
}

/**
 * 生成全量健康日志 CSV：UTF-8 BOM + RFC-4180，按日期升序合并饮食、运动、体重三类记录。
 */
export function buildHealthCsv({ foodLogs, activityLogs, weightLogs }: HealthCsvInput): string {
  const records: CsvRecord[] = [];

  foodLogs.forEach((log) => {
    records.push({
      date: log.date,
      kind: 0,
      createdAt: log.createdAt ?? 0,
      id: log.id ?? 0,
      cells: [
        log.date,
        '饮食',
        MEAL_LABEL[log.mealType] ?? log.mealType,
        log.recipeName,
        log.servings,
        round1(log.calories * log.servings),
        round1(log.protein * log.servings),
        round1(log.carbs * log.servings),
        round1(log.fat * log.servings),
        '',
        '',
      ],
    });
  });

  activityLogs.forEach((log) => {
    records.push({
      date: log.date,
      kind: 1,
      createdAt: log.createdAt ?? 0,
      id: log.id ?? 0,
      cells: [
        log.date,
        '运动',
        log.activityType,
        '',
        log.duration,
        log.caloriesBurned,
        '',
        '',
        '',
        '',
        log.note ?? '',
      ],
    });
  });

  weightLogs.forEach((log) => {
    records.push({
      date: log.date,
      kind: 2,
      createdAt: log.createdAt ?? 0,
      id: log.id ?? 0,
      cells: [log.date, '体重', '', '', '', '', '', '', '', log.weight, ''],
    });
  });

  records.sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.kind - b.kind ||
      a.createdAt - b.createdAt ||
      a.id - b.id,
  );

  const lines = [HEADER.join(','), ...records.map((r) => r.cells.map(csvCell).join(','))];
  return `\uFEFF${lines.join('\r\n')}`;
}

/** 从 IndexedDB 读取全部日志，生成 CSV 并触发浏览器下载。 */
export async function exportCsvFile(): Promise<void> {
  const [foodLogs, activityLogs, weightLogs] = await Promise.all([
    db.foodLogs.toArray(),
    db.activityLogs.toArray(),
    db.weightLogs.toArray(),
  ]);
  const csv = buildHealthCsv({ foodLogs, activityLogs, weightLogs });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `health-tracker-logs-${todayKey()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
