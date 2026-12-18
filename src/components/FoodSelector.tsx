import { useEffect, useMemo, useRef, useState } from 'react';
import { Sheet } from './Sheet';
import { CATEGORY_NAMES, type Category, type Recipe } from '../db/database';
import { useRecipeStore } from '../stores/recipeStore';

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
  onSelectOnline: (result: OnlineResult) => void;
  onSelectBatch: (recipes: Recipe[]) => void;
  onClose: () => void;
}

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
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'all' | 'recent'>('all');
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [online, setOnline] = useState<OnlineResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [custom, setCustom] = useState({ name: '', calories: '', protein: '', saveToLibrary: true });
  const timerRef = useRef<number | undefined>(undefined);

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
      list = recipes.filter((r) => r.mealType === mealType || mealType === 'snack');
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
  }, [recipes, mealType, category, search, recentRecipeIds]);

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

  const chosen = recipes.filter((r) => r.id !== undefined && selected.has(r.id));
  const totals = chosen.reduce(
    (acc, r) => ({
      kcal: acc.kcal + r.calories,
      protein: acc.protein + r.protein,
    }),
    { kcal: 0, protein: 0 },
  );

  const addCustom = async () => {
    const name = custom.name.trim();
    const kcal = Math.round(Number(custom.calories));
    if (!name || !kcal) return;
    const protein = Number(custom.protein) || 0;
    if (custom.saveToLibrary) {
      const id = await addRecipeToLibrary({
        name,
        mealType,
        category: 'home-cooking',
        calories: kcal,
        protein,
        carbs: 0,
        fat: 0,
        servingSize: 1,
        servingUnit: '份',
        isPreset: false,
      });
      onSelectBatch([
        {
          id,
          name,
          mealType,
          category: 'home-cooking',
          calories: kcal,
          protein,
          carbs: 0,
          fat: 0,
          servingSize: 1,
          servingUnit: '份',
          isPreset: false,
        },
      ]);
    } else {
      onSelectOnline({
        name,
        calories: kcal,
        protein,
        carbs: 0,
        fat: 0,
      });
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
          onSelectBatch(chosen);
          onClose();
        }}
      >
        加入{MEAL_LABEL[mealType]}
      </button>
    </>
  );

  return (
    <Sheet title={`记一餐 · ${MEAL_LABEL[mealType]}`} onClose={onClose} footer={footer}>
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
        <button className="linkish" style={{ flex: 'none', whiteSpace: 'nowrap' }} onClick={() => setShowCustom((v) => !v)}>
          自定义
        </button>
      </div>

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
              加入这一餐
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
        return (
          <button key={r.id} className={`pick${on ? ' on' : ''}`} onClick={() => toggle(r.id!)}>
            <span className="n">
              {r.name}
              <small>
                {r.servingSize}
                {r.servingUnit} · P {r.protein} C {r.carbs} F {r.fat}
              </small>
            </span>
            <span className="k">{r.calories} kcal</span>
            <span className="ck">✓</span>
          </button>
        );
      })}
      {filtered.length === 0 && !searching && (
        <p className="note" style={{ padding: '10px 0' }}>
          库里没有这一项。搜到的是联网结果吗？没有的话用「自定义」直接记。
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
              <button className="btn btn-outline btn-sm" onClick={() => onSelectOnline(r)}>
                加入
              </button>
            </div>
          ))}
          {!searching && online.length === 0 && (
            <p className="note" style={{ padding: '8px 0' }}>
              没查到可用结果（联网搜索需要外网；也可以直接自定义）。
            </p>
          )}
        </>
      )}

    </Sheet>
  );
}
