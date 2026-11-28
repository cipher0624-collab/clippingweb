import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Copyright and Content Authorization Draft | Clipping Rewards',
  description: 'Draft content-rights and takedown process for Clipping Rewards campaigns.',
  alternates: { canonical: '/content-authorization' },
};

const sections: LegalSection[] = [
  { heading: 'Client authorization', paragraphs: ['Before a campaign starts, the client must own or have permission to use and authorize the editing, reproduction, and distribution of every supplied video, audio track, photograph, logo, name, performance, and other material. This includes any music, third-party footage, artwork, talent releases, and brand assets in the content.'] },
  { heading: 'Written campaign permission', paragraphs: ['Campaign distribution requires written authorization that identifies the content, approved edits, platforms or accounts, campaign period, and permitted uses. A general enquiry or file upload alone is not authorization to publish. The campaign agreement should record any limits or expiry date.'] },
  { heading: 'Our review and removal rights', paragraphs: ['We do not knowingly distribute content that is unauthorized. We may ask for proof of permission, reject content that presents a rights or platform-policy risk, pause publication, or remove campaign content while a concern is reviewed.'] },
  { heading: 'Copyright or rights complaint', paragraphs: ['Send a complaint to clippigreward@gmail.com with the work you believe is affected, the location or campaign reference, your relationship to the rights holder, a way to contact you, and a good-faith explanation of the concern. Include only information needed to assess the request. We will acknowledge it, review it promptly, and may temporarily pause distribution while we investigate.'] },
  { heading: 'Counter-information and resolution', paragraphs: ['If you believe content was paused or removed in error, reply with the campaign reference and evidence of authorization. We may restore content only when the issue is resolved and the relevant permissions and platform rules permit it. This draft does not replace any statutory notice or process that applies to a particular complaint.'] },
];

export default function ContentAuthorizationPage() {
  return <LegalPage title="Copyright and Content Authorization Policy" intro="This draft explains the permissions expected before client content is edited or distributed and how rights concerns can be raised." sections={sections} />;
}
