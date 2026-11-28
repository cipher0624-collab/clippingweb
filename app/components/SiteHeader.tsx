'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BookLink from './BookLink';
import Logo from './Logo';

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#process' },
  { label: 'Results', href: '/#results' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header ${open ? 'menu-open' : ''}`}>
      <div className="header-inner">
        <Logo onClick={() => setOpen(false)} />
        <nav className={`nav-links ${open ? 'show' : ''}`} aria-label="Main navigation">
          {links.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <div className="nav-panel-cta"><BookLink /></div>
          <div className="nav-panel-foot">
            <span>SHORT-FORM CONTENT STUDIO</span>
            <span>TikTok · Reels · Shorts</span>
          </div>
        </nav>
        <div className="header-actions">
          <BookLink className="button button-pink header-cta" />
          <button
            className="menu-toggle"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
