import { create } from 'zustand';
import { exportBackup, importBackup } from '../utils/backup';
import {
  HttpSyncAdapter,
  LocalOnlySyncAdapter,
  SYNC_URL_STORAGE_KEY,
  SyncConflictError,
  SyncHttpError,
  getOrCreateDeviceId,
  getSyncEndpoint,
  type SyncAdapter,
  type SyncSnapshot,
  type SyncStatusState,
} from '../utils/sync';

interface SyncStore {
  status: SyncStatusState;
  /** `status` 的别名，方便按 state 字段读取当前同步状态。 */
  state: SyncStatusState;
  endpoint: string;
  lastSyncedAt: string | null;
  revision: number;
  message: string;
  setEndpoint: (url: string) => void;
  checkConnection: () => Promise<void>;
  pushSnapshot: () => Promise<void>;
  pullSnapshot: (onRestored?: () => Promise<void>) => Promise<void>;
}

function createAdapter(endpoint: string): SyncAdapter {
  return endpoint.trim() ? new HttpSyncAdapter(endpoint) : new LocalOnlySyncAdapter();
}

function saveEndpoint(endpoint: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SYNC_URL_STORAGE_KEY, endpoint);
    }
  } catch {
    // 忽略存储失败，仅更新内存中的端点。
  }
}

function isOfflineError(err: unknown): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return true;
  if (err instanceof TypeError) return true;
  const message = err instanceof Error ? err.message.toLowerCase() : '';
  return (
    message.includes('fetch') ||
    message.includes('network') ||
    message.includes('abort') ||
    message.includes('timeout')
  );
}

const initialEndpoint = getSyncEndpoint();
const initialStatus: SyncStatusState = initialEndpoint ? 'idle' : 'local-only';

export const useSyncStore = create<SyncStore>((set, get) => ({
  status: initialStatus,
  state: initialStatus,
  endpoint: initialEndpoint,
  lastSyncedAt: null,
  revision: 0,
  message: initialEndpoint ? '' : '未配置同步服务，仅保存在本机。',

  setEndpoint: (url) => {
    const endpoint = url.trim();
    saveEndpoint(endpoint);
    if (!endpoint) {
      set({
        endpoint: '',
        status: 'local-only',
        state: 'local-only',
        message: '未配置同步服务，仅保存在本机。',
      });
    } else {
      set({
        endpoint,
        status: 'idle',
        state: 'idle',
        message: '已配置同步服务，可检查连接或开始同步。',
      });
    }
  },

  checkConnection: async () => {
    const { endpoint } = get();
    if (!endpoint.trim()) {
      set({
        status: 'local-only',
        state: 'local-only',
        message: '未配置同步服务，仅保存在本机。',
      });
      return;
    }
    set({ status: 'syncing', state: 'syncing', message: '正在检查同步服务连接…' });
    try {
      const adapter = createAdapter(endpoint);
      if (adapter.kind === 'local-only') {
        set({
          status: 'local-only',
          state: 'local-only',
          message: '未配置同步服务，仅保存在本机。',
        });
        return;
      }
      const ok = await adapter.ping();
      if (ok) {
        set({ status: 'idle', state: 'idle', message: '同步服务已连接。' });
      } else {
        set({
          status: 'offline',
          state: 'offline',
          message: '无法连接同步服务，当前仅保存在本机。',
        });
      }
    } catch {
      set({
        status: 'offline',
        state: 'offline',
        message: '无法连接同步服务，当前仅保存在本机。',
      });
    }
  },

  pushSnapshot: async () => {
    const { endpoint, revision } = get();
    if (!endpoint.trim()) {
      set({
        status: 'local-only',
        state: 'local-only',
        message: '未配置同步服务，仅保存在本机。',
      });
      return;
    }
    const adapter = createAdapter(endpoint);
    if (adapter.kind === 'local-only') {
      set({
        status: 'local-only',
        state: 'local-only',
        message: '未配置同步服务，仅保存在本机。',
      });
      return;
    }

    set({ status: 'syncing', state: 'syncing', message: '正在推送本机数据到云端…' });
    try {
      const backup = await exportBackup();
      const snapshot: SyncSnapshot = {
        backup,
        revision: revision + 1,
        deviceId: getOrCreateDeviceId(),
        updatedAt: new Date().toISOString(),
      };
      const receipt = await adapter.push(snapshot);
      set({
        status: 'synced',
        state: 'synced',
        revision: receipt.revision,
        lastSyncedAt: receipt.syncedAt || new Date().toISOString(),
        message: `已同步到云端（修订 ${receipt.revision}）。`,
      });
    } catch (err) {
      if (
        err instanceof SyncConflictError ||
        (err instanceof SyncHttpError && err.status === 409)
      ) {
        set({
          status: 'conflict',
          state: 'conflict',
          message: '云端有更新的数据，请先拉取合并后再推送。',
        });
      } else if (isOfflineError(err)) {
        set({
          status: 'offline',
          state: 'offline',
          message: '网络不可用，同步失败，本机数据未受影响。',
        });
      } else {
        set({
          status: 'error',
          state: 'error',
          message: `同步失败：${err instanceof Error ? err.message : '未知错误'}`,
        });
      }
    }
  },

  pullSnapshot: async (onRestored) => {
    const { endpoint } = get();
    if (!endpoint.trim()) {
      set({
        status: 'local-only',
        state: 'local-only',
        message: '未配置同步服务，仅保存在本机。',
      });
      return;
    }
    const adapter = createAdapter(endpoint);
    if (adapter.kind === 'local-only') {
      set({
        status: 'local-only',
        state: 'local-only',
        message: '未配置同步服务，仅保存在本机。',
      });
      return;
    }

    set({ status: 'syncing', state: 'syncing', message: '正在从云端拉取数据…' });
    try {
      const snapshot = await adapter.pull();
      if (!snapshot) {
        set({
          status: 'idle',
          state: 'idle',
          message: '云端还没有备份数据，可先推送本机快照。',
        });
        return;
      }
      await importBackup(snapshot.backup);
      if (onRestored) await onRestored();
      set({
        status: 'synced',
        state: 'synced',
        revision: snapshot.revision,
        lastSyncedAt: new Date().toISOString(),
        message: `已从云端恢复修订 ${snapshot.revision}。`,
      });
    } catch (err) {
      if (
        err instanceof SyncConflictError ||
        (err instanceof SyncHttpError && err.status === 409)
      ) {
        set({
          status: 'conflict',
          state: 'conflict',
          message: '云端版本冲突，请稍后重试或先检查云端数据。',
        });
      } else if (isOfflineError(err)) {
        set({
          status: 'offline',
          state: 'offline',
          message: '网络不可用，拉取失败，本机数据未受影响。',
        });
      } else {
        set({
          status: 'error',
          state: 'error',
          message: `拉取失败：${err instanceof Error ? err.message : '未知错误'}`,
        });
      }
    }
  },
}));
