import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import TopXrayedFirmsTable from '../components/TopXrayedFirmsTable.jsx';
import { getFirms, getSiteContent } from '../utils/storage.js';

export default function Home() {
  const content = getSiteContent();
  const firms = getFirms();

  return (
    <main className="min-h-screen bg-[#faf8f6]">
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-[#faf8f6]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(255,47,124,0.10),transparent_34%),linear-gradient(rgba(255,79,139,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,79,139,0.055)_1px,transparent_1px)] bg-[size:auto,22px_22px,22px_22px]" />
        <div className="container-x relative flex min-h-[520px] items-center justify-center py-20 text-center md:min-h-[610px] md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-muted shadow-sm md:text-sm">
              <span className="h-2 w-2 rounded-full bg-ink" />
              {content.heroEyebrow || 'Independent scan layer for prop firm traders'}
            </div>

            <h1 className="mx-auto mt-8 max-w-5xl text-balance text-[3.35rem] font-black leading-[0.94] tracking-[-0.065em] text-ink sm:text-6xl md:text-7xl lg:text-8xl">
              {content.heroTitle || 'Xray what’s inside prop firms'}
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-balance text-base leading-8 text-muted md:text-xl">
              {content.heroSubtitle || 'Check rules, payouts, discounts, risk signals, and trader reports before you fund your next account.'}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/run-xray" className="inline-flex min-w-[150px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-black text-white shadow-card transition hover:-translate-y-0.5 hover:bg-pinkx">
                {content.heroPrimaryCta || 'Run Xray'} <ArrowRight size={17} />
              </Link>
              <Link to="/deals" className="inline-flex min-w-[150px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-black text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-pinkx hover:text-pinkx">
                {content.heroSecondaryCta || 'View Deals'} <Sparkles size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TopXrayedFirmsTable firms={firms} content={content} />
    </main>
  );
}
