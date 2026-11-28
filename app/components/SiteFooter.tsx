import { ArrowUpRight, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { socialLinks } from '../lib/social';
import BookLink from './BookLink';
import Logo from './Logo';
import PrivacyChoicesLink from './PrivacyChoicesLink';

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'clippigreward@gmail.com';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo />
          <p>Short-form content, shaped from the stories you’ve already told.</p>
          <span className="footer-mark">CR<span>®</span></span>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <span>EXPLORE</span>
            <a href="/#services">Services</a>
            <a href="/#process">How it works</a>
            <a href="/#results">Results</a>
            <a href="/#about">About Us</a>
            <a href="/#faq">FAQ</a>
            <a href="/contact">Contact</a>
          </div>
          <div className="footer-col">
            <span>GET IN TOUCH</span>
            <BookLink className="footer-book">Book a call</BookLink>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="footer-col footer-legal">
            <span>POLICIES · DRAFTS</span>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms and Conditions</a>
            <a href="/refunds">Refunds and Cancellations</a>
            <a href="/content-authorization">Copyright and Content</a>
            <a href="/results-disclaimer">Campaign Results Disclaimer</a>
          </div>
          <div className="footer-col footer-social">
            <span>FOLLOW THE SYSTEM</span>
            <p>Campaigns, clips &amp; community.</p>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> Follow us on Instagram <ArrowUpRight size={12} /></a>
            <a href={socialLinks.youtube} target="_blank" rel="noreferrer"><Youtube size={15} /> Watch us on YouTube <ArrowUpRight size={12} /></a>
            <a href={socialLinks.discord} target="_blank" rel="noreferrer"><MessageCircle size={15} /> Join our Discord <ArrowUpRight size={12} /></a>
            <a href={socialLinks.whop} target="_blank" rel="noreferrer"><span className="whop-mark">W</span> Join us on Whop <ArrowUpRight size={12} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} CLIPPING REWARDS. ALL RIGHTS RESERVED.</span>
        <div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><PrivacyChoicesLink /></div>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
