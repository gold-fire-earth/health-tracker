import { create } from 'zustand';
import { db, type UserProfile, type DailyTarget } from '../db/database';
import { calcMacroTargets } from '../utils/tdee';
import { todayKey } from '../utils/date';

/** 按当前身体数据重算并写入今天的每日目标，返回目标值。 */
async function upsertTodayTarget(profile: UserProfile): Promise<DailyTarget> {
  const today = todayKey();
  const macroTargets = calcMacroTargets(profile);
  const target: DailyTarget = { date: today, ...macroTargets };
  const existingTargets = await db.dailyTargets.where('date').equals(today).toArray();
  if (existingTargets.length > 0) {
    await db.dailyTargets.update(existingTargets[0].id!, target);
  } else {
    await db.dailyTargets.add(target);
  }
  return target;
}

interface GoalStore {
  profile: UserProfile | null;
  todayTarget: DailyTarget | null;
  loading: boolean;
  load: () => Promise<void>;
  saveProfile: (p: Omit<UserProfile, 'id'>) => Promise<void>;
  /** 只更新当前体重，并联动重算今天的每日目标。 */
  updateWeight: (weight: number) => Promise<void>;
  hasProfile: () => boolean;
}

export const useGoalStore = create<GoalStore>((set, get) => ({
  profile: null,
  todayTarget: null,
  loading: true,

  load: async () => {
    const profiles = await db.userProfile.toArray();
    const profile = profiles[0] || null;
    const today = todayKey();
    const targets = await db.dailyTargets.where('date').equals(today).toArray();
    let todayTarget = targets[0] || null;
    if (!todayTarget && profile) {
      todayTarget = await upsertTodayTarget(profile);
    }
    set({ profile, todayTarget, loading: false });
  },

  saveProfile: async (p) => {
    const profiles = await db.userProfile.toArray();
    let profile: UserProfile;
    if (profiles.length > 0) {
      await db.userProfile.update(profiles[0].id!, p);
      profile = { ...p, id: profiles[0].id } as UserProfile;
    } else {
      const id = await db.userProfile.add(p as UserProfile);
      profile = { ...p, id } as UserProfile;
    }

    const todayTarget = await upsertTodayTarget(profile);
    set({ profile, todayTarget });
  },

  updateWeight: async (weight) => {
    const profiles = await db.userProfile.toArray();
    if (profiles.length === 0) return;
    const current = profiles[0];
    const profile = { ...current, weight } as UserProfile;
    await db.userProfile.update(current.id!, { weight });
    const todayTarget = await upsertTodayTarget(profile);
    set({ profile, todayTarget });
  },

  hasProfile: () => get().profile !== null,
}));
