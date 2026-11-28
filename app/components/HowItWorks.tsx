const steps = [
  {
    n: '01',
    stage: 'SOURCE',
    title: 'Send your content',
    body: 'Podcasts, interviews, livestreams and long videos — the long-form you already have.',
  },
  {
    n: '02',
    stage: 'FIND',
    title: 'We find the moments',
    body: 'We mark the hooks, stories and lines with real short-form potential.',
  },
  {
    n: '03',
    stage: 'CLIP',
    title: 'We shape the clips',
    body: 'Each moment is edited into a polished, platform-native vertical clip.',
  },
  {
    n: '04',
    stage: 'DISTRIBUTE',
    title: 'Our clippers post them',
    body: 'The community publishes clips across TikTok, Instagram Reels and YouTube Shorts.',
  },
  {
    n: '05',
    stage: 'REACH',
    title: 'More people discover you',
    body: 'Your best moments keep meeting audiences you don’t already have.',
  },
];

function Waveform({ large = false }: { large?: boolean }) {
  const heights = [28, 46, 34, 58, 38, 52, 30, 48, 36, 56, 32, 44];
  return <div className={`hiw-wave${large ? ' hiw-wave-lg' : ''}`}>{heights.map((height, index) => <i key={index} style={{ height }} />)}</div>;
}

function StepVisual({ stage }: { stage: string }) {
  if (stage === 'SOURCE') return <div className="hiw-frame"><Waveform /><span className="hiw-tag">16:9</span></div>;
  if (stage === 'FIND') return <><Waveform large /><i className="hiw-hot" /></>;
  if (stage === 'CLIP') return <div className="hiw-clip"><i className="hiw-clip-play" /><div className="hiw-clip-wave">{[9, 15, 7, 12].map((height, index) => <i key={index} style={{ height }} />)}</div><div className="hiw-clip-bar"><i /></div></div>;
  if (stage === 'DISTRIBUTE') return <div className="hiw-net"><i /><i /><i /><i /><div className="hiw-hub" /><b>t</b><b>◎</b><b>▶</b><b>✳</b></div>;
  return <div className="hiw-rings"><i /><i /><i /><div className="hiw-hub" /></div>;
}

export default function HowItWorks() {
  return (
    <section className="section hiw reveal" id="process">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" />HOW IT WORKS</div>
            <h2>From one upload<br />to <em>many feeds.</em></h2>
          </div>
          <p className="section-lede">Five steps, one system. You bring the content — we handle the path from moment to distribution.</p>
        </div>

        <ol className="hiw-track reveal-stagger">
          {steps.map(step => (
            <li className="hiw-step" key={step.n}>
              <div className={`hiw-art art-${step.stage.toLowerCase()}`} aria-hidden="true"><StepVisual stage={step.stage} /></div>

              <div className="hiw-meta">
                <span>{step.n}</span>
                <i />
                <span>{step.stage}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
