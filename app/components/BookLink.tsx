'use client';

import { ArrowUpRight } from 'lucide-react';

export default function BookLink({ children = 'Book a call', className = 'button button-pink' }: { children?: React.ReactNode; className?: string }) {
  return (
    <a
      className={className}
      href="/book"
      onClick={() => { if (typeof window !== 'undefined') window.dispatchEvent(new Event('booking-click')); }}
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
