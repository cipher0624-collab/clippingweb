'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

const id = process.env.NEXT_PUBLIC_ANALYTICS_ID;

declare global {
  interface Window { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
}

export default function Analytics() {
  const [consent, setConsent] = useState<'unknown' | 'accepted' | 'rejected'>('unknown');
  const [choicesOpen, setChoicesOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('cr-analytics-consent');
      if (saved === 'accepted' || saved === 'rejected') setConsent(saved);
    } catch { /* storage may be disabled */ }
    const openChoices = () => setChoicesOpen(true);
    window.addEventListener('open-privacy-choices', openChoices);
    return () => window.removeEventListener('open-privacy-choices', openChoices);
  }, []);

  useEffect(() => {
    if (!id || consent !== 'accepted') return;
    const send = (event: string) => window.gtag?.('event', event);
    const booking = () => { send('book_a_call_clicked'); send('booking_page_opened'); };
    const chat = () => send('chatbot_opened');
    window.addEventListener('booking-click', booking);
    window.addEventListener('chat-open', chat);
    const results = document.querySelector('#results');
    const observer = results ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { send('results_section_viewed'); observer?.disconnect(); }
    }, { threshold: 0.25 }) : null;
    if (results) observer?.observe(results);
    return () => { window.removeEventListener('booking-click', booking); window.removeEventListener('chat-open', chat); observer?.disconnect(); };
  }, [consent]);

  if (!id) return null;
  const choose = (value: 'accepted' | 'rejected') => {
    try { localStorage.setItem('cr-analytics-consent', value); } catch { /* choice applies for this page view */ }
    setConsent(value);
    setChoicesOpen(false);
  };

  return <>
    {consent === 'accepted' && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${id}');`}</Script>
    </>}
    {(consent === 'unknown' || choicesOpen) && <aside className="consent-panel" aria-label="Optional analytics choices">
      <div><b>Optional analytics</b><p>Allow Google Analytics to help us understand site visits? It stays off unless you choose to allow it. <a href="/privacy">Privacy Policy</a></p></div>
      <div className="consent-actions">
        <button type="button" onClick={() => choose('rejected')}>Reject optional</button>
        <button type="button" className="consent-accept" onClick={() => choose('accepted')}>Allow analytics</button>
      </div>
    </aside>}
  </>;
}
