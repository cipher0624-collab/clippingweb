import Link from 'next/link';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ChatWidget from './ChatWidget';

export type LegalSection = { heading: string; paragraphs?: string[]; bullets?: string[] };

export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <div className="container legal-content">
          <Link className="legal-back" href="/">← Clipping Rewards</Link>
          <p className="draft-notice"><b>DRAFT — REVIEW REQUIRED</b><span>This page is a working draft for owner and legal review. It is not a final policy and must be approved before publication.</span></p>
          <div className="eyebrow"><span className="eyebrow-line" />CLIPPING REWARDS · INDIA</div>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          {sections.map(section => (
            <section className="legal-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <section className="legal-section legal-contact">
            <h2>Contact</h2>
            <p>Clipping Rewards is the service brand operating from Karnataka, India. The operator’s verified legal name and legal structure should be added to the approved publication copy.</p>
            <p><a href="mailto:clippigreward@gmail.com">clippigreward@gmail.com</a> · <Link href="/contact">Contact form</Link></p>
          </section>
        </div>
      </main>
      <SiteFooter />
      <ChatWidget legalPage />
    </>
  );
}
