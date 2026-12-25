import { useEffect, useRef, useState } from 'react';
import { useGoalStore } from '../stores/goalStore';
import { useRecipeStore } from '../stores/recipeStore';
import { useWeightLogStore } from '../stores/weightLogStore';
import { useFoodLogStore } from '../stores/foodLogStore';
import { useActivityLogStore } from '../stores/activityLogStore';
import { useSyncStore } from '../stores/syncStore';
import {
  calcBMR,
  calcTDEE,
  calcMacroTargets,
  ACTIVITY_LEVEL_LABELS,
  GOAL_LABELS,
} from '../utils/tdee';
import { exportBackup, importBackup } from '../utils/backup';
import { exportCsvFile } from '../utils/csv';
import { todayKey } from '../utils/date';
import { cachedIdentity } from '../utils/portalAuth';
import type { TabKey } from '../types';
import type { UserProfile } from '../db/database';
import type { SyncStatusState } from '../utils/sync';
import { FOOD_DATA } from '../data/foodSources';

const EMPTY: Omit<UserProfile, 'id'> = {
  displayName: '',
  height: 170,
  weight: 70,
  age: 25,
  gender: 'male',
  activityLevel: 2,
  goal: 'lose',
};

const SYNC_STATUS_LABEL: Record<SyncStatusState, { text: string; tone: '' | 'ok' | 'warn' | 'err' }> = {
  'local-only': { text: '仅本机离线', tone: '' },
  idle: { text: '云同步就绪', tone: 'ok' },
  syncing: { text: '同步中…', tone: 'warn' },
  synced: { text: '已与云端同步', tone: 'ok' },
  offline: { text: '云端暂不可达', tone: 'warn' },
  conflict: { text: '存在版本冲突', tone: 'err' },
  error: { text: '同步异常', tone: 'err' },
};

export default function Settings({ onGoTo }: { onGoTo?: (tab: TabKey) => void }) {
  const profile = useGoalStore((s) => s.profile);
  const saveProfile = useGoalStore((s) => s.saveProfile);
  const loadGoals = useGoalStore((s) => s.load);
  const upsertWeight = useWeightLogStore((s) => s.upsert);
  const loadWeights = useWeightLogStore((s) => s.load);
  const loadRecipes = useRecipeStore((s) => s.load);
  const loadFoodByDate = useFoodLogStore((s) => s.loadByDate);
  const loadActivityByDate = useActivityLogStore((s) => s.loadByDate);

  const syncState = useSyncStore((s) => s.state);
  const syncEndpoint = useSyncStore((s) => s.endpoint);
  const lastSyncedAt = useSyncStore((s) => s.lastSyncedAt);
  const syncRevision = useSyncStore((s) => s.revision);
  const syncMessage = useSyncStore((s) => s.message);
  const setSyncEndpoint = useSyncStore((s) => s.setEndpoint);
  const checkConnection = useSyncStore((s) => s.checkConnection);
  const pushSnapshot = useSyncStore((s) => s.pushSnapshot);
  const pullSnapshot = useSyncStore((s) => s.pullSnapshot);

  const [form, setForm] = useState<Omit<UserProfile, 'id'>>(profile ? { ...profile } : { ...EMPTY });
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [showSyncConfig, setShowSyncConfig] = useState(false);
  const [endpointDraft, setEndpointDraft] = useState(syncEndpoint);
  const fileRef = useRef<HTMLInputElement>(null);

  const portalUser = cachedIdentity();

  useEffect(() => {
    if (profile) setForm({ ...profile });
  }, [profile]);

  const computed = profile ? calcMacroTargets(profile) : null;
  const bmr = profile ? Math.round(calcBMR(profile)) : null;
  const tdee = profile ? calcTDEE(profile) : null;

  const reloadAllStores = async () => {
    const today = todayKey();
    await Promise.all([
      loadRecipes(),
      loadGoals(),
      loadWeights(),
      loadFoodByDate(today),
      loadActivityByDate(today),
    ]);
  };

  const handleSave = async () => {
    await saveProfile(form);
    await upsertWeight(todayKey(), form.weight);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const handleExport = async () => {
    try {
      const backup = await exportBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `health-tracker-backup-${todayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMsg({ ok: true, text: '已导出备份文件。' });
    } catch {
      setMsg({ ok: false, text: '导出失败，请重试。' });
    }
  };

  const handleExportCsv = async () => {
    try {
      await exportCsvFile();
      setMsg({ ok: true, text: '已导出 CSV 日志文件。' });
    } catch {
      setMsg({ ok: false, text: 'CSV 导出失败，请重试。' });
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!window.confirm('导入会覆盖这台设备上的全部数据，继续吗？')) return;
    try {
      const backup = await importBackup(JSON.parse(await file.text()));
      await reloadAllStores();
      setMsg({
        ok: true,
        text: `已恢复：${backup.tables.recipes.length} 个食谱、${backup.tables.foodLogs.length} 条饮食、${backup.tables.activityLogs.length} 条运动。`,
      });
    } catch (err) {
      setMsg({ ok: false, text: `导入失败：${err instanceof Error ? err.message : '请检查文件格式'}` });
    }
  };

  const handlePullCloud = async () => {
    if (!window.confirm('从云端拉取将覆盖本机当前数据，继续吗？')) return;
    await pullSnapshot(reloadAllStores);
  };

  const syncMeta = SYNC_STATUS_LABEL[syncState];

  return (
    <div className="page-enter">
      <div className="pagehead">
        <h1>
          我
          <small>身体数据与账号</small>
        </h1>
        <div className="meta">
          {portalUser ? `门户账号 · ${portalUser.preferred_username}` : '门户账号 · 离线模式'}
          <br />
          {syncMeta.text}
        </div>
      </div>

      <div className="daygrid">
        <div className="page-col">
          <section className="section" style={{ marginTop: 0 }}>
            <div className="section-h">
              <h2>身体数据</h2>
              <span className="stamp">用于计算预算</span>
            </div>

            <div style={{ marginTop: 12 }}>
              <label className="field-label">昵称（可选）</label>
              <input
                className="field"
                value={form.displayName ?? ''}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="页头显示的名字"
              />
            </div>

            <div className="row" style={{ gap: 18, marginTop: 14, alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <label className="field-label">性别</label>
                <div className="seg">
                  {([
                    ['male', '男'],
                    ['female', '女'],
                  ] as const).map(([v, label]) => (
                    <button
                      key={v}
                      className={form.gender === v ? 'on' : ''}
                      onClick={() => setForm({ ...form, gender: v })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ width: 90 }}>
                <label className="field-label">年龄</label>
                <input
                  className="field field-num"
                  type="number"
                  inputMode="numeric"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="row" style={{ gap: 18, marginTop: 14 }}>
              <div style={{ flex: 1 }}>
                <label className="field-label">身高（cm）</label>
                <input
                  className="field field-num"
                  type="number"
                  inputMode="decimal"
                  value={form.height}
                  onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className="field-label">体重（kg）</label>
                <input
                  className="field field-num"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                />
              </div>
            </div>

            <p className="field-label" style={{ marginTop: 18 }}>活动水平</p>
            <div>
              {([1, 2, 3, 4, 5] as const).map((level) => (
                <button
                  key={level}
                  className="entry"
                  onClick={() => setForm({ ...form, activityLevel: level })}
                >
                  <span className="t">0{level}</span>
                  <span className="name">{ACTIVITY_LEVEL_LABELS[level]}</span>
                  <i className="leader" />
                  <span className="kcal">{form.activityLevel === level ? '●' : '○'}</span>
                </button>
              ))}
            </div>

            <p className="field-label" style={{ marginTop: 18 }}>目标</p>
            <div className="seg">
              {(['lose', 'maintain', 'gain'] as const).map((goal) => (
                <button
                  key={goal}
                  className={form.goal === goal ? 'on' : ''}
                  onClick={() => setForm({ ...form, goal })}
                >
                  {GOAL_LABELS[goal]}
                </button>
              ))}
            </div>

            <div className="row" style={{ gap: 10, marginTop: 18, alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn" onClick={handleSave}>
                {saved ? '已保存' : '保存并重算今日目标'}
              </button>
              {saved && onGoTo && (
                <button type="button" className="btn btn-outline" onClick={() => onGoTo('today')}>
                  回到今日记一餐 →
                </button>
              )}
            </div>
          </section>

          <section className="section">
            <div className="section-h">
              <h2>数据</h2>
              <span className="stamp">本机 + 云同步预留</span>
            </div>
            <p className="note" style={{ marginTop: 10 }}>
              数据默认保存在本机 IndexedDB；JSON 支持全量恢复，CSV 适合用表格软件分析。
            </p>
            <div className="row" style={{ gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
              <button className="btn btn-outline" onClick={handleExport}>
                导出 JSON
              </button>
              <button className="btn btn-outline" onClick={handleExportCsv}>
                导出 CSV
              </button>
              <button className="btn btn-outline" onClick={() => fileRef.current?.click()}>
                导入 JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImport}
                hidden
              />
            </div>
            {msg && (
              <p className="note" style={{ color: msg.ok ? 'var(--ink)' : 'var(--seal)', marginTop: 10 }}>
                {msg.text}
              </p>
            )}

            <div className="sync-card">
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`sync-badge ${syncMeta.tone}`}>
                  <i />
                  {syncMeta.text}
                  {syncRevision > 0 ? ` · rev ${syncRevision}` : ''}
                </span>
                <button
                  type="button"
                  className="linkish"
                  style={{ fontSize: 11.5 }}
                  onClick={() => setShowSyncConfig((v) => !v)}
                >
                  {showSyncConfig ? '收起端点' : '配置同步端点'}
                </button>
              </div>
              <p className="note" style={{ margin: '6px 0 0' }}>
                {syncMessage || '未配置同步服务，仅保存在本机。'}
                {lastSyncedAt ? `（上次同步：${new Date(lastSyncedAt).toLocaleString('zh-CN')}）` : ''}
              </p>

              {showSyncConfig && (
                <div className="row" style={{ gap: 8, marginTop: 10, alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <label className="field-label">同步 API 地址（留空即仅本机）</label>
                    <input
                      className="field"
                      style={{ fontSize: 13 }}
                      value={endpointDraft}
                      onChange={(e) => setEndpointDraft(e.target.value)}
                      placeholder="/api/sync"
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setSyncEndpoint(endpointDraft)}
                  >
                    保存地址
                  </button>
                </div>
              )}

              {syncEndpoint && (
                <div className="row" style={{ gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={syncState === 'syncing'}
                    onClick={checkConnection}
                  >
                    检查连接
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={syncState === 'syncing'}
                    onClick={pushSnapshot}
                  >
                    推送到云端
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={syncState === 'syncing'}
                    onClick={handlePullCloud}
                  >
                    从云端拉取
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="aside">
          <div className="panel">
            <div className="panel-h">
              <span>账号</span>
              <b>门户 SSO</b>
            </div>
            <p className="note" style={{ margin: 0 }}>
              登录在 WayneApps 门户完成，这里不设注册和密码。未登录时由门户跳回登录页；登录后直接进入这本日课。
            </p>
            <p className="note" style={{ margin: '8px 0 0' }}>
              当前身份：<b>{portalUser?.preferred_username || profile?.displayName || '本机用户'}</b>
            </p>
          </div>

          {computed && (
            <div className="panel">
              <div className="panel-h">
                <span>每日能量</span>
                <b>{computed.calorieTarget} kcal</b>
              </div>
              <div className="stat-row" style={{ border: 0 }}>
                <div>
                  <p>基础代谢</p>
                  <b>{bmr}</b>
                </div>
                <div>
                  <p>TDEE</p>
                  <b>{tdee}</b>
                </div>
                <div>
                  <p>目标</p>
                  <b>{computed.calorieTarget}</b>
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                {[
                  ['蛋白', computed.proteinTarget],
                  ['碳水', computed.carbsTarget],
                  ['脂肪', computed.fatTarget],
                ].map(([label, value]) => (
                  <div className="macro" key={label as string}>
                    <span className="n">{label}</span>
                    <i className="leader" />
                    <b>{value as number} g</b>
                  </div>
                ))}
              </div>
              <p className="note" style={{ margin: '8px 0 0' }}>
                Mifflin-St Jeor · {GOAL_LABELS[form.goal]}按 {form.goal === 'lose' ? '−500' : form.goal === 'gain' ? '+300' : '±0'} kcal 调整；蛋白按体重 1.6–2.0 g/kg 计算，脂肪 30%，其余为碳水。
              </p>
            </div>
          )}

          <div className="panel">
            <div className="panel-h">
              <span>数据来源</span>
              <b>双来源</b>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {FOOD_DATA.sources.map((source) => (
                <p className="note" style={{ margin: 0 }} key={source.id}>
                  <b style={{ color: 'var(--ink)' }}>{source.name}</b>
                  <br />
                  {source.dataset} · {source.released} · {source.license}
                  <br />
                  {source.usedFor}
                </p>
              ))}
            </div>
            <p className="note" style={{ margin: '10px 0 0' }}>
              数据版本 {FOOD_DATA.version}，更新于 {FOOD_DATA.updatedAt}；自建条目不会被覆盖。
            </p>
            <a className="linkish" style={{ display: 'inline-block', marginTop: 8 }} href={FOOD_DATA.sources[0].url} target="_blank" rel="noreferrer">
              fdc.nal.usda.gov
            </a>
          </div>

          <div className="panel">
            <div className="panel-h">
              <span>关于</span>
              <b>v2.0</b>
            </div>
            <p className="note" style={{ margin: 0 }}>
              纯前端 PWA：可离线运行，安装到主屏后按独立应用打开；从门户进入时沿用门户登录态，支持后续接入云同步与 AI 估算接口。
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
