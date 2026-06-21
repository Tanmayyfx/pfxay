import { Copy, ExternalLink, Trophy } from 'lucide-react';
import FirmLogo from './FirmLogo.jsx';

const rankTone = (rank) => {
  if (Number(rank) === 1) return 'text-amber-500';
  if (Number(rank) === 2) return 'text-slate-400';
  if (Number(rank) === 3) return 'text-orange-500';
  return 'text-slate-400';
};

const scoreTone = (score) => {
  const value = Number(score || 0);
  if (value >= 80) return 'bg-emerald-50 text-emerald-700 ring-emerald-100';
  if (value >= 60) return 'bg-amber-50 text-amber-700 ring-amber-100';
  return 'bg-rose-50 text-rose-700 ring-rose-100';
};

export default function TopXrayedFirmsTable({ firms = [], content = {} }) {
  const rows = [...firms].sort((a, b) => Number(a.rank || 999) - Number(b.rank || 999));

  const copyCoupon = async (code) => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard access can be blocked in some browsers. The code remains visible for manual copy.
    }
  };

  return (
    <section className="bg-[#faf8f6] py-8 md:py-12">
      <div className="container-x">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-card">
          <div className="flex flex-col gap-5 border-b border-slate-100 px-5 py-6 md:flex-row md:items-end md:justify-between md:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.32em] text-slate-400">{content.directoryEyebrow || 'Firm Directory'}</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-ink md:text-4xl">{content.directoryTitle || 'Top Xrayed Firms · Ranked'}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted md:text-base">{content.directorySubtitle || 'Clean comparison of score, discounts, drawdown, split, max allocation, and visit links. Always verify live rules before purchase.'}</p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-ink shadow-sm">
              <span className="h-2 w-2 rounded-full bg-ink" /> {content.tableBadge || 'Live'}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[1120px] w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-white text-[11px] font-black uppercase tracking-[0.24em] text-slate-400">
                  <th className="px-8 py-5">{content.tableRankLabel || 'Rank'}</th>
                  <th className="px-5 py-5">{content.tableFirmLabel || 'Firm'}</th>
                  <th className="px-5 py-5">{content.tableScoreLabel || 'Xray Score'}</th>
                  <th className="px-5 py-5">{content.tableSplitLabel || 'Split'}</th>
                  <th className="px-5 py-5">{content.tableDrawdownLabel || 'Drawdown'}</th>
                  <th className="px-5 py-5">{content.tableCategoryLabel || 'Category'}</th>
                  <th className="px-5 py-5">{content.tableMaxAllocLabel || 'Max Alloc'}</th>
                  <th className="px-5 py-5">{content.tablePromoLabel || 'Promo'}</th>
                  <th className="px-8 py-5 text-right">{content.tableActionLabel || 'Action'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((firm, index) => {
                  const rank = firm.rank || index + 1;
                  const coupon = firm.couponCode || firm.promoCode || 'XRAY';
                  return (
                    <tr key={firm.id} className="group border-b border-slate-100 last:border-b-0 transition hover:bg-pinksoft/30">
                      <td className="px-8 py-5 align-middle">
                        <div className="flex items-center gap-3">
                          <Trophy size={19} className={rankTone(rank)} />
                          <span className="text-sm font-black text-slate-500">#{rank}</span>
                        </div>
                      </td>
                      <td className="px-5 py-5 align-middle">
                        <div className="flex items-center gap-4">
                          <FirmLogo firm={firm} size="md" />
                          <div className="min-w-0">
                            <p className="truncate text-base font-black text-ink">{firm.name}</p>
                            <p className="mt-1 max-w-[220px] truncate text-xs font-semibold text-muted">{firm.payoutFrequency || firm.summary || 'Rules and payouts reviewed'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5 align-middle">
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full text-sm font-black ring-1 ${scoreTone(firm.score)}`}>{firm.score}</span>
                          <div>
                            <p className="text-xs font-black uppercase tracking-wide text-muted">/100</p>
                            <p className="text-xs font-bold text-pinkx">{firm.status || firm.verdict}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5 align-middle text-base font-black text-ink">{firm.profitSplit || '—'}</td>
                      <td className="px-5 py-5 align-middle text-sm font-bold text-muted">{firm.drawdown || '—'}</td>
                      <td className="px-5 py-5 align-middle">
                        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-500">{firm.category || firm.market || 'Prop Firm'}</span>
                      </td>
                      <td className="px-5 py-5 align-middle">
                        <p className="text-base font-black text-ink">{firm.maxAllocation || '—'}</p>
                        <div className="mt-1 h-1.5 w-16 rounded-full bg-slate-200">
                          <div className="h-1.5 rounded-full bg-slate-700" style={{ width: `${Math.min(100, Math.max(20, Number(firm.score || 50)))}%` }} />
                        </div>
                      </td>
                      <td className="px-5 py-5 align-middle">
                        <div className="space-y-1.5">
                          <span className="inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-black text-emerald-700">{firm.discount || '—'} OFF</span>
                          <button onClick={() => copyCoupon(coupon)} className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-ink transition hover:border-pinkx hover:text-pinkx">
                            {coupon} <Copy size={12} />
                          </button>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right align-middle">
                        <a href={firm.affiliateUrl || '#'} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-pinkx">
                          {content.visitButtonLabel || 'Visit'} <ExternalLink size={14} />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
