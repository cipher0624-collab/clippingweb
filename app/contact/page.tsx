import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ChatWidget from '../components/ChatWidget';
import CampaignInquiryForm from './CampaignInquiryForm';

export const metadata: Metadata = {
  title: 'Start a Campaign | Clipping Rewards',
  description: 'Share your campaign objective, platforms, budget, and timeline with Clipping Rewards.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'Start a Campaign | Clipping Rewards', description: 'Share your campaign objective, platforms, budget, and timeline.' },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <div className="container">
          <div className="eyebrow"><span className="eyebrow-line" />START A CAMPAIGN</div>
          <div className="contact-intro">
            <h1>Let’s put your<br /><em>best moments to work.</em></h1>
            <p>Tell us what you make, who you want to reach, and what you have in mind. We’ll reply with questions or a practical next step.</p>
          </div>
          <div className="contact-layout">
            <aside className="contact-details">
              <h2>Talk to the team.</h2>
              <p>We’ll review the content, campaign objective, and scope together. Deliverables, fees, timeline, and reporting are confirmed in writing before work begins.</p>
              <a href="mailto:clippigreward@gmail.com"><Mail size={16} /> clippigreward@gmail.com <ArrowUpRight size={14} /></a>
              <span><MapPin size={16} /> Operating from Karnataka, India</span>
              <Link href="/book">Prefer to talk first? Book a consultation <ArrowUpRight size={14} /></Link>
              <small>Campaign reach and engagement depend on content, platform algorithms, audience behaviour, and other factors. We do not promise specific results unless the written campaign agreement expressly says so.</small>
            </aside>
            <CampaignInquiryForm />
          </div>
        </div>
      </main>
      <SiteFooter />
      <ChatWidget />
    </>
  );
}
