import { describe, it, expect } from 'vitest';
import { summarizeWeek, type DayStat } from '../stats';

const makeDay = (overrides: Partial<DayStat> = {}): DayStat => ({
  date: '2026-01-01',
  intake: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  burned: 0,
  minutes: 0,
  entries: 0,
  ...overrides,
});

describe('summarizeWeek', () => {
  it('handles an empty week', () => {
    const insight = summarizeWeek([], { calorieTarget: 1800, proteinTarget: 120 });

    expect(insight.daysInTarget).toBe(0);
    expect(insight.overDays).toBe(0);
    expect(insight.underDays).toBe(0);
    expect(insight.avgIntake).toBe(0);
    expect(insight.proteinMetDays).toBe(0);
    expect(insight.avgProteinGap).toBe(0);
    expect(insight.minutes).toBe(0);
    expect(insight.weightDelta).toBeNull();
    expect(insight.firstWeight).toBeNull();
    expect(insight.lastWeight).toBeNull();
    expect(insight.read).toEqual([
      '这一周还没有记录。从今天的一顿开始，账页就会自己长出来。',
    ]);
  });

  it('treats days with zero entries as blank even if they contain values', () => {
    const days = [
      makeDay({ date: '2026-01-01', entries: 0, intake: 9999, protein: 999, minutes: 10 }),
      makeDay({ date: '2026-01-02', entries: 0, intake: 500, protein: 80 }),
    ];
    const insight = summarizeWeek(days, { calorieTarget: 2000, proteinTarget: 150 });

    expect(insight.daysInTarget).toBe(0);
    expect(insight.overDays).toBe(0);
    expect(insight.avgIntake).toBe(0);
    expect(insight.proteinMetDays).toBe(0);
    expect(insight.avgProteinGap).toBe(0);
    expect(insight.read).toHaveLength(1);
    expect(insight.read[0]).toContain('这一周还没有记录');
  });

  it('excludes blank days from averages and target counts', () => {
    const days = [
      makeDay({ date: '2026-01-01', entries: 2, intake: 1500, protein: 160, minutes: 30 }),
      // Blank day: must not affect averages, target counts, or protein stats.
      makeDay({ date: '2026-01-02', entries: 0, intake: 9999, protein: 999, minutes: 20 }),
      makeDay({ date: '2026-01-03', entries: 3, intake: 2100, protein: 130, minutes: 45 }),
      makeDay({ date: '2026-01-04', entries: 1, intake: 1900, protein: 100, minutes: 15 }),
    ];

    const insight = summarizeWeek(days, { calorieTarget: 1800, proteinTarget: 150 });

    // Average over the 3 recorded days: (1500 + 2100 + 1900) / 3 = 1833.33 -> 1833
    expect(insight.avgIntake).toBe(1833);
    // Target check: 1500 <= 1800 in target; 2100 and 1900 over.
    expect(insight.daysInTarget).toBe(1);
    expect(insight.overDays).toBe(2);
    // Protein >= 90% of 150 = 135: only day 1 (160) qualifies.
    expect(insight.proteinMetDays).toBe(1);
    // Gaps: 0, 20, 50 -> average 70 / 3 = 23.33 -> 23
    expect(insight.avgProteinGap).toBe(23);
    // Minutes include every day in the array (30 + 20 + 45 + 15).
    expect(insight.minutes).toBe(110);
    expect(insight.weightDelta).toBeNull();
    expect(insight.read).toHaveLength(2);
    expect(insight.read[0]).toBe(
      '七天里 1 天在目标内，2 天超出。平均摄入 1833 kcal，比目标高 33。',
    );
    expect(insight.read[1]).toBe('蛋白质达标 1 天，平均缺口 23 g；运动 110 分钟。');
  });

  it('counts days exactly at the calorie target as in target and days above as over', () => {
    const days = [
      makeDay({ entries: 1, intake: 1999 }),
      makeDay({ entries: 1, intake: 2000 }),
      makeDay({ entries: 1, intake: 2001 }),
    ];
    const insight = summarizeWeek(days, { calorieTarget: 2000, proteinTarget: 150 });

    expect(insight.daysInTarget).toBe(2);
    expect(insight.overDays).toBe(1);
    expect(insight.avgIntake).toBe(2000);
  });

  it('marks protein met at the 90% threshold boundary', () => {
    const days = [
      makeDay({ entries: 1, intake: 1800, protein: 180 }), // exactly 90% of 200 -> met
      makeDay({ entries: 1, intake: 1800, protein: 179 }), // just below -> not met
      makeDay({ entries: 1, intake: 1800, protein: 220 }), // above -> met
      makeDay({ entries: 1, intake: 1800, protein: 0 }),
    ];
    const insight = summarizeWeek(days, { calorieTarget: 2000, proteinTarget: 200 });

    expect(insight.proteinMetDays).toBe(2);
    // Gaps: 20, 21, 0, 200 -> sum 241 / 4 = 60.25 -> 60
    expect(insight.avgProteinGap).toBe(60);
  });

  it('computes weightDelta from first to last recorded weight', () => {
    const days = [
      makeDay({ date: '2026-01-01', entries: 1, weight: 80.2 }),
      makeDay({ date: '2026-01-02', entries: 1 }),
      makeDay({ date: '2026-01-03', entries: 1, weight: 79.9 }),
    ];
    const insight = summarizeWeek(days, { calorieTarget: 2000, proteinTarget: 150 });

    expect(insight.firstWeight).toBe(80.2);
    expect(insight.lastWeight).toBe(79.9);
    expect(insight.weightDelta).toBe(-0.3);
    expect(insight.read).toHaveLength(3);
    expect(insight.read[2]).toBe('体重从 80.2 到 79.9，变化 -0.3 kg。');
  });

  it('formats positive weight change with a plus sign', () => {
    const days = [
      makeDay({ entries: 1, weight: 70 }),
      makeDay({ entries: 1, weight: 70.5 }),
    ];
    const insight = summarizeWeek(days, { calorieTarget: 2000, proteinTarget: 150 });

    expect(insight.weightDelta).toBe(0.5);
    expect(insight.read[2]).toBe('体重从 70 到 70.5，变化 +0.5 kg。');
  });

  it('reports zero delta for a single weight entry', () => {
    const days = [
      makeDay({ entries: 1, weight: 80 }),
      makeDay({ entries: 1 }),
      makeDay({ entries: 1 }),
    ];
    const insight = summarizeWeek(days, { calorieTarget: 2000, proteinTarget: 150 });

    expect(insight.firstWeight).toBe(80);
    expect(insight.lastWeight).toBe(80);
    expect(insight.weightDelta).toBe(0);
    expect(insight.read[2]).toBe('体重从 80 到 80，基本持平。');
  });

  it('falls back to default targets when target is null', () => {
    const days = [makeDay({ entries: 1, intake: 2000, protein: 150 })];
    const insight = summarizeWeek(days, null);

    // Defaults: 2000 kcal and 150 g protein.
    expect(insight.daysInTarget).toBe(1);
    expect(insight.overDays).toBe(0);
    expect(insight.avgIntake).toBe(2000);
    expect(insight.proteinMetDays).toBe(1);
    expect(insight.avgProteinGap).toBe(0);
  });
});
