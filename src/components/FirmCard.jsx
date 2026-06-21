import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import FirmLogo from './FirmLogo.jsx';
import RiskBadge from './RiskBadge.jsx';
import ScoreRing from './ScoreRing.jsx';

export default function FirmCard({ firm, compact = false }) {
  return (
    <article className="card group overflow-hidden transition hover:-translate-y-1 hover:border-pink-200 hover:shadow-soft">
      <div className="flex items-start justify-between gap-4 p-5">
        <div className="flex items-center gap-4">
          <FirmLogo firm={firm} />
          <div>
            <h3 className="text-lg font-black text-ink">{firm.name}</h3>
            <p className="mt-1 text-sm font-medium text-muted">{firm.market} · {firm.founded}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin size={13} /> {firm.hq}</p>
          </div>
        </div>
        <ScoreRing score={firm.score} size={96} label={false} />
      </div>
      {!compact && (
        <div className="grid gap-4 border-t border-slate-100 p-5 md:grid-cols-2">
          <div className="rounded-2xl bg-emerald-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Verdict</p>
            <p className="mt-1 text-lg font-black text-ink">{firm.verdict}</p>
            <p className="mt-1 text-sm text-muted">{firm.summary}</p>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-muted">Top red flags</p>
            <div className="mt-2 grid gap-2">
              {(firm.redFlags || []).slice(0, 3).map((flag) => (
                <div key={flag} className="flex items-center justify-between gap-3 rounded-xl bg-pinksoft px-3 py-2 text-xs font-semibold text-ink">
                  <span>{flag}</span>
                  <ArrowRight size={14} className="text-pinkx" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between border-t border-slate-100 p-5">
        <RiskBadge risk={firm.risk} status={firm.status} />
        <Link to={`/run-xray?firm=${firm.slug}`} className="inline-flex items-center gap-2 text-sm font-black text-pinkx">
          View Full Report <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
