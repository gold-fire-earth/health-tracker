import { useEffect, useMemo, useState } from 'react';
import { loadStats, summarizeWeek, type DayStat } from '../utils/stats';
import { useGoalStore } from '../stores/goalStore';
import { calcMacroTargets } from '../utils/tdee';
import { todayKey, addDays } from '../utils/date';
import { WeightSpark } from '../components/WeightSpark';

const WEEK_DAYS = ['日', '一', '二', '三', '四', '五', '六'];

function shortDate(dateKey: string) {
  const [, m, d] = dateKey.split('-').map(Number);
  return `${m}.${String(d).padStart(2, '0')}`;
}

function weekday(dateKey: string) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return WEEK_DAYS[new Date(y, m - 1, d).getDay()];
}

export default function Trends({ onGoTo }: { onGoTo: (tab: 'log') => void }) {
  const today = todayKey();
  const profile = useGoalStore((s) => s.profile);
  const todayTarget = useGoalStore((s) => s.todayTarget);
  const [days, setDays] = useState<DayStat[]>([]);

  const target = useMemo(() => {
    if (todayTarget) return todayTarget;
    if (profile) return { date: today, ...calcMacroTargets(profile) };
    return null;
  }, [todayTarget, profile, today]);

  useEffect(() => {
    loadStats(today, 7).then(setDays);
  }, [today]);

  const summary = useMemo(
    () =>
      summarizeWeek(
        days,
        target ? { calorieTarget: target.calorieTarget, proteinTarget: target.proteinTarget } : null,
      ),
    [days, target],
  );

  const weights = days.filter((d) => typeof d.weight === 'number').map((d) => ({ date: d.date, weight: d.weight! }));
  const start = addDays(today, -6);
  const recorded = days.filter((d) => d.entries > 0).length;

  return (
    <div className="page-enter">
      <div className="pagehead">
        <h1>
          周报
          <small>滚动七天</small>
        </h1>
        <div className="meta">
          {shortDate(start)} — {shortDate(today)}
          <br />
          已记 <b>{recorded}</b> / 7 天
        </div>
      </div>

      <div className="spread" style={{ marginTop: 20 }}>
        <div>
          <div className="spread-h">
            <h3>近七天</h3>
            <span>{shortDate(start)} — {shortDate(today)}</span>
          </div>
          <table className="wk">
            <thead>
              <tr>
                <th>日期</th>
                <th>摄入</th>
                <th>运动</th>
                <th>体重</th>
              </tr>
            </thead>
            <tbody>
              {days.map((d) => {
                const isToday = d.date === today;
                const over = target ? d.entries > 0 && d.intake > target.calorieTarget : false;
                return (
                  <tr
                    key={d.date}
                    className={[d.entries === 0 ? 'empty-row' : '', over ? 'over' : '', isToday ? 'today' : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <td>
                      {weekday(d.date)} {shortDate(d.date)}
                    </td>
                    <td>{d.entries > 0 ? Math.round(d.intake) : '—'}</td>
                    <td>{d.minutes > 0 ? `${d.minutes}′` : '—'}</td>
                    <td>{typeof d.weight === 'number' ? d.weight : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="spread-foot">
            <span>目标 {target?.calorieTarget ?? '—'} kcal / 天</span>
            <span>运动合计 {summary.minutes} 分钟</span>
          </div>
        </div>

        <div>
          <div className="spread-h">
            <h3>本周读到这里</h3>
            <span>
              {recorded} 天 · {summary.daysInTarget} 天在目标内
            </span>
          </div>

          <p className="read">
            {summary.read.map((line, i) => {
              const parts = line.split(/(平均摄入 \d+ kcal)/g);
              return (
                <span key={i}>
                  {parts.map((part, j) => (j % 2 === 1 ? <em key={j}>{part}</em> : part))}
                  {i < summary.read.length - 1 && ' '}
                </span>
              );
            })}
          </p>

          <div className="stat-row" style={{ marginTop: 14, borderLeft: 0, borderRight: 0 }}>
            <div>
              <p>平均摄入</p>
              <b>{summary.avgIntake || '—'}</b>
            </div>
            <div>
              <p>蛋白达标</p>
              <b>
                {summary.proteinMetDays}
                <small> / {recorded || 7} 天</small>
              </b>
            </div>
            <div>
              <p>体重变化</p>
              <b>
                {summary.weightDelta === null
                  ? '—'
                  : `${summary.weightDelta > 0 ? '+' : ''}${summary.weightDelta}`
                }
                <small> kg</small>
              </b>
            </div>
          </div>

          {weights.length >= 2 && (
            <div style={{ marginTop: 16 }}>
              <div className="panel-h" style={{ borderBottom: 0, paddingBottom: 0, marginBottom: 0 }}>
                <span>体重</span>
                <b>{weights[0].weight} → {weights[weights.length - 1].weight} kg</b>
              </div>
              <WeightSpark points={weights} />
            </div>
          )}

          <div className="row" style={{ marginTop: 16, alignItems: 'center' }}>
            <span className={'seal' + (summary.overDays === 0 ? ' ok' : '')}>
              {summary.overDays === 0 ? '本周无超标' : `超标 ${summary.overDays} 天`}
            </span>
            <span className="spacer" />
            <button className="btn-quiet" onClick={() => onGoTo('log')}>
              去看今天的账页
            </button>
          </div>

          <div className="spread-foot">
            <span>数据随门户账号保存 · 可导出 JSON</span>
            <span>P. {Math.ceil((Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000) + 1) / 7)}</span>
          </div>
        </div>
      </div>

      <p className="note" style={{ marginTop: 16 }}>
        周报只统计有记录的日子；空白日显示「—」，不按 0 计入平均。运动分钟数按每条记录的时长累加。
      </p>
    </div>
  );
}
