import { useMemo, useState } from 'react';
import { Sheet } from './Sheet';
import presetActivities from '../data/presetActivities';
import { useActivityLogStore } from '../stores/activityLogStore';
import { useGoalStore } from '../stores/goalStore';
import { calcActivityCalories } from '../utils/tdee';

interface Props {
  date: string;
  onClose: () => void;
}

export function ActivitySheet({ date, onClose }: Props) {
  const addLog = useActivityLogStore((s) => s.add);
  const profile = useGoalStore((s) => s.profile);
  const [type, setType] = useState('');
  const [duration, setDuration] = useState(30);
  const [manual, setManual] = useState(false);
  const [calories, setCalories] = useState('');
  const [note, setNote] = useState('');

  const preset = presetActivities.find((a) => a.type === type);
  const computed = useMemo(() => {
    if (manual) return Number(calories) || 0;
    if (preset && profile) return calcActivityCalories(preset.met, profile.weight, duration);
    return 0;
  }, [manual, calories, preset, profile, duration]);

  const canSave = manual ? computed > 0 : Boolean(preset && computed > 0);

  const save = () => {
    if (!canSave) return;
    addLog({
      date,
      activityType: preset?.label || (note.trim() ? note.trim() : '手动运动'),
      duration: manual ? 0 : duration,
      caloriesBurned: computed,
      note: preset ? note : '',
    });
    onClose();
  };

  return (
    <Sheet
      title="记运动"
      onClose={onClose}
      footer={
        <>
          <span className="total">
            预计消耗
            <b>{computed} kcal</b>
          </span>
          <button className="btn" onClick={save} disabled={!canSave}>
            保存
          </button>
        </>
      }
    >
      <p className="field-label">运动类型</p>
      <div className="chips" style={{ marginTop: 6 }}>
        {presetActivities.map((a) => (
          <button
            key={a.type}
            className={`chip${type === a.type ? ' on' : ''}`}
            onClick={() => setType(a.type)}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <p className="field-label" style={{ margin: 0 }}>
            {manual ? '消耗热量' : '时长（分钟）'}
          </p>
          <button className="linkish" onClick={() => setManual((v) => !v)}>
            {manual ? '按时长算' : '手动填热量'}
          </button>
        </div>
        {manual ? (
          <input
            className="field field-num"
            style={{ fontSize: 22, marginTop: 8 }}
            type="number"
            inputMode="numeric"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="kcal"
          />
        ) : (
          <div className="row" style={{ gap: 12, marginTop: 8 }}>
            <div className="stepper">
              <button onClick={() => setDuration(Math.max(5, duration - 5))} aria-label="减少 5 分钟">
                −
              </button>
              <span className="v">{duration} 分</span>
              <button onClick={() => setDuration(duration + 5)} aria-label="增加 5 分钟">
                ＋
              </button>
            </div>
            <div className="chips">
              {[15, 30, 45, 60].map((m) => (
                <button key={m} className={`chip${duration === m ? ' on' : ''}`} onClick={() => setDuration(m)}>
                  {m}′
                </button>
              ))}
            </div>
          </div>
        )}
        {preset && !manual && (
          <p className="note" style={{ marginTop: 8 }}>
            {preset.label} · {preset.met} MET · 按 {profile?.weight ?? '—'} kg 计算
          </p>
        )}
      </div>

      <div style={{ marginTop: 18 }}>
        <label className="field-label">备注（可选）</label>
        <input
          className="field"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="例如：户外跑、健身房"
        />
      </div>
    </Sheet>
  );
}
