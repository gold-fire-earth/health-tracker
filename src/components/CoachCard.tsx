import type { Suggestion } from '../utils/suggest';

interface Props {
  suggestion: Suggestion | null;
  onAdd: () => void;
  onShuffle: () => void;
  onOpenLog: () => void;
  label?: string;
  targetText?: string;
  actionLabel?: string;
}

/** 日课里的「建议卡」：一句话 + 几样真实食物 + 一个主体动作。 */
export function CoachCard({ suggestion, onAdd, onShuffle, onOpenLog, label = '今晚的建议', targetText, actionLabel = '加入晚餐' }: Props) {
  if (!suggestion) {
    return (
      <div className="coach">
        <div className="eyebrow">
          <span>{label}</span>
          <span>{targetText}</span>
        </div>
        <h3>先把身体数据填上，建议才有依据。</h3>
        <div className="cta">
          <button className="main-btn" onClick={onOpenLog}>
            去设置目标
          </button>
        </div>
      </div>
    );
  }

  const canAdd = suggestion.items.length > 0;
  return (
    <div className="coach">
      <div className="eyebrow">
        <span>{label}</span>
        <span>{targetText ?? suggestion.note}</span>
      </div>
      <h3>{suggestion.headline}</h3>
      {canAdd && (
        <div className="sug">
          {suggestion.items.map((item) => (
            <div className="sug-row" key={item.recipe.id}>
              <span>
                {item.recipe.name}
                {item.servings !== 1 ? ` ${item.servings} 份` : ''}
              </span>
              <i className="leader" />
              <small>P {Math.round(item.recipe.protein * item.servings)}</small>
              <b>{Math.round(item.recipe.calories * item.servings)} kcal</b>
            </div>
          ))}
        </div>
      )}
      <div className="cta">
        <button className="main-btn" onClick={onAdd} disabled={!canAdd}>
          {canAdd ? `${actionLabel} · ${suggestion.calories} kcal` : '今天不再加餐'}
        </button>
        <button className="ghost-btn" onClick={onShuffle} disabled={!canAdd}>
          换一组
        </button>
      </div>
    </div>
  );
}