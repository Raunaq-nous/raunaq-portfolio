'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { studios } from '@/data/studios';

// Every tool, by name, on one moving row. The order mixes colours so neighbours never look alike.
const order = ['software-factory', 'forward-deployed', 'generative-scheduler', 'abacus', 'approval-workflow-agents', 'costline', 'hitman', 'readiness-checker', 'pit', 'needle', 'packaging-compliance', 'digital-twin', 'portfolio-dashboard', 'bhoomi-setu', 'watchtower', 'yardstick', 'momentum-os', 'maate', 'career-os', 'forensic', 'learning-toolkit', 'bolo-english', 'pulse', 'blueprint', 'groundwork', 'outturn-forecast', 'precedent', 'risk-analysis', 't-minus', 'first-draft', 'cartograph', 'hindsight', 'hyper-personalized-learning', 'generative-concepts', 'opportunity-map', 'cockpit', 'haus-nous'];
const W = 400, GAP = 34, STEP = W + GAP, SPAN = order.length * STEP;
const FAST = 0.13, SLOW = 0.022; // px a millisecond, at 1440: drifting, and while somebody is looking

export default function HeroReel() {
  const root = useRef<HTMLDivElement>(null), held = useRef(false), [paused, setPaused] = useState(false);
  useEffect(() => { held.current = paused; }, [paused]);
  useEffect(() => {
    const el = root.current!, cards = [...el.querySelectorAll<HTMLElement>('a')], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) setPaused(true);
    let x = 0, v = 0, pace = FAST, raf = 0, hover = false, focus = false, visible = true, last = 0, dragged = false;
    let down: { x: number; at: number; moved: boolean } | null = null;
    const draw = () => {
      const w = el.clientWidth, k = innerWidth <= 820 ? 0.66 : Math.min(w / 1440, 1.2), mid = w / 2;
      cards.forEach((c, i) => {
        let l = i * STEP + x + 56; l = (((l + STEP) % SPAN) + SPAN) % SPAN - STEP;
        if (l * k > w + 200) { c.style.visibility = 'hidden'; return; }
        const t = Math.max(-1.3, Math.min(1.3, (l * k + (W * k) / 2 - mid) / mid));
        c.style.visibility = ''; c.style.width = `${W * k}px`; c.style.transform = `translate3d(${l * k}px,0,${Math.abs(t) * 24}px) rotateY(${-t * 13}deg)`;
      });
    };
    const tick = (now: number) => {
      const dt = Math.min(40, now - last || 16); last = now;
      const want = held.current || focus ? 0 : hover ? SLOW : FAST; pace += (want - pace) * Math.min(1, dt / 220);
      if (!down) { x += v; v *= 0.94; x -= dt * pace; }
      draw(); if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) { last = 0; raf = requestAnimationFrame(tick); } });
    io.observe(el); raf = requestAnimationFrame(tick);
    const ac = new AbortController(), on = (t: string, f: (e: never) => void, capture = false) => el.addEventListener(t, f as EventListener, { signal: ac.signal, capture });
    on('pointerdown', (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button) return; down = { x: e.clientX, at: x, moved: false }; });
    on('pointermove', (e: PointerEvent) => {
      if (!down) return; const d = e.clientX - down.x;
      if (Math.abs(d) > 6 && !down.moved) { down.moved = true; el.classList.add('drag'); el.setPointerCapture(e.pointerId); }
      if (down.moved) { const n = down.at + d * (1440 / el.clientWidth); v = Math.max(-14, Math.min(14, n - x)); x = n; }
    });
    const up = () => { if (down?.moved) { dragged = true; setTimeout(() => (dragged = false), 0); } down = null; el.classList.remove('drag'); };
    on('pointerup', up); on('pointercancel', up);
    on('click', (e: MouseEvent) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    on('pointerenter', (e: PointerEvent) => { hover = e.pointerType === 'mouse'; }); on('pointerleave', () => { hover = false; });
    // Tabbing through the row brings each tool into view and holds it there.
    on('focusin', (e: FocusEvent) => { const a = (e.target as Element).closest('a'); if (!a?.matches(':focus-visible')) return; focus = true; el.scrollLeft = 0; x = 300 - cards.indexOf(a as HTMLElement) * STEP; v = 0; }); on('focusout', () => { focus = false; });
    return () => { cancelAnimationFrame(raf); io.disconnect(); ac.abort(); };
  }, []);
  return (
    <div className="reelbox">
      <div className="reel" ref={root} role="group" aria-label="AI tools">
        {order.map((s, i) => (
          <Link key={s} href={`/work/${s}/`} draggable={false} style={{ transform: `translate3d(${((i * STEP + 56) / 14.4).toFixed(2)}vw,0,0)`, visibility: i > 4 ? 'hidden' : undefined }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/media/art/reel/${s}.webp`)} alt="" fetchPriority={i < 4 ? 'high' : 'low'} />
            <span className="name">{studios[s].name}</span>
          </Link>
        ))}
      </div>
      <div className="reelfoot"><p>{order.length} AI tools I designed and built</p><button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button></div>
    </div>
  );
}
