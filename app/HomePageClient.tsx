'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import BookLink from './components/BookLink';
import ChatWidget from './components/ChatWidget';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import HowItWorks from './components/HowItWorks';
import IntroStory from './components/IntroStory';

const services = [
  { n: '01', title: 'Short-form editing', body: 'We turn your long-form footage into sharp, polished videos designed for the way people watch today.', tag: 'EDITING' },
  { n: '02', title: 'Content repurposing', body: 'Get more mileage from every podcast, interview, livestream, and video you’ve already made.', tag: 'STRATEGY' },
  { n: '03', title: 'Clipping campaigns', body: 'Build a consistent rhythm of clips around your content, voice, and campaign goals.', tag: 'CAMPAIGNS' },
  { n: '04', title: 'Creator distribution', body: 'Where it fits, a clipping community can help put your best moments in front of more audiences.', tag: 'DISTRIBUTION' },
];

const faqs = [
  ['What is clipping?', 'Clipping is the process of finding compelling moments in longer videos and shaping them into short, standalone pieces for social platforms.'],
  ['What type of content can you work with?', 'Podcasts, interviews, livestreams, YouTube videos, music content, and other long-form footage are all good starting points.'],
  ['Which platforms do you create content for?', 'We create short-form videos for TikTok, Instagram Reels, and YouTube Shorts.'],
  ['Do you edit existing footage?', 'Yes. We can work from existing long-form footage and identify moments that suit short-form formats.'],
  ['How does a clipping campaign work?', 'We align on your goals and content, identify strong moments, edit clips, and discuss publishing or distribution options for the campaign.'],
  ['How do I get started?', 'Book a call and tell us about your content, channels, and what you want to accomplish.'],
  ['How does pricing work?', 'Pricing depends on the scope of the campaign. Book a call and we’ll discuss a setup that fits your content.'],
  ['How long does a campaign take?', 'Timing depends on the content and scope. We’ll outline an approach together on a call.'],
];

const SOURCE_WAVE = Array.from({ length: 34 }, (_, i) => 18 + Math.round(Math.abs(Math.sin(i * 1.7)) * 62));
const HERO_BARS = Array.from({ length: 12 }, (_, i) => 20 + Math.round(Math.abs(Math.sin(i * 1.9)) * 66));

export default function Home() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <main id="home">
      <IntroStory />
      <SiteHeader />

      {/* HERO */}
      <section className="hero">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" />CLIPPING REWARDS — CONTENT DISTRIBUTION</div>
            <h1>Turn your content<br />into a distribution<br /><em>engine.</em></h1>
            <p className="hero-lede">
              We turn podcasts, interviews, livestreams and long-form videos into high-potential
              short-form clips — then put those clips in front of new audiences through a
              community of clippers.
            </p>
            <div className="hero-actions">
              <BookLink />
              <a className="button button-ghost" href="#process">See how it works <ArrowDown size={15} /></a>
            </div>
            <div className="hero-platforms">
              <span>DISTRIBUTED ON</span><b>TikTok</b><i /><b>Instagram Reels</b><i /><b>YouTube Shorts</b>
            </div>
          </div>

          <div
            className="hero-system"
            role="img"
            aria-label="One long-form video is cut into several vertical clips, which are distributed across TikTok, Instagram Reels and YouTube Shorts."
          >
            <div className="hs-head">
              <span><i className="hs-dot" />THE SYSTEM</span>
              <span>SOURCE → CLIPS → FEEDS</span>
            </div>

            <div className="hs-source">
              <span className="hs-badge">LONG-FORM SOURCE</span>
              <div className="hs-frame">
                <Image className="hs-footage" src="/creator-studio-crop.png" alt="Creator recording a podcast in a studio" fill priority sizes="(max-width: 1000px) 92vw, 48vw" />
                <div className="hs-frame-grid" />
                <div className="hs-wave">
                  {SOURCE_WAVE.map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}
                </div>
                <span className="hs-play" />
                <span className="hs-time">00:00 / 42:16</span>
                <div className="hs-track">
                  <i /><i /><i className="hot" /><i /><i className="hot" /><i />
                </div>
              </div>
            </div>

            <svg className="hs-branch" viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">
              <path d="M150 0 V10" />
              <path d="M150 10 C150 22 46 16 20 34" />
              <path d="M150 10 V34" />
              <path d="M150 10 C150 22 254 16 280 34" />
            </svg>

            <div className="hs-clips">
              {[{ mark: 't', label: 'TIKTOK' }, { mark: '◎', label: 'REELS' }, { mark: '▶', label: 'SHORTS' }].map((clip, i) => (
                <article className="hs-clip" key={clip.label} style={{ '--d': `${i * 90}ms` } as CSSProperties}>
                  <Image className="hs-clip-footage" src="/creator-studio-crop.png" alt="" fill sizes="(max-width: 1000px) 24vw, 14vw" />
                  <div className="hs-clip-top">
                    <span className="hs-clip-mark">{clip.mark}</span>
                    <span>0{i + 1}</span>
                  </div>
                  <div className="hs-clip-wave">
                    {HERO_BARS.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
                  </div>
                  <div className="hs-clip-foot">
                    <span className="hs-clip-play" />
                    <small>{clip.label}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="container hero-band">
          <span>01 — THE SYSTEM</span>
          <div className="hero-band-flow">
            <b>ONE SOURCE</b><i /><b>MANY CLIPS</b><i /><b>EVERY FEED</b>
          </div>
          <span className="hero-band-note">CREATOR-LED DISTRIBUTION</span>
        </div>
      </section>

      <HowItWorks />

      {/* WHY IT WORKS */}
      <section className="why reveal">
        <div className="container why-inner">
          <div className="why-head">
            <div className="eyebrow"><span className="eyebrow-line" />WHY IT WORKS</div>
            <h2>Your content shouldn’t<br />depend on <em>one audience.</em></h2>
          </div>
          <div className="why-flow" aria-hidden="true">
            <div className="wf-col">
              <div className="wf-frame"><div className="wf-source-visual" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div></div>
              <b>ONE UPLOAD</b>
              <small>Long-form</small>
            </div>
            <div className="wf-col wf-col-many">
              <div className="wf-clips">{Array.from({ length: 6 }, (_, index) => <i key={index} />)}</div>
              <b>MANY CLIPS</b>
              <small>Short-form</small>
            </div>
            <div className="wf-col wf-col-aud">
              <div className="wf-dots">{Array.from({ length: 15 }, (_, index) => <i key={index} />)}</div>
              <b>MORE WAYS IN</b>
              <small>New audiences</small>
            </div>
          </div>
          <p className="why-note">
            One upload is one feed. Clips give the same material many entry points — different
            moments, different formats, different audiences.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services reveal" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" />WHAT WE DO</div>
              <h2>The work behind<br /><em>the reach.</em></h2>
            </div>
            <p className="section-lede">Start with one piece of content or the full system — the goal is the same: more of your best moments, in more places.</p>
          </div>
          <div className="service-list reveal-stagger">
            {services.map(service => (
              <article className="service-row" key={service.n}>
                <span className="service-num">{service.n}</span>
                <div className="service-main">
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </div>
                <span className="service-tag">{service.tag}</span>
                <ArrowUpRight className="service-arrow" size={20} />
              </article>
            ))}
          </div>
          <aside className="campaign-transparency">
            <b>CAMPAIGN SCOPE AND RESULTS</b>
            <p>Campaigns may include planning, coordination, distribution through participating creators or accounts, and reporting or delivery documentation when included in the written scope. Reach, engagement, and sales depend on content, platform algorithms, audience behaviour, and other factors; none is guaranteed unless a specific written campaign agreement expressly says so.</p>
          </aside>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="case reveal" id="results">
        <div className="container">
          <div className="case-top">
            <div className="eyebrow"><span className="eyebrow-line" />PROOF OF WORK <i>/</i> CLIENT CAMPAIGN</div>
            <span className="case-index">CASE STUDY&nbsp;&nbsp;/&nbsp;&nbsp;001</span>
          </div>

          <div className="case-intro">
            <h2>We’ve already done this<br />with <em>real creators.</em></h2>
            <p>Same model: a long-form source, selected moments, short-form clips, and distribution to new audiences.</p>
          </div>

          <div className="case-grid">
            <figure className="case-media">
              <Image src="/tiffany-queen.jpg" alt="Tiffany Queen in a black hat and feathered outfit" fill sizes="(max-width: 1000px) 92vw, 43vw" />
              <figcaption><span>CAMPAIGN PORTRAIT</span><span>01 / 01</span></figcaption>
            </figure>

            <div className="case-body">
              <div className="client-chip">
                <Image src="/tiffany-queen.jpg" alt="" width={42} height={42} />
                <div><small>CLIENT · POP ARTIST</small><b>Tiffany Queen</b></div>
              </div>
              <span className="case-type">POP ARTIST <i>×</i> CLIPPING REWARDS</span>
              <h3 className="case-title">Campaign <em>snapshot.</em></h3>
              <p>A short-form campaign shaped around Tiffany’s music and personality. This preview describes the creative and distribution approach without publishing performance figures.</p>
              <a className="text-link" href="/contact">Ask about a campaign <ArrowRight size={15} /></a>

              <div className="case-meta">
                <div><span>CONTENT</span><b>Music + moments</b></div>
                <div><span>FORMAT</span><b>Short-form video</b></div>
                <div><span>DISTRIBUTION</span><b>TikTok · Reels · Shorts</b></div>
              </div>
              <div className="case-outcome"><span>PUBLIC RESULTS</span><b>No performance figures listed</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about reveal-stagger" id="about">
        <div className="container about-inner">
          <div className="about-mark">CR<span>®</span></div>
          <div className="about-body">
            <div className="eyebrow"><span className="eyebrow-line" />A LITTLE ABOUT US</div>
            <h2>Keep the story.<br /><em>Change the format.</em></h2>
          </div>
          <p>Clipping Rewards helps creators, artists, and brands get more from the long-form content they’ve already made. We make short-form editing, repurposing, and distribution easier to put into motion.</p>
          <span className="about-note">OPERATING FROM<br />KARNATAKA, INDIA</span>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq reveal" id="faq">
        <div className="container faq-inner">
          <div className="faq-head">
            <div className="eyebrow"><span className="eyebrow-line" />GOOD TO KNOW</div>
            <h2>Questions,<br /><em>answered.</em></h2>
            <p>Something else on your mind?<br /><BookLink className="inline-book">Talk it through with us</BookLink></p>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <article className={`faq-item ${faqOpen === index ? 'expanded' : ''}`} key={question}>
                <button aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? null : index)}>
                  <span className="faq-number">0{index + 1}</span>
                  <b>{question}</b>
                  <ChevronDown size={17} />
                </button>
                {faqOpen === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta reveal" id="contact">
        <div className="cta-atmosphere" aria-hidden="true" />
        <div className="container cta-inner">
          <div className="eyebrow"><span className="eyebrow-line" />YOUR NEXT MOVE</div>
          <h2>Your content already exists.<br /><em>Now put it to work.</em></h2>
          <p>Tell us what you’ve already made. We’ll show you what the system could do with it.</p>
          <div className="cta-actions">
            <a className="button button-pink" href="/contact">Start a Campaign <ArrowRight size={15} /></a>
            <a className="button button-ghost" href="/book">Book a Consultation <ArrowRight size={15} /></a>
          </div>
          <span className="cta-note"><a href="mailto:clippigreward@gmail.com">clippigreward@gmail.com</a> · Karnataka, India</span>
        </div>
      </section>

      <SiteFooter />
      <ChatWidget />
    </main>
  );
}
