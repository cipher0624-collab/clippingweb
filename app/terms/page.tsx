import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions Draft | Clipping Rewards',
  description: 'Draft service terms for Clipping Rewards campaign enquiries and short-form content services.',
  alternates: { canonical: '/terms' },
};

const sections: LegalSection[] = [
  { heading: 'Website use', paragraphs: ['You may use this website to learn about Clipping Rewards and submit genuine service enquiries. Do not use it to send unlawful, misleading, abusive, malicious, or unauthorized material, interfere with site operation, or attempt to access systems or data without permission.'] },
  { heading: 'Service scope and written approval', paragraphs: ['Services may include campaign planning and coordination, short-form editing and repurposing, and distribution through participating creators or accounts, depending on the agreed campaign. A written proposal or campaign agreement will define the actual deliverables, platforms, schedule, approvals, fees, payment dates, and reporting or delivery documentation before work begins. A website enquiry or consultation is not itself a campaign agreement.'] },
  { heading: 'Client responsibilities and campaign approvals', bullets: ['Provide accurate campaign information and timely feedback.', 'Supply content and instructions you are authorized to use and distribute.', 'Review and approve the final content, captions, claims, and campaign plan before publication.', 'Tell us promptly about restrictions, rights concerns, or platform requirements relevant to your content.'] },
  { heading: 'Fees, payment, and cancellation', paragraphs: ['Fees, taxes, payment milestones, and any third-party costs will be stated in the written campaign agreement. We will not treat an enquiry as authorization to spend money or start paid distribution. Cancellation and refund requests are handled under the Refund and Cancellation Policy draft and any specific terms agreed in writing.'] },
  { heading: 'Platforms and results', paragraphs: ['Social platforms are independent services and control their own algorithms, policies, moderation, availability, and distribution. Content may be delayed, restricted, removed, or receive different levels of reach. Views, followers, engagement, virality, leads, and sales are not guaranteed unless an individual written campaign agreement expressly defines a measurable commitment.'] },
  { heading: 'Content rights and intellectual property', paragraphs: ['You retain rights to materials you own. You grant only the limited permission needed for us and the participating campaign accounts to edit, reproduce, publish, and distribute supplied materials for the approved campaign. The campaign agreement should state the permission scope and duration. Our pre-existing tools, templates, and methods remain ours; final deliverable ownership or licensing terms must be specified in writing. See the Copyright and Content Authorization Policy draft.'] },
  { heading: 'Prohibited content and suspension', paragraphs: ['We may pause, reject, or remove content if we reasonably believe it is unauthorized, unlawful, deceptive, harmful, or inconsistent with platform rules or the written campaign scope. We may pause campaign work while a rights or safety concern is reviewed.'] },
  { heading: 'Liability', paragraphs: ['To the extent permitted by applicable law, a party’s liability for a claim arising from a campaign should be limited to the fees paid or payable for that campaign. Nothing in this draft excludes liability or a remedy that cannot lawfully be excluded. The proposed cap and any exceptions require legal review and may be replaced by terms expressly agreed in a campaign agreement.'] },
  { heading: 'Disputes and changes', paragraphs: ['If a concern arises, send a written notice describing the issue to clippigreward@gmail.com. The parties should first try in good faith to resolve it through discussion. Any formal dispute process, governing law, or court venue must be confirmed in the approved terms or campaign agreement after legal review; nothing here removes mandatory rights under applicable law. We may revise these website terms; the final publication version should state its effective date and how changes will be communicated.'] },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" intro="These draft terms describe the intended website and service framework. Campaign-specific scope, commercial terms, and enforceable legal language require approval before publication or use." sections={sections} />;
}
