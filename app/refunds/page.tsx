import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Refund and Cancellation Policy Draft | Clipping Rewards',
  description: 'Draft cancellation and refund process for Clipping Rewards campaigns.',
  alternates: { canonical: '/refunds' },
};

const sections: LegalSection[] = [
  { heading: 'How to request cancellation', paragraphs: ['Send a cancellation request to clippigreward@gmail.com with your name, campaign or invoice reference, and requested cancellation date. We will acknowledge the request within 3 business days. These proposed timeframes are part of this draft and need owner approval before publication.'] },
  { heading: 'Before campaign work begins', paragraphs: ['If you cancel before work begins, payments will be returned, less only non-recoverable third-party costs that were disclosed to you in advance and that you approved in writing. If no such costs apply, the advance payment should be refunded in full.'] },
  { heading: 'After work has begun', paragraphs: ['If work has started, you will be charged for work completed through the effective cancellation date and any non-recoverable third-party costs that were disclosed and approved in writing. Any unused advance after those amounts are assessed will be refunded. We will provide a written breakdown on request.'] },
  { heading: 'Completed work and third-party costs', paragraphs: ['Fees for deliverables already completed and accepted are not ordinarily refundable, subject to the written campaign agreement and applicable law. Third-party costs are not deducted unless they were identified before commitment and approved by you. A campaign agreement may provide more specific treatment for booked creator, media, or platform costs.'] },
  { heading: 'Review and payment timeline', paragraphs: ['We aim to assess a complete cancellation request and send a written decision within 10 business days. If a refund is approved, we aim to initiate it within 10 business days after the decision, using the original payment method where available. Payment-provider or bank processing may add time. Contact us if the refund does not appear after the provider’s stated processing period. These proposed periods require approval before publication.'] },
  { heading: 'Changes to a campaign', paragraphs: ['If the scope changes, we will confirm any fee, schedule, or deliverable adjustment in writing before continuing with the changed work. If we cannot agree on a change, either party may request cancellation under the approach above and the signed campaign agreement.'] },
];

export default function RefundsPage() {
  return <LegalPage title="Refund and Cancellation Policy" intro="This draft sets out a fair cancellation assessment based on completed work and disclosed, approved costs. The proposed response and refund timelines require owner and legal review." sections={sections} />;
}
