'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const SCENES = [
  { step: '01', label: 'YOUR CONTENT', line: 'It starts with what you’ve already made.' },
  { step: '02', label: 'THE MOMENT', line: 'We find the part worth clipping.' },
  { step: '03', label: 'THE CLIP', line: '16:9 becomes 9:16.' },
  { step: '04', label: 'DISTRIBUTION', line: 'One clip. Many clippers. Every feed.' },
  { step: '05', label: 'REACH', line: 'More ways for people to discover you.' },
];

const KEY = 'cr-intro-seen-v1';
const SCENE_MS = 1250;
const EXIT_MS = 700;

const WAVE = Array.from({ length: 42 }, (_, i) => 14 + Math.round(Math.abs(Math.sin(i * 1.31)) * 72));
const CLIP_WAVE = Array.from({ length: 14 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7)) * 64));
const NODES = [
  { mark: 't', title: 'Post' },
  { mark: '◎', title: 'Reel' },
  { mark: '▶', title: 'Short' },
  { mark: 't', title: 'Post' },
  { mark: '◎', title: 'Reel' },
  { mark: '▶', title: 'Short' },
];

export default function IntroSequence() {
  const [active, setActive] = useState(true);
  const [scene, setScene] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<number[]>([]);
  const leavingRef = useRef(false);

  const finish = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    try { sessionStorage.setItem(KEY, '1'); } catch { /* storage can be blocked */ }
    setLeaving(true);
    timers.current.push(window.setTimeout(() => {
      document.documentElement.dataset.intro = 'seen';
      document.documentElement.classList.remove('intro-lock');
      setActive(false);
    }, EXIT_MS));
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.intro === 'seen') {
      setActive(false);
      document.documentElement.classList.remove('intro-lock');
      return;
    }

    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch { seen = false; }
    if (seen) {
      document.documentElement.dataset.intro = 'seen';
      setActive(false);
      document.documentElement.classList.remove('intro-lock');
      return;
    }

    document.documentElement.classList.add('intro-lock');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = reduced ? 900 : SCENE_MS;

    SCENES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setScene(i), i * step));
    });
    timers.current.push(window.setTimeout(finish, SCENES.length * step));

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      document.documentElement.classList.remove('intro-lock');
    };
  }, [finish]);

  if (!active) return null;

  return (
    <div
      className="intro"
      data-scene={scene}
      data-leaving={leaving ? 'true' : 'false'}
      role="dialog"
      aria-modal="true"
      aria-label="A short introduction to how Clipping Rewards works"
    >
      <div className="intro-bg" aria-hidden="true" />

      <div className="intro-frame">
        <div className="intro-top">
          <span className="intro-brand"><span className="intro-mark">CR</span> CLIPPING REWARDS</span>
          <span className="intro-tag">CONTENT → DISTRIBUTION</span>
        </div>

        <div className="intro-stage" aria-hidden="true">
          <div className="is-source">
            <div className="is-source-head"><span><i className="is-rec" />LONG-FORM</span><span>42:16</span></div>
            <div className="is-frame">
              <div className="is-grid" />
              <div className="is-wave">{WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
              <span className="is-play" />
              <span className="is-hot" />
              <div className="is-track"><i /><i /><i /><i className="hot" /><i /><i /><i className="hot" /><i /></div>
            </div>
            <div className="is-source-foot">
              <span>PODCAST · INTERVIEW · LIVESTREAM</span>
              <span className="is-moment">HIGH-POTENTIAL MOMENT</span>
            </div>
          </div>

          <div className="is-clip">
            <span className="is-clip-time">00:38</span>
            <span className="is-clip-play" />
            <div className="is-clip-wave">{CLIP_WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            <div className="is-clip-bar"><i /></div>
            <p>“...and that changed everything.”</p>
          </div>

          <div className="is-net">
            {NODES.map((node, i) => (
              <div className="is-node" key={i} style={{ ['--a' as string]: `${-90 + i * 60}deg` }}>
                <span className="is-post"><i>{node.mark}</i></span>
                <span className="is-dot" />
              </div>
            ))}
          </div>

          <div className="is-rings"><i /><i /><i /></div>
        </div>

        <div className="intro-copy" aria-live="polite">
          <span className="intro-step">{SCENES[scene].step} / 05</span>
          <div className="intro-lines">
            {SCENES.map((item, index) => (
              <div key={item.label} className={index === scene ? 'on' : ''}>
                <b>{item.label}</b>
                <span>{item.line}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="intro-bottom">
          <div className="intro-track" aria-hidden="true">
            {SCENES.map((item, index) => <i key={item.step} className={index <= scene ? 'on' : ''} />)}
          </div>
          <button type="button" className="intro-skip" onClick={finish}>
            Skip intro <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
