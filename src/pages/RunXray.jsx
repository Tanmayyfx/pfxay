import { AlertTriangle, ArrowRight, CheckCircle2, FileText, Search, ShieldCheck, WalletCards } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import FirmCard from '../components/FirmCard.jsx';
import FirmLogo from '../components/FirmLogo.jsx';
import HeroScoreCard from '../components/HeroScoreCard.jsx';
import MetricBar from '../components/MetricBar.jsx';
import RiskBadge from '../components/RiskBadge.jsx';
import { getFirms } from '../utils/storage.js';

export default function RunXray() {
  const [params] = useSearchParams();
  const firms = getFirms();
  const initialSlug = params.get('firm') || firms[0]?.slug;
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);

  useEffect(() => {
    if (params.get('firm')) setSelectedSlug(params.get('firm'));
  }, [params]);

  const selected = firms.find((firm) => firm.slug === selectedSlug) || firms[0];
  const filtered = useMemo(() => {
    const search = query.toLowerCase().trim();
    if (!search) return firms;
    return firms.filter((firm) => [firm.name, firm.market, firm.status, firm.risk, ...(firm.platforms || [])].join(' ').toLowerCase().includes(search));
  }, [firms, query]);

  return (
    <div className="bg-white">
      <section className="border-b border-slate-100 bg-gradient-to-br from-white to-pinksoft">
        <div className="container-x py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-pinkx">Run Xray</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-ink md:text-6xl">Search any firm before you buy.</h1>
            <p className="mt-5 text-lg leading-8 text-muted">Pick a firm and get a clean front-end scan: score, verdict, rules, payout, complaint level, red flags, pros, cons, and action guidance.</p>
          </div>
          <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-card">
            <Search className="ml-2 text-muted" size={20} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="flex-1 border-none bg-transparent py-3 text-sm font-semibold outline-none placeholder:text-slate-400" placeholder="Search for a prop firm, market, platform, status..." />
          </div>
        </div>
      </section>

      <section className="container-x grid gap-8 py-12 lg:grid-cols-[360px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="card overflow-hidden">
            <div className="border-b border-slate-100 p-5">
              <p className="font-black text-ink">Available firms</p>
              <p className="mt-1 text-sm text-muted">Data is placeholder/demo and editable in admin.</p>
            </div>
            <div className="max-h-[620px] overflow-auto p-3">
              {filtered.map((firm) => (
                <button
                  key={firm.id}
                  onClick={() => setSelectedSlug(firm.slug)}
                  className={`mb-2 flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition ${selected?.slug === firm.slug ? 'border-pinkx bg-pinksoft' : 'border-transparent hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <FirmLogo firm={firm} size="sm" />
                    <div>
                      <p className="font-black text-ink">{firm.name}</p>
                      <p className="text-xs font-medium text-muted">{firm.market} · {firm.platforms?.join(', ')}</p>
                    </div>
                  </div>
                  <span className="text-lg font-black text-pinkx">{firm.score}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="grid gap-8">
          {selected && (
            <>
              <FirmCard firm={selected} />
              <HeroScoreCard firm={selected} />
              <div className="grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-black text-ink">Scan Breakdown</h2>
                    <RiskBadge status={selected.status} />
                  </div>
                  <div className="grid gap-5">
                    <MetricBar icon={FileText} label="Rule Clarity" value={selected.ruleScore} />
                    <MetricBar icon={WalletCards} label="Payout Confidence" value={selected.payoutScore} />
                    <MetricBar icon={AlertTriangle} label="Complaint Control" value={selected.complaintScore} />
                  </div>
                </div>

                <div className="card p-6">
                  <h2 className="text-xl font-black text-ink">Final Verdict</h2>
                  <p className="mt-3 text-3xl font-black text-pinkx">{selected.verdict}</p>
                  <p className="mt-3 leading-7 text-muted">{selected.summary}</p>
                  <div className="mt-5 rounded-2xl bg-pinksoft p-4 text-sm font-semibold text-ink">
                    Recommendation: verify current rules on the firm website before purchasing. Use this as a first-pass safety scan.
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="card p-6">
                  <h3 className="flex items-center gap-2 text-lg font-black text-ink"><AlertTriangle size={20} className="text-pinkx" /> Red Flags</h3>
                  <div className="mt-4 grid gap-3">
                    {(selected.redFlags || []).map((item) => <p key={item} className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{item}</p>)}
                  </div>
                </div>
                <div className="card p-6">
                  <h3 className="flex items-center gap-2 text-lg font-black text-ink"><CheckCircle2 size={20} className="text-emerald-600" /> Pros</h3>
                  <div className="mt-4 grid gap-3">
                    {(selected.pros || []).map((item) => <p key={item} className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{item}</p>)}
                  </div>
                </div>
                <div className="card p-6">
                  <h3 className="flex items-center gap-2 text-lg font-black text-ink"><ShieldCheck size={20} className="text-pinkx" /> Cons / Checks</h3>
                  <div className="mt-4 grid gap-3">
                    {(selected.cons || []).map((item) => <p key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-muted">{item}</p>)}
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h2 className="text-xl font-black text-ink">Firm Details</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ['Market', selected.market],
                    ['Founded', selected.founded],
                    ['HQ', selected.hq],
                    ['Platforms', selected.platforms?.join(', ')],
                    ['Account Types', selected.accountTypes?.join(', ')],
                    ['Split', selected.profitSplit || 'N/A'],
                    ['Drawdown', selected.drawdown || 'N/A'],
                    ['Max Alloc', selected.maxAllocation || 'N/A'],
                    ['Discount', selected.discount || 'N/A'],
                    ['Coupon', selected.couponCode || 'N/A'],
                    ['Risk', selected.risk],
                    ['Status', selected.status],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <p className="text-xs font-black uppercase tracking-wide text-muted">{label}</p>
                      <p className="mt-1 font-black text-ink">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-ink p-8 text-white md:p-10">
                <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
                  <div>
                    <h2 className="text-2xl font-black">Have evidence about {selected.name}?</h2>
                    <p className="mt-2 text-white/70">Submit proof and help improve the public scan.</p>
                  </div>
                  <Link to="/submit-report" className="btn-primary">Submit Evidence <ArrowRight size={17} /></Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
