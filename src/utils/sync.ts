import { validateBackup, type BackupFile } from './backup';

export { exportBackup, importBackup, validateBackup } from './backup';
export type { BackupFile } from './backup';

export type SyncStatusState =
  | 'local-only'
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'offline'
  | 'conflict'
  | 'error';

export interface SyncSnapshot {
  backup: BackupFile;
  revision: number;
  deviceId: string;
  updatedAt: string;
}

export interface SyncReceipt {
  revision: number;
  syncedAt: string;
}

export type SyncTableKey = keyof BackupFile['tables'];

export interface SyncTableCount {
  local: number;
  remote: number;
}

export interface SyncDiff {
  localTotal: number;
  remoteTotal: number;
  newer: 'local' | 'remote' | 'equal';
  tableCounts: Record<SyncTableKey, SyncTableCount>;
}

export interface SyncAdapter {
  kind: 'local-only' | 'http';
  push: (snapshot: SyncSnapshot) => Promise<SyncReceipt>;
  pull: () => Promise<SyncSnapshot | null>;
  ping: () => Promise<boolean>;
}

export const SYNC_URL_STORAGE_KEY = 'healthTrackerSyncUrl';
const DEVICE_ID_STORAGE_KEY = 'healthTrackerDeviceId';
const SYNC_TABLE_KEYS: SyncTableKey[] = [
  'recipes',
  'foodLogs',
  'activityLogs',
  'weightLogs',
  'userProfile',
  'dailyTargets',
];

let memoryDeviceId = '';

function generateDeviceId(): string {
  const cryptoObj = globalThis.crypto as Crypto | undefined;
  if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
    return `dev_${cryptoObj.randomUUID()}`;
  }
  return `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/** 安全读取/生成设备 ID；localStorage 不可用时退回进程内缓存。 */
export function getOrCreateDeviceId(): string {
  try {
    if (typeof localStorage !== 'undefined') {
      const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
      if (existing && existing.trim()) {
        memoryDeviceId = existing.trim();
        return memoryDeviceId;
      }
      const created = memoryDeviceId || generateDeviceId();
      localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
      memoryDeviceId = created;
      return created;
    }
  } catch {
    // 继续使用内存中的设备 ID。
  }
  if (!memoryDeviceId) memoryDeviceId = generateDeviceId();
  return memoryDeviceId;
}

/** 默认同步端点：localStorage 优先，其次 Vite 环境变量，最后为空。 */
export function getSyncEndpoint(): string {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(SYNC_URL_STORAGE_KEY);
      if (stored !== null) return stored.trim();
    }
  } catch {
    // localStorage 不可用时回退到环境变量。
  }
  const env = (import.meta.env.VITE_SYNC_API_URL as string | undefined) ?? '';
  return env.trim();
}

export function computeSyncDiff(local: BackupFile, remote: BackupFile): SyncDiff {
  const tableCounts = {} as Record<SyncTableKey, SyncTableCount>;
  let localTotal = 0;
  let remoteTotal = 0;

  for (const key of SYNC_TABLE_KEYS) {
    const localCount = Array.isArray(local.tables?.[key]) ? local.tables[key].length : 0;
    const remoteCount = Array.isArray(remote.tables?.[key]) ? remote.tables[key].length : 0;
    tableCounts[key] = { local: localCount, remote: remoteCount };
    localTotal += localCount;
    remoteTotal += remoteCount;
  }

  const localTime = Date.parse(local.exportedAt);
  const remoteTime = Date.parse(remote.exportedAt);
  let newer: 'local' | 'remote' | 'equal';
  if (Number.isFinite(localTime) && Number.isFinite(remoteTime)) {
    newer = localTime > remoteTime ? 'local' : remoteTime > localTime ? 'remote' : 'equal';
  } else {
    const localText = String(local.exportedAt ?? '');
    const remoteText = String(remote.exportedAt ?? '');
    newer = localText > remoteText ? 'local' : remoteText > localText ? 'remote' : 'equal';
  }

  return { localTotal, remoteTotal, newer, tableCounts };
}

export class SyncHttpError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'SyncHttpError';
    this.status = status;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class SyncConflictError extends SyncHttpError {
  constructor(message = '同步冲突：云端已有更新的版本') {
    super(message, 409);
    this.name = 'SyncConflictError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class LocalOnlySyncAdapter implements SyncAdapter {
  readonly kind = 'local-only' as const;

  async ping(): Promise<boolean> {
    return false;
  }

  async pull(): Promise<SyncSnapshot | null> {
    return null;
  }

  async push(_snapshot: SyncSnapshot): Promise<SyncReceipt> {
    throw new Error('当前为仅本机模式，未配置同步服务');
  }
}

function parseSnapshotPayload(payload: unknown): SyncSnapshot {
  if (!payload || typeof payload !== 'object') {
    throw new Error('同步服务返回的数据无效');
  }
  const outer = payload as Record<string, unknown>;
  const candidate =
    outer.snapshot && typeof outer.snapshot === 'object' && !Array.isArray(outer.snapshot)
      ? (outer.snapshot as Record<string, unknown>)
      : outer;
  const revision = candidate.revision;
  const deviceId = candidate.deviceId;
  const updatedAt = candidate.updatedAt;
  if (
    typeof revision !== 'number' ||
    !Number.isFinite(revision) ||
    typeof deviceId !== 'string' ||
    !deviceId.trim() ||
    typeof updatedAt !== 'string' ||
    !updatedAt.trim() ||
    !candidate.backup ||
    typeof candidate.backup !== 'object'
  ) {
    throw new Error('同步服务返回的数据无效');
  }
  let backup: BackupFile;
  try {
    backup = validateBackup(candidate.backup);
  } catch {
    throw new Error('同步服务返回的数据无效');
  }
  return {
    backup,
    revision,
    deviceId: deviceId.trim(),
    updatedAt: updatedAt.trim(),
  };
}

function parseReceiptPayload(payload: unknown): SyncReceipt {
  if (!payload || typeof payload !== 'object') {
    throw new Error('同步服务返回的回执无效');
  }
  const outer = payload as Record<string, unknown>;
  const candidate =
    outer.receipt && typeof outer.receipt === 'object' && !Array.isArray(outer.receipt)
      ? (outer.receipt as Record<string, unknown>)
      : outer;
  const revision = candidate.revision;
  const syncedAt = candidate.syncedAt;
  if (
    typeof revision !== 'number' ||
    !Number.isFinite(revision) ||
    typeof syncedAt !== 'string' ||
    !syncedAt.trim()
  ) {
    throw new Error('同步服务返回的回执无效');
  }
  return { revision, syncedAt: syncedAt.trim() };
}

export class HttpSyncAdapter implements SyncAdapter {
  readonly kind = 'http' as const;
  readonly endpoint: string;

  constructor(endpoint: string = getSyncEndpoint()) {
    this.endpoint = (endpoint ?? '').trim();
  }

  private requireEndpoint(): string {
    if (!this.endpoint) throw new Error('未配置同步服务地址');
    return this.endpoint;
  }

  async ping(): Promise<boolean> {
    if (!this.endpoint) return false;
    try {
      const response = await fetch(this.endpoint, {
        method: 'GET',
        credentials: 'include',
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async pull(): Promise<SyncSnapshot | null> {
    const endpoint = this.requireEndpoint();
    const response = await fetch(endpoint, {
      method: 'GET',
      credentials: 'include',
    });
    if (response.status === 404) return null;
    if (!response.ok) {
      if (response.status === 409) throw new SyncConflictError();
      throw new SyncHttpError(`拉取失败（HTTP ${response.status}）`, response.status);
    }
    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      throw new Error('同步服务返回的数据无效');
    }
    return parseSnapshotPayload(payload);
  }

  async push(snapshot: SyncSnapshot): Promise<SyncReceipt> {
    const endpoint = this.requireEndpoint();
    const response = await fetch(endpoint, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snapshot),
    });
    if (response.status === 409) {
      throw new SyncConflictError('同步冲突：云端已有更新的版本，请先拉取。');
    }
    if (!response.ok) {
      throw new SyncHttpError(`推送失败（HTTP ${response.status}）`, response.status);
    }
    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      throw new Error('同步服务返回的回执无效');
    }
    return parseReceiptPayload(payload);
  }
}
