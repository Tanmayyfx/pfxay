import { scoreTone } from '../utils/storage.js';

const toneMap = {
  good: { stroke: '#ff2e73', bg: '#ffe3ee', text: 'Very Good' },
  medium: { stroke: '#f59e0b', bg: '#fff1cf', text: 'Review' },
  high: { stroke: '#ef4444', bg: '#ffe1e1', text: 'Caution' },
};

export default function ScoreRing({ score = 0, size = 132, label = true }) {
  const safeScore = Math.max(0, Math.min(100, Number(score || 0)));
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;
  const tone = toneMap[scoreTone(safeScore)];

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={radius} stroke={tone.bg} strokeWidth="12" fill="none" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke={tone.stroke}
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <span className="text-4xl font-black text-ink">{safeScore}</span>
          <span className="mt-1 text-sm font-semibold text-muted">/100</span>
        </div>
      </div>
      {label && <p className="mt-2 text-sm font-black text-pinkx">{tone.text}</p>}
    </div>
  );
}
