import { useMemo, useState } from 'react';
import { CATEGORY_NAMES, type Category, type Recipe } from '../db/database';
import { useRecipeStore } from '../stores/recipeStore';
import { Sheet } from '../components/Sheet';
import { FOOD_DATA } from '../data/foodSources';

const MEALS: Array<{ key: Recipe['mealType']; label: string }> = [
  { key: 'breakfast', label: '早餐' },
  { key: 'lunch', label: '午餐' },
  { key: 'dinner', label: '晚餐' },
  { key: 'snack', label: '加餐' },
];

const CATEGORIES = Object.keys(CATEGORY_NAMES) as Category[];

const EMPTY: Omit<Recipe, 'id'> = {
  name: '',
  mealType: 'lunch',
  category: 'home-cooking',
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  servingSize: 100,
  servingUnit: 'g',
  isPreset: false,
};

export default function Recipes() {
  const recipes = useRecipeStore((s) => s.recipes);
  const add = useRecipeStore((s) => s.add);
  const update = useRecipeStore((s) => s.update);
  const remove = useRecipeStore((s) => s.remove);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [editing, setEditing] = useState<Recipe | null>(null);
  const [form, setForm] = useState<Omit<Recipe, 'id'>>(EMPTY);
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    let out = recipes;
    if (category !== 'all') out = out.filter((r) => r.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      out = out.filter((r) => r.name.toLowerCase().includes(q));
    }
    return out;
  }, [recipes, category, query]);

  const openNew = () => {
    setEditing(null);
    setForm(EMPTY);
    setOpen(true);
  };

  const openEdit = (r: Recipe) => {
    setEditing(r);
    setForm({ ...r });
    setOpen(true);
  };

  const save = async () => {
    if (!form.name.trim()) return;
    let payload = { ...form };
    // 内置条目：营养值由「每 100 g × 份量」算，避免手改后和来源对不上
    const per100 = editing?.per100;
    if (per100 && form.servingSize > 0) {
      const k = form.servingSize / 100;
      payload = {
        ...payload,
        calories: Math.round(per100.calories * k),
        protein: Math.round(per100.protein * k * 10) / 10,
        carbs: Math.round(per100.carbs * k * 10) / 10,
        fat: Math.round(per100.fat * k * 10) / 10,
      };
    }
    if (!payload.calories && !per100) return;
    if (editing?.id) {
      await update(editing.id, payload);
    } else {
      await add(payload);
    }
    setOpen(false);
  };

  const destroy = async () => {
    if (editing?.id) {
      await remove(editing.id);
      setOpen(false);
    }
  };

  return (
    <div className="page-enter">
      <div className="pagehead">
        <h1>
          食物库
          <small>本地 {recipes.length} 项</small>
        </h1>
        <div className="meta">
          数据 · USDA + TFND
          <br />
          数据版本 {FOOD_DATA.version}
        </div>
      </div>

      <div className="row" style={{ gap: 14, marginTop: 12 }}>
        <input
          className="field"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜食物名，例如「鸡胸」"
          aria-label="搜索食物库"
        />
        <button className="btn btn-sm" onClick={openNew}>
          ＋ 新建
        </button>
      </div>

      <p className="note" style={{ marginTop: 10 }}>
        营养值来自 TFND（单一食物）与 USDA（组合菜，按食材克数计算）；点开任一条可看每 100 g、食材与来源。自建条目按你填写的值。
      </p>

      <div className="chips" style={{ marginTop: 12 }}>
        <button className={`chip${category === 'all' ? ' on' : ''}`} onClick={() => setCategory('all')}>
          全部
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`chip${category === c ? ' on' : ''}`}
            onClick={() => setCategory(c)}
          >
            {CATEGORY_NAMES[c]}
          </button>
        ))}
      </div>

      <section className="section" style={{ marginTop: 18 }}>
        <div className="section-h">
          <h2>{category === 'all' ? '全部条目' : CATEGORY_NAMES[category]}</h2>
          <span className="stamp">{list.length} 项</span>
          <span className="sum">按名称排序</span>
        </div>
        {list.slice(0, 120).map((r) => (
          <button className="entry" key={r.id} onClick={() => openEdit(r)}>
            <span className="t">{r.servingSize}{r.servingUnit}</span>
            <span className="name">
              {r.name}
              <small>
                P {r.protein} · C {r.carbs} · F {r.fat}
              </small>
            </span>
            <i className="leader" />
            <span className="kcal">{r.calories}</span>
          </button>
        ))}
        {list.length === 0 && (
          <div className="empty">
            <span>没有匹配的条目</span>
            <button onClick={openNew}>＋ 新建一条</button>
          </div>
        )}
      </section>

      {open && (
        <Sheet
          title={editing ? '改一条食物' : '新建食物'}
          onClose={() => setOpen(false)}
          footer={
            <>
              {editing && !editing.isPreset && (
                <button className="btn-quiet" onClick={destroy}>
                  删除
                </button>
              )}
              <button className="btn" style={{ marginLeft: 'auto' }} onClick={save} disabled={!form.name.trim()}>
                保存
              </button>
            </>
          }
        >
          <label className="field-label">名称</label>
          <input
            className="field"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="例如：番茄牛腩"
            autoFocus
          />

          <p className="field-label" style={{ marginTop: 14 }}>餐段</p>
          <div className="seg">
            {MEALS.map((m) => (
              <button
                key={m.key}
                className={form.mealType === m.key ? 'on' : ''}
                onClick={() => setForm({ ...form, mealType: m.key })}
              >
                {m.label}
              </button>
            ))}
          </div>

          <p className="field-label" style={{ marginTop: 14 }}>分类</p>
          <select
            className="field"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_NAMES[c]}
              </option>
            ))}
          </select>

          <div style={{ marginTop: 16 }}>
            <p className="field-label">
              每份营养
              {editing?.per100 ? '（内置条目：按每 100 g × 份量自动计算）' : ''}
            </p>
            <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
              {([
                ['calories', '热量', 'kcal'],
                ['protein', '蛋白', 'g'],
                ['carbs', '碳水', 'g'],
                ['fat', '脂肪', 'g'],
              ] as const).map(([key, label, unit]) => (
                <div key={key} style={{ flex: '1 1 80px' }}>
                  <label className="field-label">{label}（{unit}）</label>
                  <input
                    className="field field-num"
                    type="number"
                    inputMode="decimal"
                    value={form[key] as number}
                    disabled={Boolean(editing?.per100)}
                    onChange={(e) => setForm({ ...form, [key]: Number(e.target.value) })}
                  />
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <p className="field-label">一份是多少</p>
            <div className="row" style={{ gap: 12 }}>
              <div style={{ flex: 1 }}>
                <input
                  className="field field-num"
                  type="number"
                  inputMode="decimal"
                  value={form.servingSize}
                  onChange={(e) => setForm({ ...form, servingSize: Number(e.target.value) })}
                />
              </div>
              <div style={{ width: 90 }}>
                <input
                  className="field"
                  value={form.servingUnit}
                  onChange={(e) => setForm({ ...form, servingUnit: e.target.value })}
                  placeholder="g"
                />
              </div>
            </div>
          </div>

          {editing?.per100 && (
            <div style={{ marginTop: 16, borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
              <p className="field-label">每 100 g</p>
              <div className="macro">
                <span className="n">热量</span>
                <i className="leader" />
                <b>{editing.per100.calories} kcal</b>
              </div>
              <div className="macro">
                <span className="n">蛋白</span>
                <i className="leader" />
                <b>{editing.per100.protein} g</b>
              </div>
              <div className="macro">
                <span className="n">碳水</span>
                <i className="leader" />
                <b>{editing.per100.carbs} g</b>
              </div>
              <div className="macro">
                <span className="n">脂肪</span>
                <i className="leader" />
                <b>{editing.per100.fat} g</b>
              </div>
              <p className="note" style={{ marginTop: 8 }}>
                膳食纤维 {editing.per100.fiber} g · 钠 {editing.per100.sodium} mg / 100 g
              </p>
            </div>
          )}

          {editing?.ingredients && editing.ingredients.length > 0 && (
            <p className="note" style={{ marginTop: 12 }}>
              食材：{editing.ingredients.map((i) => `${i.name} ${i.grams} g`).join('、')}
            </p>
          )}

          {editing?.source && (
            <p className="note" style={{ marginTop: 8 }}>
              来源：{editing.source.name} · {editing.source.version} · 编号 {editing.source.ids.join(' / ')}
            </p>
          )}

          {editing?.isPreset && (
            <p className="note" style={{ marginTop: 8 }}>
              内置条目会随数据版本更新被替换；自建条目不受影响。
            </p>
          )}
        </Sheet>
      )}
    </div>
  );
}
