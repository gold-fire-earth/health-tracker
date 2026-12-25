import { useEffect, useMemo, useState } from 'react';
import { useFoodLogStore } from '../stores/foodLogStore';
import { useActivityLogStore } from '../stores/activityLogStore';
import { useWeightLogStore } from '../stores/weightLogStore';
import { useGoalStore } from '../stores/goalStore';
import { useRecipeStore } from '../stores/recipeStore';
import { FoodSelector } from '../components/FoodSelector';
import { calcMacroTargets } from '../utils/tdee';
import type { OnlineResult } from '../components/FoodSelector';
import { ActivitySheet } from '../components/ActivitySheet';
import type { FoodLog, Recipe } from '../db/database';
import { db } from '../db/database';
import { todayKey, addDays } from '../utils/date';

const MEALS = [
  { key: 'breakfast', label: '早餐' },
  { key: 'lunch', label: '午餐' },
  { key: 'dinner', label: '晚餐' },
  { key: 'snack', label: '加餐' },
] as const;

const WEEK_DAYS = ['日', '一', '二', '三', '四', '五', '六'];

const p1 = (n: number) => Math.round(n * 10) / 10;

function dateLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return `${m} 月 ${d} 日`;
}

function weekLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return `周${WEEK_DAYS[new Date(y, m - 1, d).getDay()]}`;
}

function timeLabel(ts: number): string {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function FoodLogPage({ initialDate }: { initialDate?: string }) {
  const today = todayKey();
  const [date, setDate] = useState(initialDate || today);

  useEffect(() => {
    if (initialDate) setDate(initialDate);
  }, [initialDate]);
  const [selectorMeal, setSelectorMeal] = useState<Recipe['mealType'] | null>(null);
  const [activityOpen, setActivityOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null);
  const [weightInput, setWeightInput] = useState('');

  const logs = useFoodLogStore((s) => s.logs);
  const loadByDate = useFoodLogStore((s) => s.loadByDate);
  const addLog = useFoodLogStore((s) => s.add);
  const removeLog = useFoodLogStore((s) => s.remove);
  const updateServings = useFoodLogStore((s) => s.updateServings);
  const activities = useActivityLogStore((s) => s.logs);
  const loadActivity = useActivityLogStore((s) => s.loadByDate);
  const addActivity = useActivityLogStore((s) => s.add);
  const removeActivity = useActivityLogStore((s) => s.remove);
  const weightLogs = useWeightLogStore((s) => s.logs);
  const loadWeights = useWeightLogStore((s) => s.load);
  const saveWeight = useWeightLogStore((s) => s.upsert);
  const profile = useGoalStore((s) => s.profile);
  const todayTarget = useGoalStore((s) => s.todayTarget);
  const updateWeight = useGoalStore((s) => s.updateWeight);
  const dayTarget = useMemo(() => {
    if (todayTarget && todayTarget.date === date) return todayTarget;
    if (profile) return { date, ...calcMacroTargets(profile) };
    return null;
  }, [todayTarget, profile, date]);
  const recipes = useRecipeStore((s) => s.recipes);
  const [recentIds, setRecentIds] = useState<number[]>([]);
  const [yesterdayLogs, setYesterdayLogs] = useState<FoodLog[]>([]);

  useEffect(() => {
    loadByDate(date);
    loadActivity(date);
    db.foodLogs
      .where('date')
      .equals(addDays(date, -1))
      .toArray()
      .then(setYesterdayLogs);
  }, [date]);

  useEffect(() => {
    loadWeights();
    db.foodLogs
      .orderBy('createdAt')
      .reverse()
      .limit(120)
      .toArray()
      .then((all) => {
        const freq = new Map<number, number>();
        all.forEach((l) => freq.set(l.recipeId, (freq.get(l.recipeId) || 0) + 1));
        setRecentIds(
          Array.from(freq.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([id]) => id),
        );
      });
  }, []);

  useEffect(() => {
    const existing = weightLogs.find((w) => w.date === date);
    setWeightInput(existing ? String(existing.weight) : '');
  }, [date, weightLogs]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), toast.undo ? 6000 : 3000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const grouped = useMemo(() => {
    const map: Record<string, FoodLog[]> = { breakfast: [], lunch: [], dinner: [], snack: [] };
    logs.forEach((l) => map[l.mealType].push(l));
    Object.values(map).forEach((arr) => arr.sort((a, b) => a.createdAt - b.createdAt));
    return map;
  }, [logs]);

  const yesterdayGrouped = useMemo(() => {
    const map: Record<string, FoodLog[]> = { breakfast: [], lunch: [], dinner: [], snack: [] };
    yesterdayLogs.forEach((l) => map[l.mealType].push(l));
    return map;
  }, [yesterdayLogs]);

  const totals = useMemo(() => {
    const food = logs.reduce(
      (acc, l) => ({
        calories: acc.calories + l.calories * l.servings,
        protein: acc.protein + l.protein * l.servings,
        carbs: acc.carbs + l.carbs * l.servings,
        fat: acc.fat + l.fat * l.servings,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
    const burned = activities.reduce((a, l) => a + l.caloriesBurned, 0);
    return { ...food, burned };
  }, [logs, activities]);

  const mealTotals = useMemo(() => {
    const t: Record<string, number> = { breakfast: 0, lunch: 0, dinner: 0, snack: 0 };
    logs.forEach((l) => {
      t[l.mealType] += l.calories * l.servings;
    });
    return t;
  }, [logs]);

  const isToday = date === today;


  const addBatch = async (list: Recipe[], meal: Recipe['mealType']) => {
    for (const recipe of list) {
      await addLog({
        date,
        mealType: meal,
        recipeId: recipe.id!,
        recipeName: recipe.name,
        servings: 1,
        calories: recipe.calories,
        protein: recipe.protein,
        carbs: recipe.carbs,
        fat: recipe.fat,
      });
    }
    setToast({ text: `已加入 ${list.length} 项到${MEALS.find((m) => m.key === meal)?.label}` });
  };

  const copyYesterdayMeal = async (meal: Recipe['mealType']) => {
    const source = yesterdayGrouped[meal];
    if (!source || source.length === 0) return;
    for (const item of source) {
      await addLog({
        date,
        mealType: meal,
        recipeId: item.recipeId,
        recipeName: item.recipeName,
        servings: item.servings,
        calories: item.calories,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
      });
    }
    setToast({ text: `已复制昨日${MEALS.find((m) => m.key === meal)?.label}（${source.length} 项）` });
  };

  const addOnline = async (result: OnlineResult, meal: Recipe['mealType']) => {
    await addLog({
      date,
      mealType: meal,
      recipeId: -1,
      recipeName: result.name,
      servings: 1,
      calories: result.calories,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
    });
    setToast({ text: `已加入 ${result.name}` });
  };

  const deleteEntry = (item: FoodLog) => {
    removeLog(item.id!);
    setToast({
      text: `已删除 ${item.recipeName}`,
      undo: () =>
        addLog({
          date: item.date,
          mealType: item.mealType,
          recipeId: item.recipeId,
          recipeName: item.recipeName,
          servings: item.servings,
          calories: item.calories,
          protein: item.protein,
          carbs: item.carbs,
          fat: item.fat,
        }),
    });
  };

  const saveWeightNow = async () => {
    const w = Number(weightInput);
    if (!w || w <= 0 || w > 500) return;
    if (isToday) {
      await Promise.all([saveWeight(date, w), updateWeight(w)]);
    } else {
      await saveWeight(date, w);
    }
    setToast({ text: `体重已记为 ${w} kg` });
  };

  const activeWeight = weightLogs.find((w) => w.date === date);

  return (
    <div className="page-enter">
      <div className="pagehead">
        <h1>
          {dateLabel(date)}
          <small>{weekLabel(date)}</small>
        </h1>
        <div className="meta">
          摄入 <b>{Math.round(totals.calories)}</b> kcal
          <br />
          运动 −{Math.round(totals.burned)} · 净 <b>{Math.round(totals.calories - totals.burned)}</b>
        </div>
      </div>

      <div className="row" style={{ gap: 14, marginTop: 12 }}>
        <button className="linkish" onClick={() => setDate(addDays(date, -1))}>
          ‹ 前一天
        </button>
        {!isToday && (
          <button className="linkish" onClick={() => setDate(addDays(date, 1))}>
            后一天 ›
          </button>
        )}
        {!isToday && (
          <button className="linkish" onClick={() => setDate(today)}>
            回到今天
          </button>
        )}
        <span className="spacer" />
        <span className="mono note">{date}</span>
      </div>

      <div className="strip">
        <span>
          目标 <b>{dayTarget ? `${dayTarget.calorieTarget} kcal` : '—'}</b>
        </span>
        <span>
          蛋白 <b>{Math.round(totals.protein)}</b> g
        </span>
        <span>
          碳水 <b>{Math.round(totals.carbs)}</b> g
        </span>
        <span>
          脂肪 <b>{Math.round(totals.fat)}</b> g
        </span>
        <span>
          体重 <b>{activeWeight ? `${activeWeight.weight} kg` : '未记'}</b>
        </span>
      </div>

      <div className="daygrid">
        <div className="page-col">
          {MEALS.map((m) => {
            const items = grouped[m.key];
            return (
              <section className="section" key={m.key} style={{ marginTop: 18 }}>
                <div className="section-h">
                  <h2>{m.label}</h2>
                  {items.length > 0 && <span className="stamp">{timeLabel(items[0].createdAt)}</span>}
                  <span className="sum">{Math.round(mealTotals[m.key])} kcal</span>
                </div>

                {items.map((item) => (
                  <div key={item.id}>
                    <button
                      className="entry"
                      onClick={() => setExpanded(expanded === item.id ? null : item.id!)}
                      aria-expanded={expanded === item.id}
                    >
                      <span className="t">{timeLabel(item.createdAt)}</span>
                      <span className="name">
                        {item.recipeName}
                        <small>
                          {item.servings !== 1 ? `${item.servings} 份 · ` : ''}
                          P {p1(item.protein * item.servings)} g
                        </small>
                      </span>
                      <i className="leader" />
                      <span className="kcal">{Math.round(item.calories * item.servings)}</span>
                    </button>

                    {expanded === item.id && (
                      <div className="entry-editor">
                        <span className="unit">份量</span>
                        <div className="stepper">
                          <button
                            onClick={() => updateServings(item.id!, Math.max(0.5, item.servings - 0.5))}
                            aria-label="减少半份"
                          >
                            −
                          </button>
                          <span className="v">{item.servings} 份</span>
                          <button
                            onClick={() => updateServings(item.id!, item.servings + 0.5)}
                            aria-label="增加半份"
                          >
                            ＋
                          </button>
                        </div>
                        <button className="danger" onClick={() => deleteEntry(item)}>
                          删除这一条
                        </button>
                        <button className="done" onClick={() => setExpanded(null)}>
                          完成
                        </button>
                        <p className="micro">
                          {Math.round(item.calories)} kcal / 份 · P {item.protein} C {item.carbs} F{' '}
                          {item.fat} · 改动即时保存
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                <div className="row" style={{ alignItems: 'center', gap: 14 }}>
                  <button className="addline" style={{ flex: 1 }} onClick={() => setSelectorMeal(m.key)}>
                    <i>＋</i>记一条到{m.label}
                  </button>
                  {yesterdayGrouped[m.key].length > 0 && (
                    <button
                      className="linkish"
                      style={{ whiteSpace: 'nowrap', marginTop: 9 }}
                      onClick={() => copyYesterdayMeal(m.key)}
                    >
                      复制昨日（{yesterdayGrouped[m.key].length} 项）
                    </button>
                  )}
                </div>
              </section>
            );
          })}

          <section className="section" style={{ marginTop: 22 }}>
            <div className="section-h">
              <h2>运动</h2>
              <span className="sum">−{Math.round(totals.burned)} kcal</span>
            </div>
            {activities.length === 0 ? (
              <div className="empty">
                <span>今天还没有运动记录</span>
                <button onClick={() => setActivityOpen(true)}>＋ 记运动</button>
              </div>
            ) : (
              activities.map((a) => (
                <div className="entry" key={a.id}>
                  <span className="t">{a.duration > 0 ? `${a.duration}′` : '手记'}</span>
                  <span className="name">
                    {a.activityType}
                    {a.note && <small>{a.note}</small>}
                  </span>
                  <i className="leader" />
                  <span className="kcal neg">−{a.caloriesBurned}</span>
                  <button
                    className="btn-quiet"
                    style={{ marginLeft: 8 }}
                    onClick={() => {
                      removeActivity(a.id!);
                      setToast({
                        text: `已删除 ${a.activityType}`,
                        undo: () =>
                          addActivity({
                            date: a.date,
                            activityType: a.activityType,
                            duration: a.duration,
                            caloriesBurned: a.caloriesBurned,
                            note: a.note,
                          }),
                      });
                    }}
                  >
                    删除
                  </button>
                </div>
              ))
            )}
            {activities.length > 0 && (
              <button className="addline activity-add" onClick={() => setActivityOpen(true)}>
                <i>＋</i>再记一次运动
              </button>
            )}
          </section>
        </div>

        <aside className="aside">
          <div className="panel">
            <div className="panel-h">
              <span>这一天</span>
              <b>{logs.length + activities.length} 条</b>
            </div>
            <div className="stat-row" style={{ border: 0 }}>
              <div>
                <p>摄入</p>
                <b>{Math.round(totals.calories)}</b>
              </div>
              <div>
                <p>消耗</p>
                <b>{Math.round(totals.burned)}</b>
              </div>
              <div>
                <p>净</p>
                <b>{Math.round(totals.calories - totals.burned)}</b>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-h">
              <span>体重</span>
              <b>{activeWeight ? `${activeWeight.weight} kg` : '未记'}</b>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <input
                className="field field-num"
                style={{ fontSize: 20, flex: 1 }}
                type="number"
                inputMode="decimal"
                step="0.1"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                placeholder={profile ? String(profile.weight) : '68.4'}
                aria-label="体重 kg"
              />
              <span className="mono note">kg</span>
              <button className="btn btn-sm" onClick={saveWeightNow}>
                记录
              </button>
            </div>
          </div>

          <div className="panel">
            <div className="panel-h">
              <span>记录方式</span>
              <b>三个入口</b>
            </div>
            <p className="note" style={{ margin: 0 }}>
              行内改份量 · 食物库批量选 · 自定义一条。运动按时长或热量记，体重一天只留一条。
            </p>
            <p className="note" style={{ margin: '8px 0 0' }}>
              食物库 {recipes.length} 项，常见条目在「常吃」里排前面。
            </p>
          </div>
        </aside>
      </div>

      {selectorMeal && (
        <FoodSelector
          mealType={selectorMeal}
          recentRecipeIds={recentIds}
          onSelectOnline={(r, m) => addOnline(r, m)}
          onSelectBatch={(list, m) => addBatch(list, m)}
          onClose={() => setSelectorMeal(null)}
        />
      )}

      {activityOpen && <ActivitySheet date={date} onClose={() => setActivityOpen(false)} />}

      {toast && (
        <div className="toast">
          <span>{toast.text}</span>
          {toast.undo && (
            <button
              onClick={() => {
                toast.undo?.();
                setToast(null);
              }}
            >
              撤销
            </button>
          )}
        </div>
      )}
    </div>
  );
}
