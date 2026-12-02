import { db } from '../db/database';
import type { ActivityLog, FoodLog, WeightLog } from '../db/database';
import { addDays } from './date';

export interface DayStat {
  date: string;
  intake: number;
  protein: number;
  carbs: number;
  fat: number;
  burned: number;
  minutes: number;
  weight?: number;
  entries: number;
}

/** 读取截止 endDate（含）的连续 days 天，按日期升序。 */
export async function loadStats(endDate: string, days = 7): Promise<DayStat[]> {
  const start = addDays(endDate, -(days - 1));
  const [foods, activities, weights] = await Promise.all([
    db.foodLogs.where('date').between(start, endDate, true, true).toArray() as Promise<FoodLog[]>,
    db.activityLogs.where('date').between(start, endDate, true, true).toArray() as Promise<ActivityLog[]>,
    db.weightLogs.where('date').between(start, endDate, true, true).toArray() as Promise<WeightLog[]>,
  ]);

  const map = new Map<string, DayStat>();
  for (let i = 0; i < days; i += 1) {
    map.set(addDays(start, i), {
      date: addDays(start, i),
      intake: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      burned: 0,
      minutes: 0,
      entries: 0,
    });
  }
  foods.forEach((l) => {
    const day = map.get(l.date);
    if (!day) return;
    day.intake += l.calories * l.servings;
    day.protein += l.protein * l.servings;
    day.carbs += l.carbs * l.servings;
    day.fat += l.fat * l.servings;
    day.entries += 1;
  });
  activities.forEach((l) => {
    const day = map.get(l.date);
    if (!day) return;
    day.burned += l.caloriesBurned;
    day.minutes += l.duration;
  });
  weights.forEach((w) => {
    const day = map.get(w.date);
    if (day) day.weight = w.weight;
  });
  return Array.from(map.values());
}

export interface WeekInsight {
  daysInTarget: number;
  overDays: number;
  underDays: number;
  avgIntake: number;
  proteinMetDays: number;
  avgProteinGap: number;
  minutes: number;
  weightDelta: number | null;
  firstWeight: number | null;
  lastWeight: number | null;
  read: string[];
}

export function summarizeWeek(
  days: DayStat[],
  target: { calorieTarget: number; proteinTarget: number } | null,
): WeekInsight {
  const calorieTarget = target?.calorieTarget ?? 2000;
  const proteinTarget = target?.proteinTarget ?? 150;
  const recorded = days.filter((d) => d.entries > 0);
  const inTarget = recorded.filter((d) => d.intake <= calorieTarget);
  const over = recorded.filter((d) => d.intake > calorieTarget);
  const avg = recorded.length ? Math.round(recorded.reduce((a, d) => a + d.intake, 0) / recorded.length) : 0;
  const proteinMet = recorded.filter((d) => d.protein >= proteinTarget * 0.9);
  const gaps = recorded.map((d) => Math.max(0, proteinTarget - d.protein));
  const avgGap = gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : 0;
  const minutes = days.reduce((a, d) => a + d.minutes, 0);
  const weights = days.filter((d) => typeof d.weight === 'number');
  const firstWeight = weights.length ? weights[0].weight! : null;
  const lastWeight = weights.length ? weights[weights.length - 1].weight! : null;
  const weightDelta =
    firstWeight !== null && lastWeight !== null ? Math.round((lastWeight - firstWeight) * 10) / 10 : null;

  const diff = avg ? Math.abs(avg - calorieTarget) : 0;
  const read: string[] = [];
  if (recorded.length === 0) {
    read.push('这一周还没有记录。从今天的一顿开始，账页就会自己长出来。');
  } else {
    read.push(
      `七天里 ${inTarget.length} 天在目标内${over.length ? `，${over.length} 天超出` : '，没有超出的日子'}。平均摄入 ${avg} kcal，比目标${avg > calorieTarget ? '高' : '低'} ${diff}。`,
    );
    read.push(
      `蛋白质达标 ${proteinMet.length} 天，平均缺口 ${avgGap} g；运动 ${minutes} 分钟。`,
    );
    if (weightDelta !== null) {
      read.push(
        `体重从 ${firstWeight} 到 ${lastWeight}，${weightDelta === 0 ? '基本持平' : `变化 ${weightDelta > 0 ? '+' : ''}${weightDelta} kg`}。`,
      );
    }
  }

  return {
    daysInTarget: inTarget.length,
    overDays: over.length,
    underDays: recorded.length - inTarget.length > 0 && over.length === 0 ? 0 : recorded.length - inTarget.length,
    avgIntake: avg,
    proteinMetDays: proteinMet.length,
    avgProteinGap: avgGap,
    minutes,
    weightDelta,
    firstWeight,
    lastWeight,
    read,
  };
}
