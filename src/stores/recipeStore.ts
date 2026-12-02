import { create } from 'zustand';
import { db, type Recipe } from '../db/database';
import presetRecipes, { PRESET_DATA_VERSION } from '../data/presetRecipes';

interface RecipeStore {
  recipes: Recipe[];
  loading: boolean;
  load: () => Promise<void>;
  add: (r: Omit<Recipe, 'id'>) => Promise<number>;
  update: (id: number, r: Partial<Recipe>) => Promise<void>;
  remove: (id: number) => Promise<void>;
  getById: (id: number) => Recipe | undefined;
}

/** 补齐内置食谱，并在数据版本变化时整批替换预设；自建条目不动。 */
async function syncPresets(): Promise<void> {
  const initial = await db.recipes.toArray();

  // 数据版本升级：先删掉旧版预设，再补新数据，避免同名老条目挡住新值
  const stale = initial.filter((r) => r.isPreset && r.dataVersion !== PRESET_DATA_VERSION);
  if (stale.length > 0) {
    await db.recipes.bulkDelete(stale.map((r) => r.id!));
  }

  const existing = await db.recipes.toArray();
  const names = new Set(existing.map((r) => r.name));
  const customNames = new Set(existing.filter((r) => !r.isPreset).map((r) => r.name));
  const missing = presetRecipes.filter((p) => !names.has(p.name) && !customNames.has(p.name));
  if (missing.length > 0) await db.recipes.bulkAdd(missing as Recipe[]);

  // 老数据补 category
  const presetMap = new Map(presetRecipes.map((p) => [p.name, p]));
  for (const r of existing) {
    if (!(r as { category?: string }).category && presetMap.has(r.name)) {
      await db.recipes.update(r.id!, { category: presetMap.get(r.name)!.category });
    }
  }

  // 无论哪条分支，最后都做一次重名清理，避免多标签页同时首次启动插两遍
  const all = await db.recipes.toArray();
  const firstByName = new Map<string, number>();
  const duplicates: number[] = [];
  for (const r of all) {
    const kept = firstByName.get(r.name);
    if (kept === undefined) firstByName.set(r.name, r.id!);
    else duplicates.push(r.id!);
  }
  if (duplicates.length) await db.recipes.bulkDelete(duplicates);
}

/** 同一时刻只跑一次；有 Web Locks 时跨标签页互斥。 */
let loadOnce: Promise<void> | null = null;

export const useRecipeStore = create<RecipeStore>((set, get) => ({
  recipes: [],
  loading: true,

  load: () => {
    if (loadOnce) return loadOnce;
    loadOnce = (async () => {
      const locks = (navigator as Navigator & { locks?: LockManager }).locks;
      if (locks?.request) {
        await locks.request('health-tracker-recipes', syncPresets);
      } else {
        await syncPresets();
      }
      const all = await db.recipes.orderBy('name').toArray();
      set({ recipes: all, loading: false });
    })().finally(() => {
      loadOnce = null;
    });
    return loadOnce;
  },

  add: async (r) => {
    const id = await db.recipes.add(r as Recipe);
    set((s) => ({ recipes: [...s.recipes, { ...r, id } as Recipe] }));
    return id as number;
  },

  update: async (id, r) => {
    await db.recipes.update(id, r);
    set((s) => ({
      recipes: s.recipes.map((x) => (x.id === id ? { ...x, ...r } : x)),
    }));
  },

  remove: async (id) => {
    await db.recipes.delete(id);
    set((s) => ({ recipes: s.recipes.filter((x) => x.id !== id) }));
  },

  getById: (id) => get().recipes.find((r) => r.id === id),
}));
