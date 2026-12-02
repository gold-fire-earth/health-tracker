interface Point {
  date: string;
  weight: number;
}

/** 体重折线：纯 SVG，不依赖图表库。 */
export function WeightSpark({ points, height = 96 }: { points: Point[]; height?: number }) {
  const w = 320;
  const h = height;
  if (points.length === 0) return null;
  const values = points.map((p) => p.weight);
  const min = Math.min(...values) - 0.3;
  const max = Math.max(...values) + 0.3;
  const span = max - min || 1;
  const x = (i: number) => (points.length === 1 ? w / 2 : 10 + (i * (w - 20)) / (points.length - 1));
  const y = (v: number) => 12 + ((max - v) / span) * (h - 30);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(p.weight).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)} ${h - 14} L${x(0).toFixed(1)} ${h - 14} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} fill="none" role="img" aria-label="体重趋势">
      <path d={area} fill="rgba(27,27,24,0.05)" />
      <path d={line} stroke="#1b1b18" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x(points.length - 1)} cy={y(points[points.length - 1].weight)} r="2.6" fill="#a6382c" />
      <text x="2" y="10" fontSize="9" fill="#8b8e80" fontFamily="SF Mono, monospace">
        {Math.max(...values).toFixed(1)}
      </text>
      <text x={w - 24} y={h - 2} fontSize="9" fill="#8b8e80" fontFamily="SF Mono, monospace">
        {points[points.length - 1].date.slice(5)}
      </text>
    </svg>
  );
}
