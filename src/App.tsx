import { useEffect, useState } from 'react';
import type { TabKey } from './types';
import { useRecipeStore } from './stores/recipeStore';
import { useGoalStore } from './stores/goalStore';
import Dashboard from './pages/Dashboard';
import FoodLogPage from './pages/FoodLog';
import Trends from './pages/Trends';
import Recipes from './pages/Recipes';
import Settings from './pages/Settings';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'today', label: '今日' },
  { key: 'log', label: '记录' },
  { key: 'trends', label: '趋势' },
  { key: 'library', label: '食物库' },
  { key: 'me', label: '我' },
];

export default function App() {
  const [tab, setTab] = useState<TabKey>('today');
  const loadRecipes = useRecipeStore((s) => s.load);
  const loadGoals = useGoalStore((s) => s.load);
  const recipesLoading = useRecipeStore((s) => s.loading);
  const goalsLoading = useGoalStore((s) => s.loading);
  const profile = useGoalStore((s) => s.profile);

  useEffect(() => {
    loadRecipes();
    loadGoals();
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

  const initial = (profile?.displayName || '我').trim().slice(0, 1) || '我';

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <a
            className="wordmark"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setTab('today');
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
                onClick={() => setTab(t.key)}
                aria-current={tab === t.key ? 'page' : undefined}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div className="acctchip">
            <i>{initial}</i>
            <span>
              <b>{profile?.displayName || '门户账号'}</b> · 已登录
            </span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="sheetpage">
          {tab === 'today' && <Dashboard onGoTo={setTab} />}
          {tab === 'log' && <FoodLogPage />}
          {tab === 'trends' && <Trends onGoTo={setTab} />}
          {tab === 'library' && <Recipes />}
          {tab === 'me' && <Settings />}
        </div>
      </main>

      <nav className="tabbar" aria-label="移动端导航">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? 'on' : ''}
            onClick={() => setTab(t.key)}
            aria-current={tab === t.key ? 'page' : undefined}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
