import type { Metadata } from 'next';
import BookingClient from './BookingClient';

export const metadata: Metadata = {
  title: 'Book a Consultation | Clipping Rewards',
  description: 'Choose a time to discuss your short-form content campaign with Clipping Rewards.',
  alternates: { canonical: '/book' },
  openGraph: { url: '/book', title: 'Book a Consultation | Clipping Rewards', description: 'Choose a time to discuss your campaign goals and content.' },
};

export default function BookingPage() {
  return <BookingClient />;
}
