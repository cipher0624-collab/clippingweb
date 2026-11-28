import type { Metadata } from 'next';
import './globals.css';
import Analytics from './analytics';
import Motion from './motion';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://clippingrewards.in'),
  title: 'Clipping Rewards | Short-Form Content & Clipping Agency',
  description: 'Turn podcasts, interviews, livestreams and long-form content into short-form videos built for TikTok, Instagram Reels and YouTube Shorts.',
  openGraph: { title: 'Clipping Rewards', description: 'Long-form stories. Short-form reach.', type: 'website', images: ['/creator-studio-crop.png'] },
  twitter: { card: 'summary_large_image', title: 'Clipping Rewards', description: 'Short-form content, built from your best long-form moments.' },
  icons: { icon: '/logo.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          // Sets the intro state before first paint so returning visitors never see a flash of it.
          dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('cr-intro-seen-v1')==='1'){document.documentElement.dataset.intro='seen'}else{document.documentElement.classList.add('intro-lock')}}catch(e){document.documentElement.classList.add('intro-lock')}" }}
        />
        <noscript>
          <style>{'.intro{display:none!important}html.intro-lock{overflow:auto!important}'}</style>
        </noscript>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}<Motion /><Analytics /></body>
    </html>
  );
}
