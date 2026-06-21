import { CheckCircle2, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { getReports, saveReports } from '../utils/storage.js';

const initialForm = {
  firmName: '',
  issueType: 'Payout delay',
  description: '',
  contact: '',
  anonymous: true,
};

export default function SubmitReport() {
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const submit = (event) => {
    event.preventDefault();
    const reports = getReports();
    const newReport = {
      id: `report-${Date.now()}`,
      ...form,
      status: 'Pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    saveReports([newReport, ...reports]);
    setForm(initialForm);
    setSuccess(true);
  };

  return (
    <div>
      <section className="border-b border-slate-100 bg-gradient-to-br from-white to-pinksoft">
        <div className="container-x py-12 md:py-16">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-pinkx">Submit Report</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-ink md:text-6xl">Report issues safely.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">Help traders by reporting payout delays, rule traps, account breaches, support issues, or unclear firm behavior.</p>
        </div>
      </section>

      <section className="container-x grid gap-8 py-12 lg:grid-cols-[.85fr_1.15fr]">
        <div className="card h-fit p-6 md:p-8">
          <h2 className="text-2xl font-black text-ink">What happens next?</h2>
          <div className="mt-6 grid gap-4">
            {[
              ['Pending review', 'Your report is saved locally for demo and appears in the admin panel.'],
              ['Evidence check', 'Admin can mark it pending, verified, or rejected.'],
              ['Scan update', 'Verified reports can be used to update score, status, and red flags.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl bg-pinksoft p-4">
                <p className="font-black text-ink">{title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="card p-6 md:p-8">
          {success && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700">
              <CheckCircle2 size={22} />
              <div>
                <p className="font-black">Report submitted. Our scanner will review it.</p>
                <p className="mt-1 text-sm">This demo stores submissions in localStorage.</p>
              </div>
            </div>
          )}
          <div className="grid gap-5">
            <div>
              <label className="label">Firm Name</label>
              <input required className="input" value={form.firmName} onChange={(e) => update('firmName', e.target.value)} placeholder="Enter the prop firm name" />
            </div>
            <div>
              <label className="label">Issue Type</label>
              <select className="input" value={form.issueType} onChange={(e) => update('issueType', e.target.value)}>
                <option>Payout delay</option>
                <option>Rule trap</option>
                <option>Account breach</option>
                <option>Support issue</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="label">Description</label>
              <textarea required rows="6" className="input resize-none" value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the issue in detail..." />
            </div>
            <div>
              <label className="label">Proof Placeholder</label>
              <div className="rounded-2xl border border-dashed border-pinkx/40 bg-pinksoft p-8 text-center">
                <UploadCloud className="mx-auto text-pinkx" size={28} />
                <p className="mt-3 text-sm font-black text-ink">Click to upload or drag and drop</p>
                <p className="mt-1 text-xs text-muted">Static demo placeholder. Connect Supabase Storage later.</p>
              </div>
            </div>
            <div>
              <label className="label">X Handle or Email</label>
              <input className="input" value={form.contact} onChange={(e) => update('contact', e.target.value)} placeholder="@username or email" />
            </div>
            <label className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-ink">
              <input type="checkbox" checked={form.anonymous} onChange={(e) => update('anonymous', e.target.checked)} className="h-4 w-4 accent-pinkx" />
              Permission to publish anonymously
            </label>
            <button className="btn-primary w-full" type="submit">Submit Report</button>
          </div>
        </form>
      </section>
    </div>
  );
}
