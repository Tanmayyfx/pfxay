import { ArrowRight, Copy, ShieldCheck, Star } from 'lucide-react';
import FirmLogo from './FirmLogo.jsx';
import RiskBadge from './RiskBadge.jsx';
import ScoreRing from './ScoreRing.jsx';

export default function DealCard({ deal }) {
  const copyCode = async () => {
    try { await navigator.clipboard.writeText(deal.coupon); } catch { /* no-op */ }
  };

  const logoFirm = { name: deal.firmName, logoUrl: deal.logoUrl, logoMark: deal.logoMark };

  return (
    <article className="card grid gap-5 p-5 transition hover:-translate-y-1 hover:border-pink-200 hover:shadow-soft lg:grid-cols-[1.2fr_.7fr_.7fr_.7fr_auto] lg:items-center">
      <div className="flex items-center gap-4">
        <FirmLogo firm={logoFirm} />
        <div>
          <h3 className="text-lg font-black text-ink">{deal.firmName}</h3>
          <div className="mt-1 flex items-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            <span className="ml-2 text-xs font-semibold text-muted">Verified deal</span>
          </div>
          {deal.sponsored && <p className="mt-1 text-xs font-semibold text-muted">Sponsored / affiliate label</p>}
        </div>
      </div>
      <div>
        <p className="text-3xl font-black text-pinkx">{deal.discount}</p>
        <p className="text-xs font-bold uppercase tracking-wide text-muted">Off</p>
      </div>
      <div>
        <p className="text-xs font-bold text-muted">Coupon Code</p>
        <button onClick={copyCode} className="mt-2 inline-flex items-center gap-2 rounded-xl bg-pinksoft px-3 py-2 text-sm font-black text-pinkx">
          {deal.coupon} <Copy size={14} />
        </button>
      </div>
      <div className="flex items-center gap-3">
        <ScoreRing score={deal.score} size={76} label={false} />
        <RiskBadge status={deal.status} />
      </div>
      <a href={deal.url || '#'} className="btn-primary whitespace-nowrap">
        Claim Deal <ArrowRight size={16} />
      </a>
      <div className="lg:col-span-5">
        <p className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-muted">
          <ShieldCheck size={17} className="text-pinkx" /> {deal.note || 'Deals are shown only when they pass basic safety checks.'}
        </p>
      </div>
    </article>
  );
}
