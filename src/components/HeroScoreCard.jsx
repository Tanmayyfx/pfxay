import { FileText, MessageSquare, ShieldAlert, WalletCards } from 'lucide-react';
import MetricBar from './MetricBar.jsx';
import ScoreRing from './ScoreRing.jsx';

export default function HeroScoreCard({ firm }) {
  const item = firm || {
    score: 82,
    ruleScore: 85,
    payoutScore: 80,
    complaintScore: 65,
    risk: 'Low',
  };

  return (
    <div className="soft-panel relative overflow-hidden p-6 md:p-8">
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-pinkx/10 blur-3xl" />
      <div className="relative grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-muted">Xray Score</p>
          <ScoreRing score={item.score} size={180} />
        </div>
        <div className="grid gap-5 border-slate-100 md:border-l md:pl-8">
          <MetricBar icon={FileText} label="Rules" value={item.ruleScore} />
          <MetricBar icon={WalletCards} label="Payouts" value={item.payoutScore} />
          <MetricBar icon={MessageSquare} label="Complaints" value={item.complaintScore} />
          <div className="flex items-center justify-between rounded-2xl border border-pink-100 bg-pinksoft px-4 py-3">
            <div className="flex items-center gap-3">
              <ShieldAlert size={20} className="text-pinkx" />
              <span className="text-sm font-bold text-ink">Risk</span>
            </div>
            <span className="text-sm font-black text-pinkx">{item.risk}</span>
          </div>
        </div>
      </div>
      <div className="relative mt-6 rounded-2xl border border-pink-100 bg-white/80 p-4">
        <p className="text-sm font-black text-ink">Overall risk is {item.risk}</p>
        <p className="mt-1 text-sm text-muted">This firm appears safe to try in demo data. Always verify live rules first.</p>
      </div>
    </div>
  );
}
