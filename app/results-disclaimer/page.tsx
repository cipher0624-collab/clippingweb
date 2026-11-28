import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Campaign Results Disclaimer Draft | Clipping Rewards',
  description: 'Draft explanation of platform dependency and campaign reporting for Clipping Rewards.',
  alternates: { canonical: '/results-disclaimer' },
};

const sections: LegalSection[] = [
  { heading: 'Platform dependency', paragraphs: ['TikTok, Instagram, YouTube, and other platforms independently control their algorithms, eligibility, moderation, account access, and content distribution. A platform may change its policies or systems, restrict or remove content, delay publication, or suspend an account.'] },
  { heading: 'No guaranteed audience outcome', paragraphs: ['Campaign reach, views, watch time, engagement, followers, virality, leads, and sales depend on content quality, audience behaviour, platform algorithms, account status, timing, competition, and other factors outside our control. None is guaranteed unless a specific written campaign agreement expressly states a measurable commitment and its conditions.'] },
  { heading: 'Deliverables and reporting', paragraphs: ['Campaign delivery is assessed against the specific deliverables agreed in writing, such as approved edits, publishing coordination, campaign period, or reporting materials. Any reporting method, platform data access, measurement window, and delivery evidence should be defined in the campaign agreement. A report describes available data; it does not itself guarantee a result.'] },
  { heading: 'What to expect', paragraphs: ['Before work begins, clients should receive a written scope that identifies the planned work, assumptions, dependencies, and any measurable commitments. If a platform action prevents or materially delays delivery, the parties should discuss the available options under the written campaign agreement.'] },
];

export default function ResultsDisclaimerPage() {
  return <LegalPage title="Campaign Results Disclaimer" intro="This draft explains how Clipping Rewards describes platform-dependent outcomes and measures agreed campaign delivery." sections={sections} />;
}
