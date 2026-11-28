'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { CHAT_LEAD_DRAFT_KEY, type CampaignLeadDraft } from '../lib/chat-session';

const platforms = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Multiple platforms', 'Not sure yet'];
const timelines = ['As soon as possible', 'Within 1 month', '1–3 months', 'Flexible'];

export default function CampaignInquiryForm() {
  const [form, setForm] = useState({ name: '', brand: '', email: '', objective: '', platform: '', budget: '', timeline: '', description: '', privacyConsent: false, websiteTrap: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CHAT_LEAD_DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw) as Partial<CampaignLeadDraft>;
      setForm(current => ({
        ...current,
        name: typeof draft.name === 'string' ? draft.name.slice(0, 120) : current.name,
        email: typeof draft.email === 'string' ? draft.email.slice(0, 254) : current.email,
        brand: typeof draft.brand === 'string' ? draft.brand.slice(0, 160) : current.brand,
        objective: typeof draft.objective === 'string' ? draft.objective.slice(0, 120) : current.objective,
        platform: typeof draft.platform === 'string' ? draft.platform : current.platform,
        budget: typeof draft.budget === 'string' ? draft.budget.slice(0, 120) : current.budget,
        timeline: typeof draft.timeline === 'string' ? draft.timeline : current.timeline,
        description: typeof draft.description === 'string' ? draft.description.slice(0, 3000) : current.description,
      }));
    } catch { /* Ignore malformed session drafts and leave the form blank. */ }
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok) { setError(result.error || 'We could not send your enquiry. Please email the team.'); return; }
      try { sessionStorage.removeItem(CHAT_LEAD_DRAFT_KEY); } catch { /* A sent enquiry stays successful if browser storage is unavailable. */ }
      setSuccess(true);
    } catch {
      setError('We could not reach the enquiry service. Please email the team.');
    } finally {
      setBusy(false);
    }
  };

  if (success) return (
    <section className="contact-form-card contact-success" role="status">
      <span className="success-icon"><Check size={24} /></span>
      <div className="eyebrow"><span className="eyebrow-line" />ENQUIRY SENT</div>
      <h2>Thanks for reaching out.</h2>
      <p>Your campaign enquiry has been sent to Clipping Rewards. We’ll follow up using the email address you provided.</p>
      <Link className="text-link" href="/">Back to the homepage <ArrowRight size={15} /></Link>
    </section>
  );

  return (
    <section className="contact-form-card">
      <div className="step-head"><span className="step-label"><i>01</i> Campaign details</span><small>REQUIRED FIELDS *</small></div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-grid">
          <label>Your name *<input required autoComplete="name" maxLength={120} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
          <label>Business / brand *<input required autoComplete="organization" maxLength={160} value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} placeholder="Your brand" /></label>
          <label className="field-wide">Email address *<input required type="email" autoComplete="email" maxLength={254} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
          <label className="field-wide">Campaign objective *<input required maxLength={120} value={form.objective} onChange={e => setForm({ ...form, objective: e.target.value })} placeholder="What would you like the campaign to achieve?" /></label>
          <label>Platform *<select required value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}><option value="" disabled>Select a platform</option>{platforms.map(platform => <option key={platform}>{platform}</option>)}</select></label>
          <label>Approximate budget *<input required maxLength={120} value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} placeholder="Amount and currency" /></label>
          <label className="field-wide">Expected timeline *<select required value={form.timeline} onChange={e => setForm({ ...form, timeline: e.target.value })}><option value="" disabled>Select a timeline</option>{timelines.map(timeline => <option key={timeline}>{timeline}</option>)}</select></label>
          <label className="field-wide">Campaign description *<textarea required rows={5} maxLength={3000} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Tell us about the content, audience, and campaign scope." /></label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.websiteTrap} onChange={e => setForm({ ...form, websiteTrap: e.target.value })} /></label>
        </div>
        <label className="privacy-consent"><input required type="checkbox" checked={form.privacyConsent} onChange={e => setForm({ ...form, privacyConsent: e.target.checked })} /><span>I have read the <Link href="/privacy">Privacy Policy</Link> and agree to be contacted about this enquiry.</span></label>
        <p className="privacy-hint">Your details are used to respond to this request. Campaign results depend on content, platform distribution, audience behaviour, and other factors; they are not guaranteed.</p>
        {error && <p className="booking-error" role="alert">{error} <a href="mailto:clippigreward@gmail.com">Email us</a>.</p>}
        <button type="submit" className="button button-pink confirm-booking" disabled={busy}>{busy ? <><LoaderCircle className="spinner" size={16} /> Sending…</> : <>Send campaign enquiry <ArrowRight size={15} /></>}</button>
      </form>
    </section>
  );
}
