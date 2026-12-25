import { useEffect, useMemo, useRef, useState } from 'react';
import type { TabKey } from '../types';
import { useGoalStore } from '../stores/goalStore';
import { useFoodLogStore } from '../stores/foodLogStore';
import { useActivityLogStore } from '../stores/activityLogStore';
import { useWeightLogStore } from '../stores/weightLogStore';
import { useRecipeStore } from '../stores/recipeStore';
import { CoachCard } from '../components/CoachCard';
import { FoodSelector } from '../components/FoodSelector';
import type { OnlineResult } from '../components/FoodSelector';
import { ActivitySheet } from '../components/ActivitySheet';
import { buildSuggestions } from '../utils/suggest';
import { loadStats, type DayStat } from '../utils/stats';
import { calcMacroTargets } from '../utils/tdee';
import { todayKey } from '../utils/date';
import { cachedIdentity } from '../utils/portalAuth';
import { db, type Recipe } from '../db/database';

const MEALS = [
  { key: 'breakfast', label: '早餐' },
  { key: 'lunch', label: '午餐' },
  { key: 'dinner', label: '晚餐' },
  { key: 'snack', label: '加餐' },
] as const;

const WEEK_DAYS = ['日', '一', '二', '三', '四', '五', '六'];

const p1 = (n: number) => Math.round(n * 10) / 10;

function timeLabel(ts: number): string {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function nextMeal(): Recipe['mealType'] {
  const h = new Date().getHours();
  if (h < 10) return 'breakfast';
  if (h < 15) return 'lunch';
  if (h < 17) return 'snack';
  return 'dinner';
}

const MEAL_LABEL: Record<Recipe['mealType'], string> = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '加餐',
};

export default function Dashboard({ onGoTo }: { onGoTo: (tab: TabKey, date?: string) => void }) {
  const today = todayKey();
  const profile = useGoalStore((s) => s.profile);
  const todayTarget = useGoalStore((s) => s.todayTarget);
  const updateWeight = useGoalStore((s) => s.updateWeight);
  const logs = useFoodLogStore((s) => s.logs);
  const loadFood = useFoodLogStore((s) => s.loadByDate);
  const addFood = useFoodLogStore((s) => s.add);
  const removeFood = useFoodLogStore((s) => s.remove);
  const activities = useActivityLogStore((s) => s.logs);
  const loadActivity = useActivityLogStore((s) => s.loadByDate);
  const recipes = useRecipeStore((s) => s.recipes);
  const weightLogs = useWeightLogStore((s) => s.logs);
  const loadWeights = useWeightLogStore((s) => s.load);
  const saveWeight = useWeightLogStore((s) => s.upsert);
  const [weightInput, setWeightInput] = useState('');
  const [shuffle, setShuffle] = useState(0);
  const [week, setWeek] = useState<DayStat[]>([]);
  const [recentIds, setRecentIds] = useState<number[]>([]);
  const [selectorMeal, setSelectorMeal] = useState<Recipe['mealType'] | null>(null);
  const [activityOpen, setActivityOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null);
  const weightRef = useRef<HTMLInputElement>(null);

  const portalUser = cachedIdentity();

  useEffect(() => {
    loadFood(today);
    loadActivity(today);
    loadWeights();
  }, [today]);

  useEffect(() => {
    db.foodLogs
      .orderBy('createdAt')
      .reverse()
      .limit(120)
      .toArray()
      .then((all) => {
        const freq = new Map<number, number>();
        all.forEach((l) => {
          if (l.recipeId > 0) freq.set(l.recipeId, (freq.get(l.recipeId) || 0) + 1);
        });
        setRecentIds(
          Array.from(freq.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([id]) => id),
        );
      });
  }, [logs.length]);

  useEffect(() => {
    loadStats(today, 7).then(setWeek);
  }, [today, logs, activities]);

  useEffect(() => {
    if (!weightInput && profile) setWeightInput(String(profile.weight));
  }, [profile]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), toast.undo ? 6000 : 3000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const target = useMemo(() => {
    if (todayTarget) return todayTarget;
    if (profile) return { date: today, ...calcMacroTargets(profile) };
    return null;
  }, [todayTarget, profile, today]);

  const totals = useMemo(() => {
    const t = logs.reduce(
      (acc, l) => ({
        calories: acc.calories + l.calories * l.servings,
        protein: acc.protein + l.protein * l.servings,
        carbs: acc.carbs + l.carbs * l.servings,
        fat: acc.fat + l.fat * l.servings,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
    const burned = activities.reduce((a, l) => a + l.caloriesBurned, 0);
    return { ...t, burned };
  }, [logs, activities]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof logs> = { breakfast: [], lunch: [], dinner: [], snack: [] };
    logs.forEach((l) => map[l.mealType].push(l));
    Object.values(map).forEach((arr) => arr.sort((a, b) => a.createdAt - b.createdAt));
    return map;
  }, [logs]);

  const mealTotals = useMemo(() => {
    const t: Record<string, number> = { breakfast: 0, lunch: 0, dinner: 0, snack: 0 };
    logs.forEach((l) => {
      t[l.mealType] += l.calories * l.servings;
    });
    return t;
  }, [logs]);

  const suggestions = useMemo(() => {
    if (!target || recipes.length === 0) return [];
    return buildSuggestions({
      recipes,
      proteinTarget: target.proteinTarget,
      proteinConsumed: totals.protein,
      calorieTarget: target.calorieTarget,
      calorieConsumed: totals.calories,
      burned: totals.burned,
      excludeIds: logs.map((l) => l.recipeId).filter((id) => id > 0),
      count: 3,
    });
  }, [recipes, target, totals, logs]);

  const suggestion = suggestions.length ? suggestions[shuffle % suggestions.length] : null;
  const meal = nextMeal();
  const netIntake = totals.calories - totals.burned;
  const remaining = target ? Math.round(target.calorieTarget - netIntake) : 0;
  const over = target ? remaining < 0 : false;
  const progress = target ? Math.min(100, Math.max(0, (netIntake / target.calorieTarget) * 100)) : 0;

  const addSuggestion = async () => {
    if (!suggestion) return;
    const addedIds: number[] = [];
    for (const item of suggestion.items) {
      const id = await addFood({
        date: today,
        mealType: meal,
        recipeId: item.recipe.id!,
        recipeName: item.recipe.name,
        servings: item.servings,
        calories: item.recipe.calories,
        protein: item.recipe.protein,
        carbs: item.recipe.carbs,
        fat: item.recipe.fat,
      });
      addedIds.push(id);
    }
    setShuffle((v) => v + 1);
    setToast({
      text: `已将 ${addedIds.length} 项建议加入${MEAL_LABEL[meal]}`,
      undo: () => {
        Promise.all(addedIds.map((id) => removeFood(id)));
      },
    });
  };

  const addBatch = async (list: Recipe[], mealType: Recipe['mealType']) => {
    const addedIds: number[] = [];
    for (const recipe of list) {
      const id = await addFood({
        date: today,
        mealType,
        recipeId: recipe.id!,
        recipeName: recipe.name,
        servings: 1,
        calories: recipe.calories,
        protein: recipe.protein,
        carbs: recipe.carbs,
        fat: recipe.fat,
      });
      addedIds.push(id);
    }
    setToast({
      text: `已加入 ${list.length} 项到${MEAL_LABEL[mealType]}`,
      undo: () => {
        Promise.all(addedIds.map((id) => removeFood(id)));
      },
    });
  };

  const addOnline = async (result: OnlineResult, mealType: Recipe['mealType']) => {
    const id = await addFood({
      date: today,
      mealType,
      recipeId: -1,
      recipeName: result.name,
      servings: 1,
      calories: result.calories,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
    });
    setToast({
      text: `已加入 ${result.name} 到${MEAL_LABEL[mealType]}`,
      undo: () => {
        removeFood(id);
      },
    });
  };

  const saveWeightNow = async () => {
    const w = Number(weightInput);
    if (!w || w <= 0 || w > 500) return;
    await Promise.all([updateWeight(w), saveWeight(today, w)]);
    setToast({ text: `今日体重已记为 ${w} kg` });
  };

  const now = new Date();
  const dateLabel = `${now.getMonth() + 1} 月 ${now.getDate()} 日`;

  const streak = useMemo(() => {
    let n = 0;
    for (let i = week.length - 1; i >= 0; i -= 1) {
      if (week[i].entries > 0) n += 1;
      else break;
    }
    return n;
  }, [week]);

  const weekAvg = useMemo(() => {
    const recorded = week.filter((d) => d.entries > 0);
    if (!recorded.length) return 0;
    return Math.round(recorded.reduce((a, d) => a + d.intake, 0) / recorded.length);
  }, [week]);

  const greeting =
    now.getHours() < 11 ? '早上好' : now.getHours() < 14 ? '中午好' : now.getHours() < 18 ? '下午好' : '晚上好';

  if (!profile) {
    return (
      <div className="page-enter">
        <div className="pagehead">
          <h1>今日<small>先写一页身体数据</small></h1>
          <div className="meta">{today}</div>
        </div>
        <div className="panel" style={{ marginTop: 22, textAlign: 'center', padding: '38px 22px' }}>
          <p className="serif" style={{ fontSize: 22, margin: 0 }}>
            这本日课还没有名字
          </p>
          <p className="note" style={{ maxWidth: 360, margin: '10px auto 20px' }}>
            填身高、体重、目标和活动水平，热量预算和每天的建议才会算出来。数据只留在这台设备上，随时可以导出。
          </p>
          <button className="btn" onClick={() => onGoTo('me')}>
            去设置目标
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="pagehead">
        <h1>
          {dateLabel}
          <small>
            周{WEEK_DAYS[now.getDay()]} · {profile.goal === 'lose' ? '减脂中' : profile.goal === 'gain' ? '增肌中' : '保持中'}
          </small>
        </h1>
        <div className="meta">
          已摄入 <b>{Math.round(totals.calories)}</b> / {target?.calorieTarget ?? '—'} kcal
          <br />
          运动 −{Math.round(totals.burned)} · 余 <b>{remaining}</b>
        </div>
      </div>

      <p className="greeting">
        {greeting}，{profile.displayName || portalUser?.preferred_username || '你'}
        <small>
          {over
            ? `今日净摄入已超出 ${Math.abs(remaining)} kcal`
            : `今天还有 ${remaining} kcal 余量`}
          {' · '}蛋白还差 {Math.max(0, Math.round((target?.proteinTarget ?? 0) - totals.protein))} g
        </small>
      </p>

      <div className="daygrid">
        <div className="page-col">
          <CoachCard
            suggestion={suggestion}
            label={`${MEAL_LABEL[meal]}的建议`}
            targetText={target ? `按 ${target.calorieTarget} kcal · ${profile.weight} kg 计算` : undefined}
            onAdd={addSuggestion}
            onShuffle={() => setShuffle((v) => v + 1)}
            actionLabel={`加入${MEAL_LABEL[meal]}`}
            onOpenLog={() => onGoTo('me')}
          />

          <div className="qa-row">
            <button className="qa primary" onClick={() => setSelectorMeal(meal)}>
              <b>记一餐</b>
              <span>搜库 / AI 估算</span>
            </button>
            <button className="qa" onClick={() => setActivityOpen(true)}>
              <b>记运动</b>
              <span>按时长或手填</span>
            </button>
            <button
              className="qa"
              onClick={() => {
                weightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                window.setTimeout(() => {
                  weightRef.current?.focus();
                  weightRef.current?.select();
                }, 180);
              }}
            >
              <b>称重</b>
              <span>{profile.weight} kg</span>
            </button>
          </div>

          <div className="streak">
            <div className="dots" aria-label="近七天记录">
              {week.map((d) => (
                <i
                  key={d.date}
                  className={d.date === today ? 'today' : d.entries > 0 ? 'on' : ''}
                  title={`${d.date.slice(5)} · ${d.entries > 0 ? '有记录' : '没记录'}`}
                />
              ))}
            </div>
            <p>
              连续记录 <b>{streak} 天</b>
              {weekAvg > 0 && (
                <>
                  <br />
                  近七天平均 <b>{weekAvg} kcal</b>
                </>
              )}
            </p>
          </div>

          <div className="strip">
            <span>
              目标 <b>{target?.calorieTarget ?? '—'}</b>
            </span>
            <span>
              已摄入 <b>{Math.round(totals.calories)}</b>
            </span>
            <span>
              运动 <b>−{Math.round(totals.burned)}</b>
            </span>
            <span className={over ? 'hot' : ''}>
              余 <b>{remaining}</b>
            </span>
            <span style={{ marginLeft: 'auto' }}>
              <span className={over ? 'seal' : 'seal ok'} style={{ padding: '2px 6px', fontSize: 11, transform: 'none' }}>
                {over ? '超标' : '目标内'}
              </span>
            </span>
          </div>
          <div className={'bar' + (over ? ' seal' : '')}>
            <i style={{ width: `${progress}%` }} />
          </div>

          {MEALS.map((m) => {
            const items = grouped[m.key];
            return (
              <section className="section" key={m.key}>
                <div className="section-h">
                  <h2>{m.label}</h2>
                  {items.length > 0 && <span className="stamp">{timeLabel(items[0].createdAt)}</span>}
                  <span className="sum">{Math.round(mealTotals[m.key])} kcal</span>
                </div>
                {items.length === 0 ? (
                  <div className="empty">
                    <span>还没写</span>
                    <button onClick={() => setSelectorMeal(m.key)}>＋ 记{m.label}</button>
                  </div>
                ) : (
                  <>
                    {items.map((item) => (
                      <button key={item.id} className="entry" onClick={() => onGoTo('log', today)}>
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
                    ))}
                    <button className="addline" onClick={() => setSelectorMeal(m.key)}>
                      <i>＋</i>再记一条到{m.label}
                    </button>
                  </>
                )}
              </section>
            );
          })}

          <section className="section">
            <div className="section-h">
              <h2>运动</h2>
              {activities.length > 0 && <span className="stamp">{activities[0].duration > 0 ? `${activities[0].duration} 分钟` : '手记'}</span>}
              <span className="sum">−{Math.round(totals.burned)} kcal</span>
            </div>
            {activities.length === 0 ? (
              <div className="empty">
                <span>今天还没有动</span>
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
                </div>
              ))
            )}
          </section>

          <section className="section">
            <div className="section-h">
              <h2>日结</h2>
              <span className="stamp">{today}</span>
              <span className="sum">{over ? '超标' : '目标内'}</span>
            </div>
            <div className="stat-row" style={{ marginTop: 10, borderLeft: 0, borderRight: 0 }}>
              <div>
                <p>摄入</p>
                <b>{Math.round(totals.calories)}</b>
              </div>
              <div>
                <p>消耗</p>
                <b>{Math.round(totals.burned)}</b>
              </div>
              <div>
                <p>余量</p>
                <b>{remaining}</b>
              </div>
            </div>
            <p className="note" style={{ marginTop: 10 }}>
              这一页写得差不多了。数据目前保存在这台设备的浏览器中，离线可用；换设备前请在「我」里导出 JSON。
            </p>
          </section>
        </div>

        <aside className="aside">
          <div className="panel">
            <div className="panel-h">
              <span>今日宏量</span>
              <b>{target ? `P ${target.proteinTarget} / C ${target.carbsTarget} / F ${target.fatTarget}` : '—'}</b>
            </div>
            {[
              { n: '蛋白', v: totals.protein, t: target?.proteinTarget ?? 0 },
              { n: '碳水', v: totals.carbs, t: target?.carbsTarget ?? 0 },
              { n: '脂肪', v: totals.fat, t: target?.fatTarget ?? 0 },
            ].map((m) => (
              <div className={'macro' + (m.v > m.t ? ' over' : '')} key={m.n}>
                <span className="n">{m.n}</span>
                <i className="leader" />
                <b>
                  {Math.round(m.v)} <small>/ {m.t} g</small>
                </b>
              </div>
            ))}
          </div>

          <div className="panel">
            <div className="panel-h">
              <span>体重</span>
              <b>{weightLogs.length ? `最近 ${weightLogs[weightLogs.length - 1].date.slice(5)}` : '还没有记录'}</b>
            </div>
            <div className="row" style={{ gap: 10 }}>
              <input
                className="field field-num"
                style={{ fontSize: 22, flex: 1 }}
                type="number"
                inputMode="decimal"
                step="0.1"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                aria-label="体重 kg"
                ref={weightRef}
              />
              <span className="mono" style={{ fontSize: 11, color: 'var(--soft)' }}>
                kg
              </span>
              <button className="btn btn-sm" onClick={saveWeightNow}>
                记录
              </button>
            </div>
            <p className="note" style={{ margin: '8px 0 0' }}>
              同一天只留一条；改体重会同步重算今天的宏量目标。
            </p>
          </div>

          <div className="panel">
            <div className="panel-h">
              <span>账号</span>
              <b>{portalUser ? '门户已登录' : '本机离线'}</b>
            </div>
            <p className="note" style={{ margin: 0 }}>
              {portalUser ? (
                <>
                  已通过 WayneApps 门户登录，当前身份 <b>{portalUser.preferred_username}</b>。
                </>
              ) : (
                <>
                  当前处于本机离线模式，使用 <b>{profile.displayName || '本机用户'}</b> 的日课。
                </>
              )}
              数据暂存于本机 IndexedDB，可在「我」中导出 JSON 或配置云同步。
            </p>
            <button className="linkish" style={{ marginTop: 8 }} onClick={() => onGoTo('me')}>
              看看数据与设置
            </button>
          </div>

          <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => onGoTo('trends')}>
            打开本周周报
          </button>
        </aside>
      </div>

      {selectorMeal && (
        <FoodSelector
          mealType={selectorMeal}
          recentRecipeIds={recentIds}
          onSelectOnline={addOnline}
          onSelectBatch={addBatch}
          onClose={() => setSelectorMeal(null)}
        />
      )}
      {activityOpen && <ActivitySheet date={today} onClose={() => setActivityOpen(false)} />}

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
