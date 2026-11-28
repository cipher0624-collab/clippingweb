'use client';

export default function PrivacyChoicesLink() {
  return <button type="button" className="cookie-choice-link" onClick={() => window.dispatchEvent(new Event('open-privacy-choices'))}>Cookie choices</button>;
}
