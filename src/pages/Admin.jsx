import { BarChart3, BookOpen, CheckCircle2, ExternalLink, Image, LogOut, Plus, Save, Shield, Tag, Trash2, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import FirmLogo from '../components/FirmLogo.jsx';
import Logo from '../components/Logo.jsx';
import RiskBadge from '../components/RiskBadge.jsx';
import { defaultDeals, defaultFirms, defaultReports, defaultSiteContent } from '../data/defaultData.js';
import {
  getDeals,
  getFirms,
  getReports,
  getSiteContent,
  isAdminLoggedIn,
  makeSlug,
  saveDeals,
  saveFirms,
  saveReports,
  saveSiteContent,
  setAdminLoggedIn,
} from '../utils/storage.js';

const blankFirm = {
  rank: 1,
  name: '',
  slug: '',
  logoMark: '',
  logoUrl: '',
  market: 'Forex',
  category: 'Forex',
  founded: '',
  hq: '',
  payoutFrequency: '',
  platforms: 'MT5',
  accountTypes: '2-Step',
  score: 70,
  ruleScore: 70,
  payoutScore: 70,
  complaintScore: 70,
  risk: 'Medium',
  status: 'Review',
  verdict: 'Okay',
  summary: '',
  profitSplit: '80%',
  drawdown: '10% MDD',
  maxAllocation: '$100K',
  discount: '10%',
  couponCode: '',
  promoCode: '',
  redFlags: '',
  pros: '',
  cons: '',
  affiliateUrl: '#',
};

const blankDeal = {
  firmName: '', logoUrl: '', logoMark: '', discount: '10%', coupon: '', score: 70, status: 'Verified', sponsored: false, url: '#', note: '',
};

function toInputFirm(firm) {
  return {
    ...blankFirm,
    ...firm,
    platforms: Array.isArray(firm.platforms) ? firm.platforms.join(', ') : firm.platforms || '',
    accountTypes: Array.isArray(firm.accountTypes) ? firm.accountTypes.join(', ') : firm.accountTypes || '',
    redFlags: Array.isArray(firm.redFlags) ? firm.redFlags.join('\n') : firm.redFlags || '',
    pros: Array.isArray(firm.pros) ? firm.pros.join('\n') : firm.pros || '',
    cons: Array.isArray(firm.cons) ? firm.cons.join('\n') : firm.cons || '',
  };
}

function fromInputFirm(form, existingId) {
  const coupon = form.couponCode || form.promoCode || '';
  return {
    ...form,
    id: existingId || `firm-${Date.now()}`,
    rank: Number(form.rank || 999),
    slug: form.slug || makeSlug(form.name),
    logoMark: form.logoMark || form.name.slice(0, 2).toUpperCase(),
    couponCode: coupon,
    promoCode: coupon,
    platforms: String(form.platforms || '').split(',').map((item) => item.trim()).filter(Boolean),
    accountTypes: String(form.accountTypes || '').split(',').map((item) => item.trim()).filter(Boolean),
    score: Number(form.score || 0),
    ruleScore: Number(form.ruleScore || 0),
    payoutScore: Number(form.payoutScore || 0),
    complaintScore: Number(form.complaintScore || 0),
    redFlags: String(form.redFlags || '').split('\n').map((item) => item.trim()).filter(Boolean),
    pros: String(form.pros || '').split('\n').map((item) => item.trim()).filter(Boolean),
    cons: String(form.cons || '').split('\n').map((item) => item.trim()).filter(Boolean),
  };
}

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

function TextInput({ value, onChange, placeholder, type = 'text', required = false }) {
  return <input required={required} type={type} className="input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />;
}

function TextArea({ value, onChange, placeholder, rows = 4 }) {
  return <textarea rows={rows} className="input resize-none" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />;
}

function readImageAsDataUrl(file, onDone) {
  if (!file) return;
  if (!file.type?.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => onDone(String(reader.result || ''));
  reader.readAsDataURL(file);
}


export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [active, setActive] = useState('overview');

  const [firms, setFirms] = useState(getFirms());
  const [deals, setDeals] = useState(getDeals());
  const [reports, setReports] = useState(getReports());
  const [site, setSite] = useState(getSiteContent());

  const [firmForm, setFirmForm] = useState(blankFirm);
  const [editingFirmId, setEditingFirmId] = useState(null);
  const [dealForm, setDealForm] = useState(blankDeal);
  const [editingDealId, setEditingDealId] = useState(null);
  const [savedMessage, setSavedMessage] = useState('');

  const stats = useMemo(() => ({
    total: firms.length,
    clean: firms.filter((firm) => firm.status === 'Clean').length,
    watchlist: firms.filter((firm) => String(firm.status).toLowerCase().includes('watch')).length,
    reports: reports.length,
    deals: deals.length,
  }), [firms, deals, reports]);

  const flash = (message) => {
    setSavedMessage(message);
    setTimeout(() => setSavedMessage(''), 2200);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (email === 'admin@propfirmxray.com' && password === 'xrayadmin') {
      setAdminLoggedIn(true);
      setLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Wrong email or password. Use admin@propfirmxray.com / xrayadmin');
    }
  };

  const logout = () => {
    setAdminLoggedIn(false);
    setLoggedIn(false);
  };

  const setFirmField = (field, value) => setFirmForm((prev) => ({ ...prev, [field]: value }));
  const setDealField = (field, value) => setDealForm((prev) => ({ ...prev, [field]: value }));

  const uploadFirmLogo = (file) => readImageAsDataUrl(file, (dataUrl) => setFirmField('logoUrl', dataUrl));
  const uploadDealLogo = (file) => readImageAsDataUrl(file, (dataUrl) => setDealField('logoUrl', dataUrl));

  const saveFirm = (event) => {
    event.preventDefault();
    const nextFirm = fromInputFirm(firmForm, editingFirmId);
    const next = editingFirmId ? firms.map((firm) => firm.id === editingFirmId ? nextFirm : firm) : [nextFirm, ...firms];
    const sorted = [...next].sort((a, b) => Number(a.rank || 999) - Number(b.rank || 999));
    setFirms(sorted);
    saveFirms(sorted);
    setFirmForm(blankFirm);
    setEditingFirmId(null);
    flash('Firm saved successfully. Homepage table updated.');
  };

  const editFirm = (firm) => {
    setEditingFirmId(firm.id);
    setFirmForm(toInputFirm(firm));
    setActive('firms');
  };

  const deleteFirm = (id) => {
    const next = firms.filter((firm) => firm.id !== id);
    setFirms(next);
    saveFirms(next);
    flash('Firm removed from front page.');
  };

  const saveDeal = (event) => {
    event.preventDefault();
    const nextDeal = { ...dealForm, id: editingDealId || `deal-${Date.now()}`, score: Number(dealForm.score || 0) };
    const next = editingDealId ? deals.map((deal) => deal.id === editingDealId ? nextDeal : deal) : [nextDeal, ...deals];
    setDeals(next);
    saveDeals(next);
    setDealForm(blankDeal);
    setEditingDealId(null);
    flash('Deal saved successfully.');
  };

  const editDeal = (deal) => {
    setEditingDealId(deal.id);
    setDealForm({ ...blankDeal, ...deal });
    setActive('deals');
  };

  const deleteDeal = (id) => {
    const next = deals.filter((deal) => deal.id !== id);
    setDeals(next);
    saveDeals(next);
    flash('Deal removed.');
  };

  const updateReportStatus = (id, status) => {
    const next = reports.map((report) => report.id === id ? { ...report, status } : report);
    setReports(next);
    saveReports(next);
    flash(`Report marked ${status}.`);
  };

  const deleteReport = (id) => {
    const next = reports.filter((report) => report.id !== id);
    setReports(next);
    saveReports(next);
    flash('Report deleted.');
  };

  const saveHomepage = (event) => {
    event.preventDefault();
    saveSiteContent(site);
    flash('Homepage content saved.');
  };

  const resetDemo = () => {
    setFirms(defaultFirms);
    setDeals(defaultDeals);
    setReports(defaultReports);
    setSite(defaultSiteContent);
    saveFirms(defaultFirms);
    saveDeals(defaultDeals);
    saveReports(defaultReports);
    saveSiteContent(defaultSiteContent);
    flash('Demo data reset.');
  };

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-white to-pinksoft">
        <div className="container-x flex min-h-screen items-center justify-center py-12">
          <form onSubmit={handleLogin} className="card w-full max-w-md p-8">
            <Logo />
            <h1 className="mt-8 text-3xl font-black text-ink">Admin Login</h1>
            <p className="mt-2 text-sm text-muted">Use mock login for the Vercel static version.</p>
            {loginError && <p className="mt-5 rounded-2xl bg-rose-50 p-3 text-sm font-bold text-rose-700">{loginError}</p>}
            <div className="mt-6 grid gap-4">
              <Field label="Email"><TextInput value={email} onChange={setEmail} placeholder="admin@propfirmxray.com" type="email" required /></Field>
              <Field label="Password"><TextInput value={password} onChange={setPassword} placeholder="xrayadmin" type="password" required /></Field>
              <button className="btn-primary w-full" type="submit">Login</button>
            </div>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-muted">
              <p><b>Email:</b> admin@propfirmxray.com</p>
              <p><b>Password:</b> xrayadmin</p>
            </div>
          </form>
        </div>
      </main>
    );
  }

  const tabs = [
    ['overview', 'Overview', BarChart3],
    ['firms', 'Front Page Firms', Shield],
    ['deals', 'Deals', Tag],
    ['homepage', 'Homepage Copy', BookOpen],
    ['reports', 'Reports', CheckCircle2],
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white p-6 lg:block">
        <Logo />
        <nav className="mt-10 grid gap-2">
          {tabs.map(([id, label, Icon]) => (
            <button key={id} onClick={() => setActive(id)} className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${active === id ? 'bg-pinksoft text-pinkx' : 'text-muted hover:bg-slate-50 hover:text-ink'}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-6 right-6 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black text-muted hover:text-pinkx">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <section className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
          <div className="flex min-h-20 flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pinkx">Admin Panel</p>
              <h1 className="text-2xl font-black text-ink">PropFirm Xray Dashboard</h1>
            </div>
            <div className="flex flex-wrap gap-2 lg:hidden">
              {tabs.map(([id, label]) => (
                <button key={id} onClick={() => setActive(id)} className={`rounded-full px-3 py-2 text-xs font-black ${active === id ? 'bg-pinkx text-white' : 'bg-white text-muted'}`}>{label}</button>
              ))}
            </div>
            <button onClick={logout} className="hidden rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black text-muted hover:text-pinkx sm:inline-flex lg:hidden">Logout</button>
          </div>
        </header>

        {savedMessage && (
          <div className="fixed right-4 top-24 z-50 rounded-2xl bg-ink px-5 py-3 text-sm font-black text-white shadow-card">{savedMessage}</div>
        )}

        <div className="p-4 lg:p-8">
          {active === 'overview' && (
            <div className="grid gap-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {[
                  ['Total Firms', stats.total], ['Clean Firms', stats.clean], ['Watchlist', stats.watchlist], ['Reports', stats.reports], ['Deals', stats.deals],
                ].map(([label, value]) => (
                  <div key={label} className="card p-6">
                    <p className="text-sm font-bold text-muted">{label}</p>
                    <p className="mt-2 text-4xl font-black text-ink">{value}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                <div className="card p-6">
                  <h2 className="text-xl font-black text-ink">Homepage Ranked Firms</h2>
                  <div className="mt-5 grid gap-3">
                    {[...firms].sort((a, b) => Number(a.rank || 999) - Number(b.rank || 999)).slice(0, 6).map((firm) => (
                      <button key={firm.id} onClick={() => editFirm(firm)} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 text-left">
                        <div className="flex items-center gap-3">
                          <FirmLogo firm={firm} size="sm" />
                          <div>
                            <p className="font-black text-ink">#{firm.rank || '-'} · {firm.name}</p>
                            <p className="text-sm text-muted">Score {firm.score}/100 · {firm.discount || 'No'} OFF · {firm.couponCode || 'No code'}</p>
                          </div>
                        </div>
                        <RiskBadge status={firm.status} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="card p-6">
                  <h2 className="text-xl font-black text-ink">Quick Actions</h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <button onClick={() => { setActive('firms'); setFirmForm({ ...blankFirm, rank: firms.length + 1 }); setEditingFirmId(null); }} className="btn-primary"><Plus size={18} /> Add Firm</button>
                    <button onClick={() => { setActive('deals'); setDealForm(blankDeal); setEditingDealId(null); }} className="btn-secondary"><Plus size={18} /> Add Deal</button>
                    <button onClick={() => setActive('homepage')} className="btn-secondary"><Save size={18} /> Edit Copy</button>
                    <button onClick={resetDemo} className="rounded-2xl border border-rose-200 bg-white px-5 py-3 font-black text-rose-600 hover:bg-rose-50">Reset Demo Data</button>
                  </div>
                  <div className="mt-6 rounded-2xl bg-pinksoft p-4 text-sm leading-6 text-muted">
                    Front page is driven by the firm manager. Add rank, logo URL, score, discount, coupon, split, drawdown, allocation, and visit link here.
                  </div>
                </div>
              </div>
            </div>
          )}

          {active === 'firms' && (
            <div className="grid gap-8 xl:grid-cols-[1fr_1.1fr]">
              <form onSubmit={saveFirm} className="card p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-black text-ink">{editingFirmId ? 'Edit Front Page Firm' : 'Add Front Page Firm'}</h2>
                    <p className="mt-1 text-sm text-muted">These fields control the Top Xrayed Firms table.</p>
                  </div>
                  {editingFirmId && <button type="button" onClick={() => { setEditingFirmId(null); setFirmForm(blankFirm); }} className="text-sm font-black text-pinkx">Cancel edit</button>}
                </div>

                <div className="mb-6 flex items-center gap-4 rounded-3xl bg-slate-50 p-4">
                  <FirmLogo firm={firmForm} size="lg" />
                  <div>
                    <p className="text-sm font-black text-ink">Logo Preview</p>
                    <p className="text-xs text-muted">Add a direct image URL or use a short logo mark.</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Rank"><TextInput type="number" value={firmForm.rank} onChange={(v) => setFirmField('rank', v)} /></Field>
                  <Field label="Firm name"><TextInput required value={firmForm.name} onChange={(v) => setFirmField('name', v)} placeholder="Example Funded" /></Field>
                  <Field label="Slug"><TextInput value={firmForm.slug} onChange={(v) => setFirmField('slug', v)} placeholder="example-funded" /></Field>
                  <Field label="Logo Mark"><TextInput value={firmForm.logoMark} onChange={(v) => setFirmField('logoMark', v)} placeholder="EF" /></Field>
                  <div className="sm:col-span-2"><Field label="Logo URL" hint="Paste a hosted PNG/JPG/SVG logo URL. For now this static version stores the URL in localStorage."><TextInput value={firmForm.logoUrl} onChange={(v) => setFirmField('logoUrl', v)} placeholder="https://.../logo.png" /></Field></div>
                  <div className="sm:col-span-2">
                    <Field label="Upload Logo File" hint="Optional: uploads the image into browser localStorage as a data URL. For real public admin uploads later, connect Supabase Storage/Firebase Storage.">
                      <input type="file" accept="image/*" className="input file:mr-4 file:rounded-xl file:border-0 file:bg-pinksoft file:px-4 file:py-2 file:text-sm file:font-black file:text-pinkx" onChange={(e) => uploadFirmLogo(e.target.files?.[0])} />
                    </Field>
                  </div>

                  <Field label="Xray Score"><TextInput type="number" value={firmForm.score} onChange={(v) => setFirmField('score', v)} /></Field>
                  <Field label="Status"><select className="input" value={firmForm.status} onChange={(e) => setFirmField('status', e.target.value)}><option>Clean</option><option>Review</option><option>Watchlist</option><option>High Risk</option></select></Field>
                  <Field label="Risk Level"><select className="input" value={firmForm.risk} onChange={(e) => setFirmField('risk', e.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></Field>
                  <Field label="Verdict"><TextInput value={firmForm.verdict} onChange={(v) => setFirmField('verdict', v)} placeholder="Good / Caution" /></Field>

                  <Field label="Profit Split"><TextInput value={firmForm.profitSplit} onChange={(v) => setFirmField('profitSplit', v)} placeholder="90%" /></Field>
                  <Field label="Drawdown"><TextInput value={firmForm.drawdown} onChange={(v) => setFirmField('drawdown', v)} placeholder="3% MDD" /></Field>
                  <Field label="Category"><TextInput value={firmForm.category} onChange={(v) => setFirmField('category', v)} placeholder="Futures / Forex / Multi-Asset" /></Field>
                  <Field label="Max Allocation"><TextInput value={firmForm.maxAllocation} onChange={(v) => setFirmField('maxAllocation', v)} placeholder="$750K" /></Field>
                  <Field label="Discount"><TextInput value={firmForm.discount} onChange={(v) => setFirmField('discount', v)} placeholder="35%" /></Field>
                  <Field label="Coupon Code"><TextInput value={firmForm.couponCode} onChange={(v) => setFirmField('couponCode', v)} placeholder="SELECTS" /></Field>
                  <Field label="Payout / plan line"><TextInput value={firmForm.payoutFrequency} onChange={(v) => setFirmField('payoutFrequency', v)} placeholder="every 14 days / instant / on-demand" /></Field>
                  <Field label="Affiliate / Visit URL"><TextInput value={firmForm.affiliateUrl} onChange={(v) => setFirmField('affiliateUrl', v)} placeholder="https://..." /></Field>

                  <Field label="Market"><TextInput value={firmForm.market} onChange={(v) => setFirmField('market', v)} placeholder="Forex / Futures / Crypto" /></Field>
                  <Field label="HQ"><TextInput value={firmForm.hq} onChange={(v) => setFirmField('hq', v)} placeholder="USA" /></Field>
                  <Field label="Founded"><TextInput value={firmForm.founded} onChange={(v) => setFirmField('founded', v)} placeholder="2024" /></Field>
                  <Field label="Platforms"><TextInput value={firmForm.platforms} onChange={(v) => setFirmField('platforms', v)} placeholder="MT5, cTrader" /></Field>
                  <div className="sm:col-span-2"><Field label="Account Types"><TextInput value={firmForm.accountTypes} onChange={(v) => setFirmField('accountTypes', v)} placeholder="1-Step, 2-Step, Instant" /></Field></div>

                  <Field label="Rule Score"><TextInput type="number" value={firmForm.ruleScore} onChange={(v) => setFirmField('ruleScore', v)} /></Field>
                  <Field label="Payout Score"><TextInput type="number" value={firmForm.payoutScore} onChange={(v) => setFirmField('payoutScore', v)} /></Field>
                  <div className="sm:col-span-2"><Field label="Complaint Score"><TextInput type="number" value={firmForm.complaintScore} onChange={(v) => setFirmField('complaintScore', v)} /></Field></div>
                  <div className="sm:col-span-2"><Field label="Summary"><TextArea value={firmForm.summary} onChange={(v) => setFirmField('summary', v)} placeholder="Short description shown in scan pages" /></Field></div>
                  <Field label="Red Flags, one per line"><TextArea value={firmForm.redFlags} onChange={(v) => setFirmField('redFlags', v)} /></Field>
                  <Field label="Pros, one per line"><TextArea value={firmForm.pros} onChange={(v) => setFirmField('pros', v)} /></Field>
                  <div className="sm:col-span-2"><Field label="Cons, one per line"><TextArea value={firmForm.cons} onChange={(v) => setFirmField('cons', v)} /></Field></div>
                </div>
                <button className="btn-primary mt-6 w-full" type="submit"><Save size={18} /> Save Firm</button>
              </form>

              <div className="card p-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-xl font-black text-ink">Front Page Firm List</h2>
                  <a href="/" target="_blank" className="inline-flex items-center gap-2 text-sm font-black text-pinkx">Preview <ExternalLink size={14} /></a>
                </div>
                <div className="mt-5 grid gap-3">
                  {[...firms].sort((a, b) => Number(a.rank || 999) - Number(b.rank || 999)).map((firm) => (
                    <div key={firm.id} className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <FirmLogo firm={firm} size="sm" />
                        <div>
                          <p className="font-black text-ink">#{firm.rank || '-'} · {firm.name}</p>
                          <p className="text-sm text-muted">Score {firm.score}/100 · {firm.profitSplit || '—'} · {firm.drawdown || '—'} · {firm.discount || '—'} OFF · {firm.couponCode || 'No code'}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => editFirm(firm)} className="rounded-xl bg-white px-3 py-2 text-xs font-black text-pinkx">Edit</button>
                        <button onClick={() => deleteFirm(firm.id)} className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-black text-rose-600"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === 'deals' && (
            <div className="grid gap-8 xl:grid-cols-[.9fr_1.1fr]">
              <form onSubmit={saveDeal} className="card p-6">
                <h2 className="text-xl font-black text-ink">{editingDealId ? 'Edit Deal' : 'Add Deal'}</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Firm Name"><TextInput required value={dealForm.firmName} onChange={(v) => setDealField('firmName', v)} placeholder="Firm name" /></Field>
                  <Field label="Logo Mark"><TextInput value={dealForm.logoMark} onChange={(v) => setDealField('logoMark', v)} placeholder="EF" /></Field>
                  <div className="sm:col-span-2"><Field label="Logo URL"><TextInput value={dealForm.logoUrl} onChange={(v) => setDealField('logoUrl', v)} placeholder="https://.../logo.png" /></Field></div>
                  <div className="sm:col-span-2">
                    <Field label="Upload Deal Logo File" hint="Optional localStorage demo upload. Public uploads need database/storage later.">
                      <input type="file" accept="image/*" className="input file:mr-4 file:rounded-xl file:border-0 file:bg-pinksoft file:px-4 file:py-2 file:text-sm file:font-black file:text-pinkx" onChange={(e) => uploadDealLogo(e.target.files?.[0])} />
                    </Field>
                  </div>
                  <Field label="Discount"><TextInput value={dealForm.discount} onChange={(v) => setDealField('discount', v)} placeholder="20%" /></Field>
                  <Field label="Coupon"><TextInput value={dealForm.coupon} onChange={(v) => setDealField('coupon', v)} placeholder="XRAY20" /></Field>
                  <Field label="Xray Score"><TextInput type="number" value={dealForm.score} onChange={(v) => setDealField('score', v)} /></Field>
                  <Field label="Status"><TextInput value={dealForm.status} onChange={(v) => setDealField('status', v)} placeholder="Verified" /></Field>
                  <div className="sm:col-span-2"><Field label="URL"><TextInput value={dealForm.url} onChange={(v) => setDealField('url', v)} placeholder="https://..." /></Field></div>
                  <div className="sm:col-span-2"><Field label="Note"><TextArea value={dealForm.note} onChange={(v) => setDealField('note', v)} /></Field></div>
                  <label className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-bold text-ink sm:col-span-2">
                    <input type="checkbox" checked={dealForm.sponsored} onChange={(e) => setDealField('sponsored', e.target.checked)} className="h-4 w-4 accent-pinkx" /> Sponsored / affiliate label
                  </label>
                </div>
                <button className="btn-primary mt-6 w-full" type="submit"><Save size={18} /> Save Deal</button>
              </form>
              <div className="card p-6">
                <h2 className="text-xl font-black text-ink">Deal List</h2>
                <div className="mt-5 grid gap-3">
                  {deals.map((deal) => (
                    <div key={deal.id} className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <FirmLogo firm={{ name: deal.firmName, logoUrl: deal.logoUrl, logoMark: deal.logoMark }} size="sm" />
                        <div>
                          <p className="font-black text-ink">{deal.firmName}</p>
                          <p className="text-sm text-muted">{deal.discount} · {deal.coupon} · Score {deal.score}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => editDeal(deal)} className="rounded-xl bg-white px-3 py-2 text-xs font-black text-pinkx">Edit</button>
                        <button onClick={() => deleteDeal(deal.id)} className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-black text-rose-600"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === 'homepage' && (
            <form onSubmit={saveHomepage} className="card p-6">
              <h2 className="text-xl font-black text-ink">Front Page Controls</h2>
              <p className="mt-2 text-sm text-muted">Control every visible homepage text block: brand, hero, ranked table labels, CTA buttons, and footer/logo copy.</p>

              <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-pinkx">Brand</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Brand name"><TextInput value={site.brandName || ''} onChange={(v) => setSite((prev) => ({ ...prev, brandName: v }))} /></Field>
                  <Field label="Tagline"><TextInput value={site.tagline || ''} onChange={(v) => setSite((prev) => ({ ...prev, tagline: v }))} /></Field>
                  <div className="sm:col-span-2"><Field label="Brand logo URL" hint="Default is /propfirm-xray-logo.png. Paste a direct image link to override the navbar/footer logo."><TextInput value={site.brandLogoUrl || ''} onChange={(v) => setSite((prev) => ({ ...prev, brandLogoUrl: v }))} /></Field></div>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-pinkx">Hero Section</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Hero eyebrow"><TextInput value={site.heroEyebrow || ''} onChange={(v) => setSite((prev) => ({ ...prev, heroEyebrow: v }))} /></Field>
                  <Field label="Hero primary button"><TextInput value={site.heroPrimaryCta || ''} onChange={(v) => setSite((prev) => ({ ...prev, heroPrimaryCta: v }))} /></Field>
                  <div className="sm:col-span-2"><Field label="Hero title"><TextInput value={site.heroTitle || ''} onChange={(v) => setSite((prev) => ({ ...prev, heroTitle: v }))} /></Field></div>
                  <div className="sm:col-span-2"><Field label="Hero subtitle"><TextArea rows={3} value={site.heroSubtitle || ''} onChange={(v) => setSite((prev) => ({ ...prev, heroSubtitle: v }))} /></Field></div>
                  <Field label="Hero secondary button"><TextInput value={site.heroSecondaryCta || ''} onChange={(v) => setSite((prev) => ({ ...prev, heroSecondaryCta: v }))} /></Field>
                  <Field label="Trust note"><TextInput value={site.trustNote || ''} onChange={(v) => setSite((prev) => ({ ...prev, trustNote: v }))} /></Field>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-pinkx">Top Xrayed Firms Table</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Directory eyebrow"><TextInput value={site.directoryEyebrow || ''} onChange={(v) => setSite((prev) => ({ ...prev, directoryEyebrow: v }))} /></Field>
                  <Field label="Table badge"><TextInput value={site.tableBadge || ''} onChange={(v) => setSite((prev) => ({ ...prev, tableBadge: v }))} /></Field>
                  <div className="sm:col-span-2"><Field label="Directory title"><TextInput value={site.directoryTitle || ''} onChange={(v) => setSite((prev) => ({ ...prev, directoryTitle: v }))} /></Field></div>
                  <div className="sm:col-span-2"><Field label="Directory subtitle"><TextArea rows={3} value={site.directorySubtitle || ''} onChange={(v) => setSite((prev) => ({ ...prev, directorySubtitle: v }))} /></Field></div>
                  {[
                    ['tableRankLabel', 'Rank column label'],
                    ['tableFirmLabel', 'Firm column label'],
                    ['tableScoreLabel', 'Score column label'],
                    ['tableSplitLabel', 'Split column label'],
                    ['tableDrawdownLabel', 'Drawdown column label'],
                    ['tableCategoryLabel', 'Category column label'],
                    ['tableMaxAllocLabel', 'Max allocation column label'],
                    ['tablePromoLabel', 'Promo column label'],
                    ['tableActionLabel', 'Action column label'],
                    ['visitButtonLabel', 'Visit button label'],
                  ].map(([field, label]) => (
                    <Field key={field} label={label}><TextInput value={site[field] || ''} onChange={(v) => setSite((prev) => ({ ...prev, [field]: v }))} /></Field>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-pinkx">Submit CTA</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Submit CTA title"><TextInput value={site.submitCtaTitle || ''} onChange={(v) => setSite((prev) => ({ ...prev, submitCtaTitle: v }))} /></Field>
                  <div className="sm:col-span-2"><Field label="Submit CTA body"><TextArea value={site.submitCtaBody || ''} onChange={(v) => setSite((prev) => ({ ...prev, submitCtaBody: v }))} /></Field></div>
                </div>
              </div>

              <button className="btn-primary mt-8" type="submit"><Save size={18} /> Save Front Page Controls</button>
            </form>
          )}

          {active === 'reports' && (
            <div className="card p-6">
              <h2 className="text-xl font-black text-ink">Submitted Reports</h2>
              <div className="mt-5 grid gap-4">
                {reports.map((report) => (
                  <div key={report.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-lg font-black text-ink">{report.firmName}</p>
                        <p className="mt-1 text-sm font-semibold text-muted">{report.issueType} · {report.createdAt} · Contact: {report.anonymous ? 'Anonymous' : report.contact || 'Not provided'}</p>
                        <p className="mt-3 leading-7 text-muted">{report.description}</p>
                      </div>
                      <RiskBadge status={report.status} />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button onClick={() => updateReportStatus(report.id, 'Verified')} className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-700"><CheckCircle2 size={14} className="inline" /> Verified</button>
                      <button onClick={() => updateReportStatus(report.id, 'Pending')} className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-black text-amber-700">Pending</button>
                      <button onClick={() => updateReportStatus(report.id, 'Rejected')} className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-700"><XCircle size={14} className="inline" /> Rejected</button>
                      <button onClick={() => deleteReport(report.id)} className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-black text-rose-600"><Trash2 size={14} className="inline" /> Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
