import { create } from 'zustand';
import { db, type WeightLog } from '../db/database';

interface WeightLogStore {
  logs: WeightLog[];
  loading: boolean;
  /** 按日期升序加载全部体重记录。 */
  load: () => Promise<void>;
  /** 按日期写入（当天已有记录则更新，否则新增）。 */
  upsert: (date: string, weight: number) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

export const useWeightLogStore = create<WeightLogStore>((set) => ({
  logs: [],
  loading: true,

  load: async () => {
    set({ loading: true });
    const logs = await db.weightLogs.orderBy('date').toArray();
    set({ logs, loading: false });
  },

  upsert: async (date, weight) => {
    const existing = await db.weightLogs.where('date').equals(date).first();
    if (existing?.id) {
      await db.weightLogs.update(existing.id, { weight });
      set((s) => ({
        logs: s.logs.map((l) => (l.id === existing.id ? { ...l, weight } : l)),
      }));
    } else {
      const entry = { date, weight, createdAt: Date.now() };
      const id = await db.weightLogs.add(entry);
      set((s) => ({ logs: [...s.logs, { ...entry, id }].sort((a, b) => a.date.localeCompare(b.date)) }));
    }
  },

  remove: async (id) => {
    await db.weightLogs.delete(id);
    set((s) => ({ logs: s.logs.filter((l) => l.id !== id) }));
  },
}));
