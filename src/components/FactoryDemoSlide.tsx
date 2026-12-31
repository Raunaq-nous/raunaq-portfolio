'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { FACTORY_DEMO, type CodeChange } from '@/data/factoryDemo';

const SLIDES = [
  'Live demo run',
  'Base vs updated',
  '8-step build path',
  'Software Eng code',
  'Product & FDE code',
  'Bugs caught & fixed',
  'Benchmarks & CI',
  'Limits & open items',
] as const;

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const TEAM_LABEL: Record<CodeChange['team'], string> = {
  base: 'Base tool',
  software: 'Software Eng (SF)',
  product: 'Product & FDE',
};

function ChangeTable({ filter }: { filter: 'all' | CodeChange['team'] }) {
  const rows = filter === 'all' ? FACTORY_DEMO.ownership : FACTORY_DEMO.ownership.filter((r) => r.team === filter);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="fd-tbl">
        <thead>
          <tr>
            <th>Team</th>
            <th>Repository</th>
            <th>File / area</th>
            <th>What changed</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.team}-${r.repo}-${r.path}`}>
              <td>
                <span className={`fd-tag ${r.team}`}>{TEAM_LABEL[r.team]}</span>
              </td>
              <td className="fd-mono">{r.repo}</td>
              <td className="fd-mono">{r.path}</td>
              <td>{r.summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Interactive 8-slide deck embedding the live Needle + Enterprise Knowledge RAG video walkthrough. */
export default function FactoryDemoSlide() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [activeCh, setActiveCh] = useState(-1);
  const [teamFilter, setTeamFilter] = useState<'all' | CodeChange['team']>('all');
  const videoRef = useRef<HTMLVideoElement>(null);
  const total = SLIDES.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') setSlide((i) => Math.min(total - 1, i + 1));
      if (e.key === 'ArrowLeft') setSlide((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  const jumpTo = (t: number) => {
    const v = videoRef.current;
    if (!v) return;
    setPlaying(true);
    const go = () => {
      v.currentTime = t + 0.05;
      void v.play();
    };
    if (v.readyState) go();
    else v.addEventListener('loadedmetadata', go, { once: true });
  };

  return (
    <section className="section" id="factory-demo" aria-label="Software Factory and FDE walkthrough slide deck">
      <div className="head">
        <div>
          <p className="pill" style={{ marginBottom: 14 }}>Dual-engine walkthrough · Recorded live</p>
          <h2 className="title">{FACTORY_DEMO.title}</h2>
          <p className="muted" style={{ marginTop: 12, maxWidth: '46em' }}>{FACTORY_DEMO.subtitle}</p>
        </div>
        <div className="rounds" aria-label="Slide navigation">
          <button
            type="button"
            className="round"
            aria-label="Previous slide"
            disabled={slide === 0}
            onClick={() => setSlide((i) => Math.max(0, i - 1))}
          >
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M11 3 5 9l6 6" /></svg>
          </button>
          <button
            type="button"
            className="round"
            aria-label="Next slide"
            disabled={slide === total - 1}
            onClick={() => setSlide((i) => Math.min(total - 1, i + 1))}
          >
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m7 3 6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      <div className="fd-tabs" role="tablist" aria-label="Walkthrough slides">
        {SLIDES.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={slide === i}
            className={`fd-tab${slide === i ? ' on' : ''}`}
            onClick={() => setSlide(i)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            {label}
          </button>
        ))}
      </div>

      <div className="fd-deck">
        <div className="fd-deck-bar">
          <span className="muted small">Slide {slide + 1} of {total} — {SLIDES[slide]}</span>
          <span className="muted small">Use ← / → keys or tabs to step through</span>
        </div>

        {slide === 0 && (
          <div className="fd-split-video">
            <div className="movie fd-video">
              <video
                ref={videoRef}
                src={asset(FACTORY_DEMO.video.mp4)}
                poster={asset(FACTORY_DEMO.video.poster)}
                controls={playing}
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onTimeUpdate={(e) => {
                  const s = e.currentTarget.currentTime;
                  const idx = FACTORY_DEMO.video.chapters.findLastIndex((c) => c.t <= s + 0.15);
                  setActiveCh(idx);
                }}
                aria-label="Needle Enterprise Knowledge RAG recorded walkthrough"
              >
                <track kind="captions" src={asset(FACTORY_DEMO.video.vtt)} srcLang="en" label="English" />
              </video>
              {!playing && (
                <button type="button" onClick={() => jumpTo(0)}>
                  <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M1 1.5v15l14-7.5z" fill="currentColor" /></svg>
                  Play 43s live run
                </button>
              )}
            </div>
            <ol className="fd-chapters" aria-label="Video chapters">
              {FACTORY_DEMO.video.chapters.map((ch, i) => (
                <li key={ch.title}>
                  <button type="button" aria-current={activeCh === i || undefined} onClick={() => jumpTo(ch.t)}>
                    <b>{ch.title}</b>
                    <i>{clock(ch.t)}</i>
                    <span>{ch.caption}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}

        {slide === 1 && (
          <div className="stack-20">
            <div className="fd-cards3">
              <div className="fd-card">
                <span className="fd-tag base">Base tool</span>
                <h3>Original Universal-RAG + Needle</h3>
                <p>SharePoint/Office RAG engine with static demo folders in <code>studio/</code>. No persistent FTS5 layer, no JWT identity enforcement, no eval suite, and no live API wiring for Needle.</p>
              </div>
              <div className="fd-card">
                <span className="fd-tag software">Software Eng (SF)</span>
                <h3>Core engine, tests &amp; factory fixes</h3>
                <p>OKF parser, calibrated decision router, SQLite + FTS5 persistence, 3-way RRF, multi-hop graph, synthesis module, 22 unit/adversarial tests, Playwright E2E, and 8 Software Factory engine fixes.</p>
              </div>
              <div className="fd-card">
                <span className="fd-tag product">Product &amp; FDE</span>
                <h3>Security, residency &amp; Needle UX</h3>
                <p>HS256 JWT auth, fail-closed ACLs &amp; markings, OpenRouter residency guard, hashed audit log, CSV/XSS hardening, live Enterprise Vault UI, 6 formats, and 3×3 Evals view.</p>
              </div>
            </div>
            <div className="fd-tabs" style={{ marginTop: 8, marginBottom: 0 }}>
              {(['all', 'base', 'software', 'product'] as const).map((k) => (
                <button key={k} type="button" className={`fd-tab${teamFilter === k ? ' on' : ''}`} onClick={() => setTeamFilter(k)}>
                  {k === 'all' ? 'All changes (14)' : TEAM_LABEL[k]}
                </button>
              ))}
            </div>
            <ChangeTable filter={teamFilter} />
          </div>
        )}

        {slide === 2 && (
          <div className="fd-steps">
            {FACTORY_DEMO.steps.map((s) => (
              <div key={s.step} className="fd-step">
                <div className="fd-step-head">
                  <span className="fd-num">{s.step}</span>
                  <span className={`fd-tag ${s.engine === 'FDE Pod' ? 'product' : s.engine === 'Software Factory' ? 'software' : 'base'}`}>{s.engine}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.outcome}</p>
              </div>
            ))}
          </div>
        )}

        {slide === 3 && (
          <div className="stack-20">
            <p className="muted">Changes authored on the <b>Software Engineering / Software Factory</b> track across <code>Universal-RAG</code> and <code>Software_Factory</code>.</p>
            <ChangeTable filter="software" />
          </div>
        )}

        {slide === 4 && (
          <div className="stack-20">
            <p className="muted">Changes authored on the <b>Product &amp; Forward Deployed Engineering (FDE)</b> track across <code>Universal-RAG</code> and <code>FDE_Pod</code>.</p>
            <ChangeTable filter="product" />
          </div>
        )}

        {slide === 5 && (
          <div className="fd-bugs">
            {FACTORY_DEMO.bugs.map((b) => (
              <div key={b.title} className="fd-bug">
                <div className="fd-step-head">
                  <span className={`fd-tag ${b.group === 'Adversarial' ? 'software' : 'product'}`}>{b.group}</span>
                  <span className="muted small">{b.owner}</span>
                </div>
                <h3>{b.title}</h3>
                <p>{b.fix}</p>
              </div>
            ))}
          </div>
        )}

        {slide === 6 && (
          <div className="stack-20">
            <p className="muted">16-case synthetic OKF benchmark run by <code>backend/eval_suite.py</code>, plus verified green GitHub Actions CI across all three repositories.</p>
            <div style={{ overflowX: 'auto' }}>
              <table className="fd-tbl">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Naive BM25</th>
                    <th>Enterprise RAG</th>
                    <th>Lift</th>
                    <th>Threshold</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {FACTORY_DEMO.metrics.map(([name, base, ent, lift, thresh]) => (
                    <tr key={name}>
                      <td className="fd-mono">{name}</td>
                      <td>{base}</td>
                      <td><b>{ent}</b></td>
                      <td className={lift.startsWith('+') ? 'fd-lift' : ''}>{lift}</td>
                      <td>{thresh}</td>
                      <td><span className="fd-pass">PASS</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="fd-cards3">
              {FACTORY_DEMO.prs.map((pr) => (
                <a key={pr.url} href={pr.url} target="_blank" rel="noopener noreferrer" className="fd-card fd-link">
                  <span className="fd-pass">CI green</span>
                  <h3>{pr.label}</h3>
                  <p>{pr.detail}</p>
                </a>
              ))}
            </div>
          </div>
        )}

        {slide === 7 && (
          <div className="fd-cards2">
            {FACTORY_DEMO.openLimits.map(([h, body]) => (
              <div key={h} className="fd-card">
                <h3>{h}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .fd-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 18px;
        }
        .fd-tab {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border-radius: 999px;
          font-size: 14px;
          background: var(--cool);
          color: var(--muted);
          transition: background 0.2s, color 0.2s;
        }
        .fd-tab span {
          font-variant-numeric: tabular-nums;
          font-size: 12px;
          opacity: 0.7;
        }
        .fd-tab:hover { color: var(--ink); }
        .fd-tab.on { background: var(--ink); color: #fff; }
        .fd-deck {
          background: var(--warm);
          border: 1px solid var(--line);
          border-radius: var(--r-card);
          padding: 28px;
        }
        .fd-deck-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 8px;
          padding-bottom: 18px;
          margin-bottom: 22px;
          border-bottom: 1px solid var(--line);
        }
        .fd-split-video {
          display: grid;
          grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
          gap: 24px;
          align-items: start;
        }
        .fd-video {
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--line);
          background: #eef1f8;
        }
        .fd-chapters {
          display: grid;
          gap: 6px;
          max-height: 460px;
          overflow-y: auto;
        }
        .fd-chapters button {
          width: 100%;
          text-align: left;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 4px 10px;
          padding: 11px 14px;
          border-radius: 14px;
          background: var(--white);
          border: 1px solid var(--line);
          transition: border-color 0.2s;
        }
        .fd-chapters button:hover,
        .fd-chapters button[aria-current='true'] {
          border-color: var(--blue);
        }
        .fd-chapters b { font-size: 14.5px; font-weight: 500; }
        .fd-chapters i { font-style: normal; font-size: 12.5px; color: var(--muted); font-variant-numeric: tabular-nums; }
        .fd-chapters span { grid-column: 1 / -1; font-size: 13px; color: var(--muted); line-height: 1.4; }
        .fd-cards3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .fd-cards2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .fd-steps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .fd-bugs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .fd-card, .fd-step, .fd-bug {
          background: var(--white);
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 18px 20px;
          display: grid;
          gap: 8px;
          align-content: start;
        }
        .fd-link:hover { border-color: var(--ink); }
        .fd-card h3, .fd-step h3, .fd-bug h3 { font-size: 18px; line-height: 1.25; }
        .fd-card p, .fd-step p, .fd-bug p { font-size: 14.5px; line-height: 1.48; color: var(--muted); }
        .fd-step-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .fd-num { font-size: 13px; font-variant-numeric: tabular-nums; color: var(--muted); font-weight: 500; }
        .fd-tag {
          display: inline-block;
          width: fit-content;
          font-size: 12px;
          padding: 3px 10px;
          border-radius: 999px;
          font-weight: 500;
          white-space: nowrap;
        }
        .fd-tag.base { background: var(--grey); color: var(--ink); }
        .fd-tag.software { background: #e8eeff; color: #103ee0; }
        .fd-tag.product { background: #fbe6f1; color: #a80d62; }
        .fd-pass {
          display: inline-block;
          width: fit-content;
          font-size: 12px;
          padding: 3px 10px;
          border-radius: 999px;
          background: #e7f6ee;
          color: #0e6f3d;
          font-weight: 500;
        }
        .fd-lift { color: #0e6f3d; font-weight: 500; }
        .fd-tbl {
          width: 100%;
          border-collapse: collapse;
          background: var(--white);
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--line);
          font-size: 14px;
        }
        .fd-tbl th, .fd-tbl td {
          text-align: left;
          padding: 12px 14px;
          border-bottom: 1px solid var(--line);
          vertical-align: top;
        }
        .fd-tbl th { font-size: 12.5px; color: var(--muted); font-weight: 500; background: var(--cool); }
        .fd-tbl tr:last-child td { border-bottom: 0; }
        .fd-mono { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12.5px; }
        @media (max-width: 1020px) {
          .fd-split-video, .fd-cards3 { grid-template-columns: minmax(0, 1fr); }
          .fd-steps, .fd-bugs, .fd-cards2 { grid-template-columns: minmax(0, 1fr); }
          .fd-deck { padding: 18px; border-radius: 22px; }
        }
      `}</style>
    </section>
  );
}
