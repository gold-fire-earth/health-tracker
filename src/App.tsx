import { useEffect, useState } from 'react';
import type { TabKey } from './types';
import { useRecipeStore } from './stores/recipeStore';
import { useGoalStore } from './stores/goalStore';
import Dashboard from './pages/Dashboard';
import FoodLogPage from './pages/FoodLog';
import Trends from './pages/Trends';
import Recipes from './pages/Recipes';
import Settings from './pages/Settings';
import {
  cachedIdentity,
  fetchPortalIdentity,
  loginUrl,
  type PortalIdentity,
} from './utils/portalAuth';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'today', label: '今日' },
  { key: 'log', label: '记录' },
  { key: 'trends', label: '趋势' },
  { key: 'library', label: '食物库' },
  { key: 'me', label: '我' },
];

export default function App() {
  const [tab, setTab] = useState<TabKey>('today');
  const [logDate, setLogDate] = useState<string | undefined>(undefined);
  const [portalUser, setPortalUser] = useState<PortalIdentity | null>(() => cachedIdentity());
  const loadRecipes = useRecipeStore((s) => s.load);
  const loadGoals = useGoalStore((s) => s.load);
  const recipesLoading = useRecipeStore((s) => s.loading);
  const goalsLoading = useGoalStore((s) => s.loading);
  const profile = useGoalStore((s) => s.profile);

  const goTo = (nextTab: TabKey, date?: string) => {
    if (nextTab === 'log') {
      setLogDate(date);
    }
    setTab(nextTab);
  };

  useEffect(() => {
    loadRecipes();
    loadGoals();
  }, []);

  useEffect(() => {
    let alive = true;
    fetchPortalIdentity().then(({ identity, reachable }) => {
      if (!alive) return;
      setPortalUser(identity);
      // 已确认未登录才跳转；身份服务不可达（离线）时保留缓存身份
      if (reachable && !identity) window.location.replace(loginUrl());
    });
    return () => {
      alive = false;
    };
  }, []);

  if (recipesLoading || goalsLoading) {
    return (
      <div className="app" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p className="serif" style={{ fontSize: 22, letterSpacing: '.1em' }}>
          日课
        </p>
        <p className="mono note">正在翻开…</p>
      </div>
    );
  }

  const portalName =
    portalUser?.preferred_username || profile?.displayName || '门户账号';
  const initial = (portalName || '我').trim().slice(0, 1) || '我';
  const accountNote = portalUser ? '已登录' : '未登录';

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <a
            className="wordmark"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              goTo('today');
            }}
          >
            Health Tracker
            <small>日课</small>
          </a>
          <nav className="nav" aria-label="主导航">
            {TABS.map((t) => (
              <button
                key={t.key}
                className={tab === t.key ? 'on' : ''}
                onClick={() => goTo(t.key)}
                aria-current={tab === t.key ? 'page' : undefined}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div
            className="acctchip"
            title={portalUser ? `Wayne ID · 住户 #${String(portalUser.resident_no ?? '').padStart(3, '0')}` : '由门户统一身份登录'}
          >
            <i>{initial}</i>
            <span>
              <b>{portalName}</b> · {accountNote}
            </span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="sheetpage">
          {tab === 'today' && <Dashboard onGoTo={goTo} />}
          {tab === 'log' && <FoodLogPage initialDate={logDate} />}
          {tab === 'trends' && <Trends onGoTo={goTo} />}
          {tab === 'library' && <Recipes />}
          {tab === 'me' && <Settings onGoTo={goTo} />}
        </div>
      </main>

      <nav className="tabbar" aria-label="移动端导航">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? 'on' : ''}
            onClick={() => goTo(t.key)}
            aria-current={tab === t.key ? 'page' : undefined}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
