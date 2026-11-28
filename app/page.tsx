import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: 'Clipping Rewards | Short-Form Content & Clipping Agency',
  description: 'Plan short-form campaigns, repurpose long-form content, and coordinate distribution across TikTok, Instagram Reels, and YouTube Shorts.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: 'Clipping Rewards | Short-Form Content & Clipping Agency', description: 'Plan short-form campaigns and coordinate distribution across supported social platforms.' },
};

export default function HomePage() {
  return <HomePageClient />;
}
