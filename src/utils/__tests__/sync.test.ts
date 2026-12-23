import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  HttpSyncAdapter,
  LocalOnlySyncAdapter,
  SYNC_URL_STORAGE_KEY,
  SyncConflictError,
  computeSyncDiff,
  getOrCreateDeviceId,
  getSyncEndpoint,
  type BackupFile,
  type SyncSnapshot,
} from '../sync';
import type {
  ActivityLog,
  DailyTarget,
  FoodLog,
  Recipe,
  UserProfile,
  WeightLog,
} from '../../db/database';

function rows<T>(count: number): T[] {
  return Array.from({ length: count }, () => ({} as unknown as T));
}

function makeBackup(
  exportedAt: string,
  counts: Partial<Record<keyof BackupFile['tables'], number>> = {},
): BackupFile {
  return {
    app: 'health-tracker',
    version: 2,
    exportedAt,
    tables: {
      recipes: rows<Recipe>(counts.recipes ?? 0),
      foodLogs: rows<FoodLog>(counts.foodLogs ?? 0),
      activityLogs: rows<ActivityLog>(counts.activityLogs ?? 0),
      weightLogs: rows<WeightLog>(counts.weightLogs ?? 0),
      userProfile: rows<UserProfile>(counts.userProfile ?? 0),
      dailyTargets: rows<DailyTarget>(counts.dailyTargets ?? 0),
    },
  };
}

const snapshot: SyncSnapshot = {
  backup: makeBackup('2026-01-01T00:00:00.000Z', { recipes: 1 }),
  revision: 2,
  deviceId: 'dev_test',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

function mockResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as unknown as Response;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('LocalOnlySyncAdapter', () => {
  it('reports local-only kind, never pings, pulls nothing, and rejects push', async () => {
    const adapter = new LocalOnlySyncAdapter();

    expect(adapter.kind).toBe('local-only');
    await expect(adapter.ping()).resolves.toBe(false);
    await expect(adapter.pull()).resolves.toBeNull();
    await expect(adapter.push(snapshot)).rejects.toThrow('仅本机');
  });
});

describe('computeSyncDiff', () => {
  it('compares timestamps and counts across all six tables', () => {
    const local = makeBackup('2026-01-02T00:00:00.000Z', {
      recipes: 2,
      foodLogs: 3,
      activityLogs: 1,
      weightLogs: 1,
      userProfile: 1,
      dailyTargets: 2,
    });
    const remote = makeBackup('2026-01-01T00:00:00.000Z', {
      recipes: 1,
      foodLogs: 1,
      activityLogs: 0,
      weightLogs: 0,
      userProfile: 1,
      dailyTargets: 0,
    });

    const diff = computeSyncDiff(local, remote);

    expect(diff.newer).toBe('local');
    expect(diff.localTotal).toBe(10);
    expect(diff.remoteTotal).toBe(3);
    expect(diff.tableCounts).toEqual({
      recipes: { local: 2, remote: 1 },
      foodLogs: { local: 3, remote: 1 },
      activityLogs: { local: 1, remote: 0 },
      weightLogs: { local: 1, remote: 0 },
      userProfile: { local: 1, remote: 1 },
      dailyTargets: { local: 2, remote: 0 },
    });
  });

  it('identifies remote-newer and equal timestamps', () => {
    const local = makeBackup('2026-01-01T00:00:00.000Z', { recipes: 1 });
    const remoteNewer = makeBackup('2026-01-03T00:00:00.000Z', { recipes: 4 });
    const equalTime = makeBackup('2026-01-01T00:00:00.000Z', { recipes: 9 });

    expect(computeSyncDiff(local, remoteNewer).newer).toBe('remote');
    const equal = computeSyncDiff(local, equalTime);
    expect(equal.newer).toBe('equal');
    expect(equal.tableCounts.recipes).toEqual({ local: 1, remote: 9 });
  });
});

describe('HttpSyncAdapter', () => {
  const endpoint = 'https://sync.example/api';

  it('sends credentialed requests and handles valid pull/push/ping responses', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const adapter = new HttpSyncAdapter(endpoint);

    fetchMock.mockResolvedValueOnce(mockResponse(snapshot));
    await expect(adapter.pull()).resolves.toEqual(snapshot);
    expect(fetchMock).toHaveBeenLastCalledWith(endpoint, {
      method: 'GET',
      credentials: 'include',
    });

    const receipt = { revision: 3, syncedAt: '2026-01-04T00:00:00.000Z' };
    fetchMock.mockResolvedValueOnce(mockResponse(receipt));
    await expect(adapter.push({ ...snapshot, revision: 3 })).resolves.toEqual(receipt);
    expect(fetchMock).toHaveBeenLastCalledWith(endpoint, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...snapshot, revision: 3 }),
    });

    fetchMock.mockResolvedValueOnce(mockResponse({ ok: true }));
    await expect(adapter.ping()).resolves.toBe(true);

    fetchMock.mockRejectedValueOnce(new Error('network down'));
    await expect(adapter.ping()).resolves.toBe(false);
  });

  it('rejects invalid pull payloads and invalid push receipts clearly', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const adapter = new HttpSyncAdapter(endpoint);

    fetchMock.mockResolvedValueOnce(mockResponse({ foo: 'bar' }));
    await expect(adapter.pull()).rejects.toThrow('同步服务返回的数据无效');

    fetchMock.mockResolvedValueOnce(
      mockResponse({
        backup: { app: 'wrong-app' },
        revision: 1,
        deviceId: 'dev_x',
        updatedAt: '2026-01-01T00:00:00.000Z',
      }),
    );
    await expect(adapter.pull()).rejects.toThrow('同步服务返回的数据无效');

    fetchMock.mockResolvedValueOnce(mockResponse({ nope: true }));
    await expect(adapter.push(snapshot)).rejects.toThrow('同步服务返回的回执无效');
  });

  it('maps HTTP 409 on push to SyncConflictError', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const adapter = new HttpSyncAdapter(endpoint);

    fetchMock.mockResolvedValueOnce(mockResponse({ error: 'conflict' }, 409));
    const error = await adapter.push(snapshot).catch((err: unknown) => err);

    expect(error).toBeInstanceOf(SyncConflictError);
    expect(error).toMatchObject({ name: 'SyncConflictError', status: 409 });
    expect(fetchMock).toHaveBeenCalledWith(endpoint, expect.objectContaining({
      method: 'PUT',
      credentials: 'include',
    }));
  });

  it('returns null on 404 pull and throws SyncHttpError for other HTTP failures', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const adapter = new HttpSyncAdapter(endpoint);

    fetchMock.mockResolvedValueOnce(mockResponse({}, 404));
    await expect(adapter.pull()).resolves.toBeNull();

    fetchMock.mockResolvedValueOnce(mockResponse({}, 500));
    await expect(adapter.pull()).rejects.toMatchObject({ status: 500 });
  });

  it('reads the default endpoint from localStorage before env', () => {
    const storage = new Map<string, string>([[SYNC_URL_STORAGE_KEY, 'https://local.sync/api']]);
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    });

    expect(getSyncEndpoint()).toBe('https://local.sync/api');
    const adapter = new HttpSyncAdapter();
    expect(adapter.endpoint).toBe('https://local.sync/api');
  });
});

describe('getOrCreateDeviceId', () => {
  it('persists and reuses a device id through localStorage', () => {
    const storage = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    });

    const first = getOrCreateDeviceId();
    const second = getOrCreateDeviceId();

    expect(first).toBeTruthy();
    expect(second).toBe(first);
    expect(storage.get('healthTrackerDeviceId')).toBe(first);
  });

  it('falls back safely when localStorage throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage denied');
      },
      setItem: () => {
        throw new Error('storage denied');
      },
      removeItem: () => {
        throw new Error('storage denied');
      },
    });

    const id = getOrCreateDeviceId();
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });
});
