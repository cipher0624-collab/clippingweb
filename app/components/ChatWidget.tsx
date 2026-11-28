'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Eraser, LoaderCircle, Send, X } from 'lucide-react';
import BookLink from './BookLink';
import { CHAT_HISTORY_KEY, CHAT_LEAD_DRAFT_KEY, type CampaignLeadDraft } from '../lib/chat-session';

type ChatMessage = { id: string; role: 'user' | 'assistant'; text: string; at: number };
const welcome: ChatMessage = {
  id: 'welcome', role: 'assistant', at: 0,
  text: 'Hi! Welcome to Clipping Rewards 👋\n\nI’m your AI assistant. I can help you understand our clipping services, campaign process, pricing and how to get started.\n\nWhat would you like to know?',
};
const emptyLead: CampaignLeadDraft = { name: '', email: '', brand: '', objective: '', platform: '', budget: '', timeline: '', description: '' };
const platforms = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Multiple platforms', 'Not sure yet'];
const timelines = ['As soon as possible', 'Within 1 month', '1–3 months', 'Flexible'];
const suggestions = ['What does Clipping Rewards do?', 'How does a campaign work?', 'How is pricing decided?', 'I’d like to start a campaign'];

function newMessage(role: ChatMessage['role'], text: string): ChatMessage {
  return { id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, role, text, at: Date.now() };
}

function readHistory(): ChatMessage[] {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(CHAT_HISTORY_KEY) || 'null');
    if (!Array.isArray(value)) return [welcome];
    const messages = value.filter((item): item is ChatMessage => !!item && typeof item === 'object'
      && ((item as ChatMessage).role === 'user' || (item as ChatMessage).role === 'assistant')
      && typeof (item as ChatMessage).text === 'string' && typeof (item as ChatMessage).at === 'number')
      .slice(-40);
    return messages.length ? messages : [welcome];
  } catch { return [welcome]; }
}

function timeLabel(at: number) {
  return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(at));
}

function leadIntent(text: string) {
  return /\b(start|launch|begin|interested|hire|work together|campaign enquiry|campaign inquiry|quote|estimate|pricing|price|budget)\b/i.test(text);
}

export default function ChatWidget({ legalPage = false }: { legalPage?: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState('');
  const [canShareLead, setCanShareLead] = useState(false);
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [leadReady, setLeadReady] = useState(false);
  const [lead, setLead] = useState<CampaignLeadDraft>(emptyLead);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMessages(readHistory());
    setHistoryLoaded(true);
  }, []);

  useEffect(() => {
    if (!historyLoaded) return;
    try { sessionStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages.slice(-40))); } catch { /* Chat remains usable when browser storage is disabled. */ }
  }, [historyLoaded, messages]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, isTyping, leadFormOpen, leadReady]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const send = async (text: string) => {
    const content = text.trim().slice(0, 1200);
    if (!content || isTyping) return;
    const userMessage = newMessage('user', content);
    const history = [...messages, userMessage].slice(-12);
    setMessages(current => [...current, userMessage].slice(-40));
    setMessage(''); setError(''); setIsTyping(true);
    if (leadIntent(content)) setCanShareLead(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history.map(({ role, text: itemText }) => ({ role, content: itemText })) }),
      });
      const result = await response.json() as { reply?: string; error?: string; leadIntent?: boolean };
      if (!response.ok || !result.reply) {
        setError(result.error || 'The assistant could not reply just now. Your message has not been sent to the team.');
        return;
      }
      setMessages(current => [...current, newMessage('assistant', result.reply!)].slice(-40));
      if (result.leadIntent) setCanShareLead(true);
    } catch {
      setError('The assistant could not connect just now. Your message has not been sent to the team. Please try again or use the campaign enquiry form.');
    } finally {
      setIsTyping(false);
    }
  };

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void send(message);
  };

  const saveLeadDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      sessionStorage.setItem(CHAT_LEAD_DRAFT_KEY, JSON.stringify(lead));
      setLeadReady(true);
      setLeadFormOpen(false);
      setError('');
    } catch {
      setError('This browser could not prepare a draft. You can enter the details directly on the campaign enquiry form.');
    }
  };

  const clearConversation = () => {
    try {
      sessionStorage.removeItem(CHAT_HISTORY_KEY);
      sessionStorage.removeItem(CHAT_LEAD_DRAFT_KEY);
    } catch { /* Reset the in-memory conversation even when storage is unavailable. */ }
    setMessages([welcome]); setLead(emptyLead); setLeadReady(false); setLeadFormOpen(false);
    setCanShareLead(false); setError('');
  };

  const updateLead = (field: keyof CampaignLeadDraft, value: string) => setLead(current => ({ ...current, [field]: value }));

  return (
    <>
      {open && (
        <section id="clipping-rewards-chat-panel" className={`chat-panel${legalPage ? ' chat-panel-legal' : ''}`} role="dialog" aria-modal="false" aria-label="Clipping Rewards AI client guidance">
          <header className="chat-head">
            <span className="chat-avatar" aria-hidden="true">CR</span>
            <div className="chat-title"><b>Clipping Rewards</b><small>AI client guidance</small></div>
            <button className="chat-clear" type="button" onClick={clearConversation} aria-label="Clear this session’s chat and lead draft" title="Clear chat"><Eraser size={16} /></button>
            <button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={19} /></button>
          </header>

          <div className="chat-body" ref={bodyRef} role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map(item => (
              <article key={item.id} className={`chat-message ${item.role}`}>
                <p className="bubble">{item.text}</p>
                {item.at > 0 && <time dateTime={new Date(item.at).toISOString()}>{timeLabel(item.at)}</time>}
              </article>
            ))}

            {messages.length === 1 && !leadFormOpen && (
              <div className="chat-suggestions" aria-label="Suggested questions">
                {suggestions.map(suggestion => <button key={suggestion} type="button" disabled={isTyping} onClick={() => void send(suggestion)}>{suggestion}<ArrowUpRight size={13} /></button>)}
              </div>
            )}

            {isTyping && <div className="chat-typing" role="status" aria-label="Assistant is typing"><span /><span /><span /></div>}

            {canShareLead && !leadReady && !leadFormOpen && (
              <button className="chat-lead-trigger" type="button" onClick={() => setLeadFormOpen(true)}>Share campaign details <ArrowRight size={14} /></button>
            )}

            {leadFormOpen && (
              <form className="chat-lead-form" onSubmit={saveLeadDraft}>
                <div><b>Prepare your campaign enquiry</b><button type="button" onClick={() => setLeadFormOpen(false)} aria-label="Close campaign details"><X size={15} /></button></div>
                <p>These details stay in this browser session. Nothing is sent until you review and submit the campaign form.</p>
                <label>Your name<input required maxLength={120} autoComplete="name" value={lead.name} onChange={event => updateLead('name', event.target.value)} /></label>
                <label>Email address<input required type="email" maxLength={254} autoComplete="email" value={lead.email} onChange={event => updateLead('email', event.target.value)} /></label>
                <label>Company or brand<input required maxLength={160} autoComplete="organization" value={lead.brand} onChange={event => updateLead('brand', event.target.value)} /></label>
                <label>Campaign requirements<textarea required rows={3} maxLength={1500} value={lead.description} onChange={event => updateLead('description', event.target.value)} /></label>
                <label>Platform<select required value={lead.platform} onChange={event => updateLead('platform', event.target.value)}><option value="" disabled>Select a platform</option>{platforms.map(item => <option key={item}>{item}</option>)}</select></label>
                <label>Estimated budget<input required maxLength={120} placeholder="Amount and currency" value={lead.budget} onChange={event => updateLead('budget', event.target.value)} /></label>
                <label>Preferred timeline<select required value={lead.timeline} onChange={event => updateLead('timeline', event.target.value)}><option value="" disabled>Select a timeline</option>{timelines.map(item => <option key={item}>{item}</option>)}</select></label>
                <label>What should the campaign achieve?<input required maxLength={120} value={lead.objective} onChange={event => updateLead('objective', event.target.value)} /></label>
                <button className="chat-lead-submit" type="submit">Prepare enquiry draft <ArrowRight size={14} /></button>
              </form>
            )}

            {leadReady && (
              <div className="chat-lead-ready" role="status">
                <span><Check size={15} /> Draft ready in this browser</span>
                <p>Your details have not been sent to the team. Review them on the campaign form, accept its privacy notice, and submit to contact Clipping Rewards.</p>
                <Link href="/contact?fromChat=1" onClick={() => setOpen(false)}>Review and submit enquiry <ArrowRight size={14} /></Link>
              </div>
            )}

            {error && <div className="chat-error" role="alert">{error} <Link href="/contact" onClick={() => setOpen(false)}>Open campaign form</Link><a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'clippigreward@gmail.com'}`}>Email the team</a></div>}
          </div>

          <form className="chat-form" onSubmit={submitMessage}>
            <textarea ref={inputRef} value={message} onChange={event => setMessage(event.target.value.slice(0, 1200))} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} placeholder="Ask about a campaign…" aria-label="Your message to the AI assistant" maxLength={1200} rows={1} disabled={isTyping} />
            <button aria-label="Send message" type="submit" disabled={isTyping || !message.trim()}><Send size={16} /></button>
          </form>

          <footer className="chat-foot">
            <p>Messages go to the configured AI provider for replies; this chat does not contact the team. Avoid confidential information. <Link href="/privacy">Privacy</Link></p>
            <div><BookLink className="chat-book">Book a consultation <ArrowUpRight size={12} /></BookLink><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link></div>
          </footer>
        </section>
      )}
      <button
        className={`chat-launch${open ? ' is-open' : ''}${legalPage ? ' chat-launch-legal' : ''}`}
        aria-label={open ? 'Close chat' : 'Open Clipping Rewards AI client guidance'}
        aria-expanded={open}
        aria-controls="clipping-rewards-chat-panel"
        onClick={() => setOpen(value => !value)}
      >
        {open ? <X size={19} /> : <><span className="chat-launch-mark">CR</span><span className="chat-launch-label">Ask our AI guide</span><span className="launch-ping" /></>}
      </button>
    </>
  );
}
