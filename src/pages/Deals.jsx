import { ShieldCheck } from 'lucide-react';
import DealCard from '../components/DealCard.jsx';
import { getDeals } from '../utils/storage.js';

export default function Deals() {
  const deals = getDeals();

  return (
    <div>
      <section className="border-b border-slate-100 bg-gradient-to-br from-white to-pinksoft">
        <div className="container-x py-12 md:py-16">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-pinkx">Deals</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-ink md:text-6xl">Verified deals only.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">Deals are shown only when they pass basic safety checks. Sponsored and affiliate placements are labeled clearly.</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-pink-100 bg-white px-4 py-3 text-sm font-bold text-ink shadow-sm">
            <ShieldCheck size={18} className="text-pinkx" /> Always scan the firm before claiming a coupon.
          </div>
        </div>
      </section>
      <section className="container-x py-12">
        <div className="grid gap-5">
          {deals.length ? deals.map((deal) => <DealCard key={deal.id} deal={deal} />) : (
            <div className="card p-10 text-center">
              <p className="text-xl font-black text-ink">No deals added yet.</p>
              <p className="mt-2 text-muted">Add deals from the admin panel.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
