'use client';

/**
 * EXPERIMENT — intro story v3 (temporary).
 *
 * A literal, continuous explanation of the business: long-form source → moment found →
 * extracted → vertical clip → distributed to clippers → discovery → reach.
 *
 * This file is self-contained on purpose so the experiment can be undone without touching
 * anything else:
 *   1. app/page.tsx — swap <IntroStory /> back to <IntroSequence />.
 *   2. delete this file.
 *   3. app/globals.css — delete the "intro story (experiment)" block.
 * The original app/components/IntroSequence.tsx and its CSS are untouched.
 *
 * v3 changes (all scoped to this component + the CSS block):
 *   - 8 beats / 7 named chapters (two beats share "FIND THE HIGH-POTENTIAL MOMENT" so the
 *     extraction reads continuously instead of as separate slides).
 *   - Pacing roughly 1.6× slower (~17.5s) so each heading and supporting line can be read.
 *   - "01 / 10" counter and the 10-segment progress track are gone.
 *   - Descriptive copy sits in one fixed lower-left block, larger, with title + note hierarchy.
 *   - Distribution is now one Reel → a labelled Clipper 1–6 network (no random symbols,
 *     no circular ring of icons), with the Reel's copy visibly travelling to each clipper.
 *   - Discovery spreads posts + audience signals, which resolve into a rising reach chart.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

type Phase = 'source' | 'lift' | 'clip' | 'net' | 'spread' | 'chart';

const SCENES: { label: string; note: string; phase: Phase }[] = [
  {
    label: 'LONG-FORM CONTENT',
    note: 'Your existing content becomes the starting point.',
    phase: 'source',
  },
  {
    label: 'FIND THE HIGH-POTENTIAL MOMENT',
    note: 'We identify moments with strong short-form potential.',
    phase: 'source',
  },
  {
    label: 'FIND THE HIGH-POTENTIAL MOMENT',
    note: 'The strongest moment is pulled from the timeline.',
    phase: 'lift',
  },
  {
    label: 'EDIT + CAPTION',
    note: 'The selected moment becomes a polished short-form clip.',
    phase: 'clip',
  },
  {
    label: 'ONE REEL → MULTIPLE CLIPPERS',
    note: 'One finished Reel is supplied to every clipper.',
    phase: 'net',
  },
  {
    label: 'DISTRIBUTION',
    note: 'Our clipping community posts the content across social platforms.',
    phase: 'net',
  },
  {
    label: 'DISCOVERY',
    note: 'Your content reaches audiences beyond your existing following.',
    phase: 'spread',
  },
  {
    label: 'MORE REACH / VIEWS',
    note: 'More distribution creates more opportunities to be seen.',
    phase: 'chart',
  },
];

// Per-beat pacing in ms (~17.5s total). Beats hold long enough to read the heading and the
// supporting line before the next transition begins.
const STEP_MS = [2000, 2300, 1300, 2500, 3100, 2400, 2100, 2200];
const REDUCED_STEP_MS = 1400;
const EXIT_MS = 800;
const KEY = 'cr-intro-seen-v1';

// Source waveform (46 bars). Bars 26–33 are the high-potential section that lights up.
const BARS = 46;
const HOT_FROM = 26;
const HOT_TO = 33;

const SOURCE_WAVE = Array.from({ length: BARS }, (_, i) => {
  const inMoment = i >= HOT_FROM && i <= HOT_TO;
  return 16 + Math.round(Math.abs(Math.sin(i * 1.23 + 0.6)) * (inMoment ? 78 : 50));
});

const CLIP_WAVE = Array.from({ length: 18 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7)) * 62));
const MINI_WAVE = [46, 78, 58, 92, 64];
const CHART_BARS = [24, 36, 31, 50, 64, 79, 94];
const CHART_LINE = 'M 4 74 L 18 62 L 32 67 L 46 48 L 60 37 L 74 24 L 96 11';

// The Reel fans out to six clippers. Row centres are expressed as % of the stage so the
// SVG wires and the HTML rows share one coordinate space.
const CLIPPERS = [1, 2, 3, 4, 5, 6];
const WIRES = CLIPPERS.map((_, i) => {
  const y = 50 + (i - 2.5) * 13;
  return `M 31 50 C 38 50, 44 ${y}, 52 ${y}`;
});

// Audience signals for the discovery chapter.
const SIGNALS = [
  { x: 18, y: 26 },
  { x: 82, y: 22 },
  { x: 10, y: 58 },
  { x: 88, y: 60 },
  { x: 30, y: 82 },
  { x: 70, y: 84 },
  { x: 46, y: 14 },
  { x: 58, y: 90 },
];

const barStyle = (height: number, index: number) =>
  ({ height: `${height}%`, '--i': index } as CSSProperties);

const rowStyle = (index: number) => ({ '--i': index } as CSSProperties);

const wireStyle = (index: number) =>
  ({ '--i': index } as CSSProperties);

const signalStyle = (signal: { x: number; y: number }, index: number) =>
  ({ left: `${signal.x}%`, top: `${signal.y}%`, '--i': index } as CSSProperties);

export default function IntroStory() {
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
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage can be blocked */
    }
    setLeaving(true);
    timers.current.push(
      window.setTimeout(() => {
        document.documentElement.dataset.intro = 'seen';
        document.documentElement.classList.remove('intro-lock');
        setActive(false);
      }, EXIT_MS)
    );
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.intro === 'seen') {
      setActive(false);
      document.documentElement.classList.remove('intro-lock');
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {
      seen = false;
    }
    if (seen) {
      document.documentElement.dataset.intro = 'seen';
      setActive(false);
      document.documentElement.classList.remove('intro-lock');
      return;
    }

    document.documentElement.classList.add('intro-lock');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let at = 0;
    SCENES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setScene(i), at));
      at += reduced ? REDUCED_STEP_MS : STEP_MS[i];
    });
    timers.current.push(window.setTimeout(finish, at));

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      document.documentElement.classList.remove('intro-lock');
    };
  }, [finish]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, finish]);

  if (!active) return null;

  const current = SCENES[scene] ?? SCENES[0];

  return (
    <div
      className="intro"
      data-scene={scene}
      data-phase={current.phase}
      data-leaving={leaving ? 'true' : 'false'}
      data-hot={scene >= 1 ? '' : undefined}
      data-posts={scene >= 5 ? '' : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="A short introduction to how Clipping Rewards turns long-form content into distributed short-form clips"
    >
      <div className="intro-bg" aria-hidden="true" />

      <div className="intro-frame">
        <div className="intro-top">
          <span className="intro-brand">
            <span className="intro-mark">CR</span> CLIPPING REWARDS
          </span>
          <span className="intro-tag">CONTENT → DISTRIBUTION</span>
        </div>

        <div className="intro-stage" aria-hidden="true">
          <div className="story-canvas">
            <div className="story-aura" />

            {/* Chapter 1 — the creator's long-form source */}
            <div className="story-source">
              <div className="story-source-head">
                <span>
                  <i className="story-rec" /> LONG-FORM SOURCE
                </span>
                <span>00:00 / 42:16</span>
              </div>
              <div className="story-frame">
                <Image className="story-footage" src="/creator-studio-crop.png" alt="" fill priority sizes="(max-width: 860px) 90vw, 48vw" />
                <div className="story-grid" />
                <div className="story-wave">
                  {SOURCE_WAVE.map((height, i) => (
                    <i
                      key={i}
                      className={i >= HOT_FROM && i <= HOT_TO ? 'hot' : undefined}
                      style={barStyle(height, i)}
                    />
                  ))}
                </div>
                <span className="story-playhead" />
                <div className="story-select">
                  <b>HIGH-POTENTIAL</b>
                </div>
              </div>
              <div className="story-timeline">
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} className={i === 7 || i === 8 ? 'hot' : undefined} />
                ))}
              </div>
            </div>

            {/* Chapters 2–3 — the moment lifts out and becomes the finished Reel */}
            <div className="story-clip">
              <span className="story-clip-head">
                <span>
                  <i className="story-clip-dot" /> CLIP · 00:38
                </span>
                <span>9:16</span>
              </span>
              <div className="story-clip-screen">
                <Image className="story-clip-footage" src="/creator-studio-crop.png" alt="" fill sizes="(max-width: 860px) 45vw, 20vw" />
                <span className="story-clip-light" />
                <p className="story-sub">
                  <span>…and that changed</span>
                  <span>everything.</span>
                </p>
              </div>
              <div className="story-clip-foot">
                <div className="story-clip-wave">
                  {CLIP_WAVE.map((height, i) => (
                    <i key={i} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <span className="story-clip-bar"><i /></span>
              </div>
            </div>

            {/* Chapter 4 — one Reel fans out to six clippers */}
            <svg className="story-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {WIRES.map((d, i) => (
                <g key={d}>
                  <path className="story-wire-line" d={d} style={wireStyle(i)} />
                  <path className="story-wire-pulse" d={d} style={wireStyle(i)} />
                </g>
              ))}
            </svg>

            <div className="story-net">
              {CLIPPERS.map((n, i) => (
                <div className="story-row" key={n} style={rowStyle(i)}>
                  <span className="story-clipper">
                    <span className="story-mini">
                      {MINI_WAVE.map((height, j) => (
                        <i key={j} style={{ height: `${height}%` }} />
                      ))}
                    </span>
                    <span className="story-clipper-name">Clipper {n}</span>
                    <span className="story-posts">
                      {[0, 1, 2].map((j) => (
                        <i key={j} style={{ '--j': j } as CSSProperties} />
                      ))}
                    </span>
                    <span className="story-clipper-post">POSTED</span>
                  </span>
                </div>
              ))}
            </div>

            {/* Chapter 6 — discovery signals */}
            <div className="story-audience">
              {SIGNALS.map((signal, i) => (
                <i key={`${signal.x}-${signal.y}`} style={signalStyle(signal, i)} />
              ))}
            </div>

            <div className="story-rings"><i /><i /><i /></div>

            {/* Chapter 7 — reach */}
            <div className="story-chart">
              <div className="story-chart-plot">
                <div className="story-bars">
                  {CHART_BARS.map((height, i) => (
                    <i key={i} style={{ '--h': `${height}%`, '--i': i } as CSSProperties} />
                  ))}
                </div>
                <svg className="story-trend" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d={CHART_LINE} />
                </svg>
                <span className="story-baseline" />
              </div>
              <div className="story-chart-foot">
                <span>REACH <b>↑</b></span>
                <span>VIEWS <b>↑</b></span>
                <span>DISCOVERY <b>↑</b></span>
              </div>
            </div>
          </div>
        </div>

        {/* One fixed lower-left copy block: title then supporting line */}
        <div className="story-copy" aria-live="polite">
          <div className="story-copy-in" key={scene}>
            <b>{current.label}</b>
            <span>{current.note}</span>
          </div>
        </div>

        <div className="intro-bottom story-bottom">
          <button type="button" className="intro-skip" onClick={finish}>
            Skip intro <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
