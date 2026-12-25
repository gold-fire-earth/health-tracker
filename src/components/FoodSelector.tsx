import { useEffect, useMemo, useRef, useState } from 'react';
import { Sheet } from './Sheet';
import { DishThumb } from './DishThumb';
import { CATEGORY_NAMES, type Category, type Recipe } from '../db/database';
import { useRecipeStore } from '../stores/recipeStore';
import { COOKING_METHOD_META, inferCookingMethod, inferPortionHint } from '../utils/foodMeta';
import {
  estimateMeal,
  getAiEstimateEndpoint,
  setAiEstimateEndpoint,
  type MealEstimateResult,
} from '../utils/aiEstimate';

export interface OnlineResult {
  name: string;
  brand?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize?: string;
}

interface Props {
  mealType: Recipe['mealType'];
  recentRecipeIds: number[];
  onSelectOnline: (result: OnlineResult, mealType: Recipe['mealType']) => void;
  onSelectBatch: (recipes: Recipe[], mealType: Recipe['mealType']) => void;
  onClose: () => void;
}

const MEALS: Array<{ key: Recipe['mealType']; label: string }> = [
  { key: 'breakfast', label: '早餐' },
  { key: 'lunch', label: '午餐' },
  { key: 'dinner', label: '晚餐' },
  { key: 'snack', label: '加餐' },
];

const MEAL_LABEL: Record<Recipe['mealType'], string> = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '加餐',
};

const ALL_CATEGORIES = Object.keys(CATEGORY_NAMES) as Category[];

export function FoodSelector({ mealType, recentRecipeIds, onSelectOnline, onSelectBatch, onClose }: Props) {
  const recipes = useRecipeStore((s) => s.recipes);
  const addRecipeToLibrary = useRecipeStore((s) => s.add);
  const [activeMeal, setActiveMeal] = useState<Recipe['mealType']>(mealType);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'all' | 'recent'>('all');
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [online, setOnline] = useState<OnlineResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [custom, setCustom] = useState({ name: '', calories: '', protein: '', saveToLibrary: true });

  // 自然语言 AI 估算状态
  const [showAi, setShowAi] = useState(false);
  const [aiText, setAiText] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiResult, setAiResult] = useState<MealEstimateResult | null>(null);
  const [aiChecked, setAiChecked] = useState<Set<number>>(new Set());
  const [showAiConfig, setShowAiConfig] = useState(false);
  const [aiEndpoint, setAiEndpoint] = useState(() => getAiEstimateEndpoint());

  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    setActiveMeal(mealType);
  }, [mealType]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list: Recipe[];
    if (category === 'recent') {
      list = recipes.filter((r) => recentRecipeIds.includes(r.id!));
    } else if (category !== 'all') {
      list = recipes.filter((r) => r.category === category);
    } else if (q) {
      list = recipes;
    } else {
      list = recipes.filter((r) => r.mealType === activeMeal || activeMeal === 'snack');
    }
    if (q) {
      list = list.filter((r) => r.name.toLowerCase().includes(q));
    } else if (category !== 'recent') {
      list = [...list].sort((a, b) => {
        const ai = recentRecipeIds.indexOf(a.id!);
        const bi = recentRecipeIds.indexOf(b.id!);
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return a.name.localeCompare(b.name, 'zh');
      });
    }
    return list.slice(0, 60);
  }, [recipes, activeMeal, category, search, recentRecipeIds]);

  useEffect(() => {
    const q = search.trim();
    if (q.length < 2) {
      setOnline([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(async () => {
      try {
        const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
          q,
        )}&json=1&page_size=12&search_simple=1`;
        const res = await fetch(url);
        const data = (await res.json()) as {
          products?: Array<{
            product_name?: string;
            brands?: string;
            nutriments?: Record<string, number>;
            serving_size?: string;
          }>;
        };
        const results: OnlineResult[] = (data.products || [])
          .filter((p) => p.product_name && p.nutriments?.['energy-kcal_100g'])
          .slice(0, 12)
          .map((p) => ({
            name: p.product_name!,
            brand: p.brands || '',
            calories: Math.round(p.nutriments?.['energy-kcal_100g'] || 0),
            protein: +(p.nutriments?.proteins_100g || 0).toFixed(1),
            carbs: +(p.nutriments?.carbohydrates_100g || 0).toFixed(1),
            fat: +(p.nutriments?.fat_100g || 0).toFixed(1),
            servingSize: p.serving_size || '100 g',
          }));
        setOnline(results);
      } catch {
        setOnline([]);
      } finally {
        setSearching(false);
      }
    }, 420);
    return () => window.clearTimeout(timerRef.current);
  }, [search]);

  const toggle = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAiItem = (idx: number) => {
    setAiChecked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const chosen = recipes.filter((r) => r.id !== undefined && selected.has(r.id));
  const totals = chosen.reduce(
    (acc, r) => ({
      kcal: acc.kcal + r.calories,
      protein: acc.protein + r.protein,
    }),
    { kcal: 0, protein: 0 },
  );

  const runAiEstimate = async () => {
    if (!aiText.trim()) return;
    setAiBusy(true);
    try {
      const res = await estimateMeal(aiText, activeMeal, recipes);
      setAiResult(res);
      setAiChecked(new Set(res.items.map((_, idx) => idx)));
    } finally {
      setAiBusy(false);
    }
  };

  const checkedAiItems = aiResult ? aiResult.items.filter((_, idx) => aiChecked.has(idx)) : [];

  const applyAiItems = () => {
    if (checkedAiItems.length === 0) return;
    for (const item of checkedAiItems) {
      onSelectOnline(
        {
          name: `${item.name}（${item.servingLabel}）`,
          calories: item.calories,
          protein: item.protein,
          carbs: item.carbs,
          fat: item.fat,
          servingSize: item.servingLabel,
        },
        activeMeal,
      );
    }
    setAiText('');
    setAiResult(null);
    setAiChecked(new Set());
    setShowAi(false);
    onClose();
  };

  const addCustom = async () => {
    const name = custom.name.trim();
    const kcal = Math.round(Number(custom.calories));
    if (!name || !kcal) return;
    const protein = Number(custom.protein) || 0;
    if (custom.saveToLibrary) {
      const id = await addRecipeToLibrary({
        name,
        mealType: activeMeal,
        category: 'home-cooking',
        calories: kcal,
        protein,
        carbs: 0,
        fat: 0,
        servingSize: 1,
        servingUnit: '份',
        isPreset: false,
      });
      onSelectBatch(
        [
          {
            id,
            name,
            mealType: activeMeal,
            category: 'home-cooking',
            calories: kcal,
            protein,
            carbs: 0,
            fat: 0,
            servingSize: 1,
            servingUnit: '份',
            isPreset: false,
          },
        ],
        activeMeal,
      );
    } else {
      onSelectOnline(
        {
          name,
          calories: kcal,
          protein,
          carbs: 0,
          fat: 0,
        },
        activeMeal,
      );
    }
    setCustom({ name: '', calories: '', protein: '', saveToLibrary: true });
    setShowCustom(false);
  };

  const footer = (
    <>
      <span className="total">
        已选 {selected.size} 项
        <b>{totals.kcal} kcal</b>
      </span>
      <button
        className="btn"
        disabled={selected.size === 0}
        onClick={() => {
          onSelectBatch(chosen, activeMeal);
          onClose();
        }}
      >
        加入{MEAL_LABEL[activeMeal]}
      </button>
    </>
  );

  return (
    <Sheet title={`记一餐 · ${MEAL_LABEL[activeMeal]}`} onClose={onClose} footer={footer}>
      <div className="seg" style={{ marginBottom: 12 }} role="group" aria-label="选择餐段">
        {MEALS.map((m) => (
          <button
            key={m.key}
            type="button"
            className={activeMeal === m.key ? 'on' : ''}
            onClick={() => setActiveMeal(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="row" style={{ gap: 8 }}>
        <input
          className="field"
          style={{ fontSize: 16 }}
          autoFocus
          placeholder="搜索食物，或输两个字母联网查"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="搜索食物"
        />
        <button
          className="linkish"
          style={{ flex: 'none', whiteSpace: 'nowrap' }}
          onClick={() => {
            setShowAi((v) => !v);
            setShowCustom(false);
          }}
        >
          AI 估算
        </button>
        <button
          className="linkish"
          style={{ flex: 'none', whiteSpace: 'nowrap' }}
          onClick={() => {
            setShowCustom((v) => !v);
            setShowAi(false);
          }}
        >
          自定义
        </button>
      </div>

      {showAi && (
        <div className="ai-box">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span className="field-label" style={{ marginBottom: 0 }}>
              一句话记一餐 · {aiEndpoint ? '已接远端 AI' : '本地解析兜底'}
            </span>
            <button
              type="button"
              className="linkish"
              style={{ fontSize: 11.5 }}
              onClick={() => setShowAiConfig((v) => !v)}
            >
              {showAiConfig ? '收起接口' : '接口设置'}
            </button>
          </div>

          {showAiConfig && (
            <div style={{ marginBottom: 8 }}>
              <input
                className="field"
                style={{ fontSize: 13 }}
                value={aiEndpoint}
                onChange={(e) => {
                  setAiEndpoint(e.target.value);
                  setAiEstimateEndpoint(e.target.value);
                }}
                placeholder="可选：留空用本地规则，或填 /api/ai/estimate-meal"
              />
            </div>
          )}

          <textarea
            value={aiText}
            onChange={(e) => setAiText(e.target.value)}
            placeholder="试试输入：半碗米饭 + 一份番茄炒蛋 + 一杯无糖拿铁"
            aria-label="自然语言描述这一餐"
          />

          <div className="row" style={{ marginTop: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="note" style={{ margin: 0 }}>
              支持「半碗 / 200g / 无糖 / 少糖」等口语表达
            </span>
            <button
              type="button"
              className="btn btn-sm"
              disabled={!aiText.trim() || aiBusy}
              onClick={runAiEstimate}
            >
              {aiBusy ? '估算中…' : '估算热量'}
            </button>
          </div>

          {aiResult && (
            <div style={{ marginTop: 10, borderTop: '1px solid var(--rule)', paddingTop: 8 }}>
              <p className="note" style={{ margin: '0 0 6px' }}>
                {aiResult.note}（可取消勾选不需要的条目）
              </p>
              {aiResult.items.map((item, idx) => {
                const checked = aiChecked.has(idx);
                return (
                  <label
                    className="ai-item"
                    key={`${item.name}-${idx}`}
                    style={{ cursor: 'pointer', opacity: checked ? 1 : 0.45 }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAiItem(idx)}
                      style={{ width: 16, height: 16, flex: 'none' }}
                    />
                    <span className="n">
                      <span className="dish-title">
                        {item.name}
                        <span className="meta-pill">
                          {item.confidence === 'ai'
                            ? 'AI'
                            : item.confidence === 'local-match'
                              ? '本地库'
                              : '参考估算'}
                        </span>
                      </span>
                      <small>
                        {item.servingLabel} · P {item.protein} C {item.carbs} F {item.fat}
                        {item.note ? ` · ${item.note}` : ''}
                      </small>
                    </span>
                    <span className="mono" style={{ fontSize: 12.5 }}>
                      {item.calories} kcal
                    </span>
                  </label>
                );
              })}
              {aiResult.items.length > 0 && (
                <div className="row" style={{ marginTop: 10, justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--soft)' }}>
                    已选 {checkedAiItems.length} 项 · {checkedAiItems.reduce((s, x) => s + x.calories, 0)} kcal
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={checkedAiItems.length === 0}
                    onClick={applyAiItems}
                  >
                    加入{MEAL_LABEL[activeMeal]}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {showCustom && (
        <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--rule)' }}>
          <div className="row" style={{ gap: 10 }}>
            <div style={{ flex: 1 }}>
              <label className="field-label">名称</label>
              <input
                className="field"
                value={custom.name}
                onChange={(e) => setCustom({ ...custom, name: e.target.value })}
                placeholder="例如：公司食堂盒饭"
              />
            </div>
            <div style={{ width: 84 }}>
              <label className="field-label">热量</label>
              <input
                className="field field-num"
                type="number"
                inputMode="numeric"
                value={custom.calories}
                onChange={(e) => setCustom({ ...custom, calories: e.target.value })}
                placeholder="kcal"
              />
            </div>
            <div style={{ width: 84 }}>
              <label className="field-label">蛋白 g</label>
              <input
                className="field field-num"
                type="number"
                inputMode="decimal"
                value={custom.protein}
                onChange={(e) => setCustom({ ...custom, protein: e.target.value })}
                placeholder="选填"
              />
            </div>
          </div>
          <div className="row" style={{ marginTop: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <label className="note" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={custom.saveToLibrary}
                onChange={(e) => setCustom({ ...custom, saveToLibrary: e.target.checked })}
              />
              同时存入食物库
            </label>
            <button className="btn btn-sm" onClick={addCustom}>
              加入{MEAL_LABEL[activeMeal]}
            </button>
          </div>
        </div>
      )}

      <div className="chips" style={{ marginTop: 12 }}>
        <button className={`chip${category === 'all' ? ' on' : ''}`} onClick={() => setCategory('all')}>
          全部
        </button>
        <button
          className={`chip${category === 'recent' ? ' on' : ''}`}
          onClick={() => setCategory('recent')}
        >
          常吃
        </button>
        {ALL_CATEGORIES.map((c) => (
          <button
            key={c}
            className={`chip${category === c ? ' on' : ''}`}
            onClick={() => setCategory(c)}
          >
            {CATEGORY_NAMES[c]}
          </button>
        ))}
      </div>

      <p className="field-label" style={{ marginTop: 14 }}>
        本地食物库 · {filtered.length} 项
      </p>
      {filtered.map((r) => {
        const on = selected.has(r.id!);
        const method = inferCookingMethod(r);
        const portion = inferPortionHint(r);
        return (
          <button key={r.id} className={`pick${on ? ' on' : ''}`} onClick={() => toggle(r.id!)}>
            <DishThumb category={r.category} imageDataUrl={r.imageDataUrl} alt={r.name} size={30} />
            <span className="n">
              <span className="dish-title">
                {r.name}
                {method !== 'other' && <span className="meta-pill">{COOKING_METHOD_META[method].label}</span>}
              </span>
              <small>
                {r.servingSize}
                {r.servingUnit}（{portion}）· P {r.protein} C {r.carbs} F {r.fat}
              </small>
            </span>
            <span className="k">{r.calories} kcal</span>
            <span className="ck">✓</span>
          </button>
        );
      })}
      {filtered.length === 0 && !searching && (
        <p className="note" style={{ padding: '10px 0' }}>
          库里没有这一项。可以点右上「AI 估算」一句话估算，或用「自定义」直接记。
        </p>
      )}

      {search.trim().length >= 2 && (
        <>
          <p className="field-label" style={{ marginTop: 14 }}>
            联网结果 · OpenFoodFacts {searching ? '· 查询中' : ''}
          </p>
          {online.map((r, i) => (
            <div className="pick" key={`${r.name}-${i}`} style={{ cursor: 'default' }}>
              <span className="n">
                {r.name}
                <small>
                  {[r.brand, r.servingSize].filter(Boolean).join(' · ')}
                </small>
              </span>
              <span className="k">{r.calories} kcal</span>
              <button className="btn btn-outline btn-sm" onClick={() => onSelectOnline(r, activeMeal)}>
                加入
              </button>
            </div>
          ))}
          {!searching && online.length === 0 && (
            <p className="note" style={{ padding: '8px 0' }}>
              没查到可用结果（联网搜索需要外网；也可以直接自定义或用 AI 估算）。
            </p>
          )}
        </>
      )}

    </Sheet>
  );
}
