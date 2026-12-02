import { db } from '../db/database';
import { todayKey, addDays } from '../utils/date';

type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snack';

interface Entry {
  meal: Meal;
  name: string;
  kcal: number;
  p: number;
  c: number;
  f: number;
  h: number;
  m: number;
}

function ts(dateKey: string, h: number, m: number) {
  const [y, mo, d] = dateKey.split('-').map(Number);
  return new Date(y, mo - 1, d, h, m).getTime();
}

const TODAY: Entry[] = [
  { meal: 'breakfast', name: '燕麦粥', kcal: 274, p: 11.6, c: 36.7, f: 9.1, h: 8, m: 12 },
  { meal: 'breakfast', name: '水煮蛋', kcal: 139, p: 12.9, c: 1.3, f: 9.2, h: 8, m: 12 },
  { meal: 'breakfast', name: '牛奶', kcal: 158, p: 8, c: 11.5, f: 9, h: 8, m: 13 },
  { meal: 'lunch', name: '白米饭', kcal: 260, p: 5.4, c: 56.3, f: 0.6, h: 12, m: 36 },
  { meal: 'lunch', name: '鸡胸肉', kcal: 180, p: 33.8, c: 0, f: 3.9, h: 12, m: 36 },
  { meal: 'lunch', name: '西兰花', kcal: 103, p: 5.6, c: 13.3, f: 4.7, h: 12, m: 37 },
  { meal: 'lunch', name: '番茄炒蛋', kcal: 246, p: 14.1, c: 7.7, f: 17.9, h: 12, m: 38 },
  { meal: 'snack', name: '原味酸奶', kcal: 122, p: 6.9, c: 9.3, f: 6.5, h: 15, m: 40 },
  { meal: 'snack', name: '苹果', kcal: 88, p: 0.4, c: 23.6, f: 0.2, h: 15, m: 41 },
];

/** 过去六天：每天两条，合计接近周报里的示例值。 */
const PAST: Array<{ day: number; entries: Array<{ meal: Meal; name: string; kcal: number; p: number; c: number; f: number }> }> = [
  { day: -1, entries: [
    { meal: 'lunch', name: '牛肉面', kcal: 680, p: 32, c: 88, f: 20 },
    { meal: 'dinner', name: '家常菜拼盘', kcal: 720, p: 36, c: 62, f: 34 },
    { meal: 'snack', name: '香蕉', kcal: 112, p: 1.4, c: 27, f: 0.3 },
  ]},
  { day: -2, entries: [
    { meal: 'lunch', name: '盖浇饭', kcal: 760, p: 28, c: 92, f: 28 },
    { meal: 'dinner', name: '麻辣烫', kcal: 620, p: 26, c: 48, f: 32 },
    { meal: 'snack', name: '酸奶', kcal: 144, p: 5, c: 18, f: 5.5 },
  ]},
  { day: -3, entries: [
    { meal: 'breakfast', name: '肉包子', kcal: 227, p: 8, c: 30, f: 9 },
    { meal: 'lunch', name: '白米饭 + 清蒸鱼', kcal: 520, p: 38, c: 58, f: 14 },
    { meal: 'dinner', name: '番茄炒蛋 + 米饭', kcal: 720, p: 22, c: 78, f: 30 },
  ]},
  { day: -4, entries: [
    { meal: 'lunch', name: '饺子', kcal: 520, p: 24, c: 60, f: 22 },
    { meal: 'dinner', name: '宫保鸡丁 + 米饭', kcal: 700, p: 34, c: 76, f: 28 },
    { meal: 'snack', name: '苹果', kcal: 104, p: 0.5, c: 28, f: 0.3 },
  ]},
  { day: -5, entries: [
    { meal: 'lunch', name: '糙米饭 + 鸡腿', kcal: 610, p: 36, c: 62, f: 22 },
    { meal: 'dinner', name: '火锅（清汤）', kcal: 780, p: 40, c: 46, f: 42 },
  ]},
  { day: -6, entries: [
    { meal: 'breakfast', name: '豆浆 + 煎饼果子', kcal: 430, p: 17, c: 49, f: 18 },
    { meal: 'lunch', name: '炒面', kcal: 620, p: 18, c: 82, f: 22 },
    { meal: 'dinner', name: '清蒸鱼 + 米饭', kcal: 660, p: 42, c: 70, f: 18 },
  ]},
];

const WEIGHTS = [
  { day: -6, w: 69.2 },
  { day: -5, w: 69.0 },
  { day: -4, w: 68.9 },
  { day: -3, w: 69.0 },
  { day: -2, w: 68.8 },
  { day: -1, w: 68.7 },
];

const ACTIVITIES = [
  { day: -6, type: '跑步 (8km/h)', min: 40, kcal: 410, note: '户外' },
  { day: -4, type: '力量训练', min: 25, kcal: 230, note: '' },
  { day: -3, type: '骑行 (16km/h)', min: 50, kcal: 480, note: '' },
  { day: -2, type: '快走 (6km/h)', min: 30, kcal: 300, note: '' },
  { day: -1, type: '羽毛球', min: 65, kcal: 600, note: '周末' },
];

/**
 * 只有开发模式带 ?seed=1 时才会调用：给设计验收/截图准备一份可读的示例数据。
 * 生产构建通过 import.meta.env.DEV 去掉整个分支。
 */
export async function seedDemoData(): Promise<void> {
  if ((await db.userProfile.count()) > 0) return;
  const today = todayKey();

  await db.userProfile.add({
    displayName: '林文',
    height: 172,
    weight: 68.4,
    age: 28,
    gender: 'male',
    activityLevel: 3,
    goal: 'lose',
  });

  await db.weightLogs.bulkAdd([
    ...WEIGHTS.map((w) => ({ date: addDays(today, w.day), weight: w.w, createdAt: ts(addDays(today, w.day), 7, 20) })),
    { date: today, weight: 68.4, createdAt: ts(today, 7, 20) },
  ]);

  let offset = 0;
  const todayLogs = TODAY.map((e) => ({
    date: today,
    mealType: e.meal,
    recipeId: -1,
    recipeName: e.name,
    servings: 1,
    calories: e.kcal,
    protein: e.p,
    carbs: e.c,
    fat: e.f,
    createdAt: ts(today, e.h, e.m) + offset++,
  }));

  const pastLogs = PAST.flatMap((day) => {
    const date = addDays(today, day.day);
    return day.entries.map((e, i) => ({
      date,
      mealType: e.meal,
      recipeId: -1,
      recipeName: e.name,
      servings: 1,
      calories: e.kcal,
      protein: e.p,
      carbs: e.c,
      fat: e.f,
      createdAt: ts(date, 12 + i * 4, 30 + i),
    }));
  });

  await db.foodLogs.bulkAdd([...pastLogs, ...todayLogs]);

  await db.activityLogs.bulkAdd([
    ...ACTIVITIES.map((a) => ({
      date: addDays(today, a.day),
      activityType: a.type,
      duration: a.min,
      caloriesBurned: a.kcal,
      note: a.note,
      createdAt: ts(addDays(today, a.day), 19, 5),
    })),
    {
      date: today,
      activityType: '跑步 (8km/h)',
      duration: 32,
      caloriesBurned: 303,
      note: '',
      createdAt: ts(today, 19, 5),
    },
  ]);
}
