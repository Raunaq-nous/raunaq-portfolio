'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { asset } from '@/lib/asset';

// Panel widths and spacing at 1440, from the Figma hero. The row drifts slowly and can be dragged;
// each panel turns to face the middle of the screen, as if standing on the inside of a curve.
const panels = [
  { src: 'land', w: 340, href: '/work/bhoomi-setu/', label: 'Land Records Verifier', pos: '50% 50%' },
  { src: 'twin', w: 600, href: '/work/digital-twin/', label: 'Generative Digital Twin', pos: '50% 50%' },
  { src: 'cricket', w: 370, href: '/work/hitman/', label: 'Prediction Scorer', pos: '50% 50%' },
  { src: 'satellite', w: 370, href: '/beyond/', label: 'Parikshit, a student satellite', pos: '50% 40%' },
  { src: 'needle', w: 370, href: '/work/needle/', label: 'Needle', pos: '50% 50%' },
  { src: 'pitch', w: 600, href: '/thinking/ai-sports/', label: 'AI that actually understands sport', pos: '50% 50%' },
  { src: 'maate', w: 370, href: '/work/maate/', label: 'Maate', pos: '40% 50%' },
];
const GAP = 60;
const total = panels.reduce((a, p) => a + p.w + GAP, 0);
const lefts = panels.map((_, i) => -150 + panels.slice(0, i).reduce((a, p) => a + p.w + GAP, 0));

export default function HeroReel() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => {
    const el = root.current!;
    const cards = [...el.querySelectorAll<HTMLElement>('a')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, v = 0, raf = 0, hover = false, down: { x: number; at: number; moved: boolean; target: Element | null } | null = null, visible = true, last = 0;
    const draw = () => {
      const W = el.clientWidth, mobile = innerWidth <= 820;
      const k = mobile ? 360 / 600 : Math.min(W / 1440, 1.15);
      const start = mobile ? (W - 360) / 2 - 250 * k : (W - 1440 * k) / 2;
      const span = total * k;
      cards.forEach((c, i) => {
        const w = panels[i].w * k;
        let l = start + (lefts[i] + x) * k;
        const lo = -w - 200 * k - (span - W) / 2;
        l = ((((l - lo) % span) + span) % span) + lo;
        const mid = (l + w / 2 - W / 2) / (W / 2);
        const t = Math.max(-1.4, Math.min(1.4, mid));
        c.style.width = `${w}px`;
        c.style.transform = `translate3d(${l}px,0,${Math.abs(t) * 30}px) rotateY(${-t * 20}deg)`;
      });
    };
    const tick = (now: number) => {
      const dt = Math.min(40, now - last || 16); last = now;
      if (!down) { x += v; v *= 0.94; if (!still && !hover) x -= dt * 0.018; }
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) { last = 0; raf = requestAnimationFrame(tick); } });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    const pd = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button) return; down = { x: e.clientX, at: x, moved: false, target: (e.target as Element).closest('a') }; };
    const pm = (e: PointerEvent) => {
      if (!down) return;
      const d = e.clientX - down.x;
      if (Math.abs(d) > 6 && !down.moved) { down.moved = true; el.classList.add('drag'); el.setPointerCapture(e.pointerId); }
      if (down.moved) { const n = down.at + d * (1440 / el.clientWidth); v = Math.max(-9, Math.min(9, n - x)); x = n; }
    };
    const pu = () => { if (down?.moved) setTimeout(() => (dragged = false), 0), (dragged = true); down = null; el.classList.remove('drag'); };
    let dragged = false;
    const ck = (e: MouseEvent) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } };
    const en = (e: PointerEvent) => { hover = e.pointerType === 'mouse'; }, lv = () => { hover = false; };
    const fi = () => { hover = true; }, fo = () => { hover = false; };
    el.addEventListener('pointerdown', pd); el.addEventListener('pointermove', pm); el.addEventListener('pointerup', pu); el.addEventListener('pointercancel', pu);
    el.addEventListener('click', ck, true); el.addEventListener('pointerenter', en); el.addEventListener('pointerleave', lv);
    el.addEventListener('focusin', fi); el.addEventListener('focusout', fo);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      el.removeEventListener('pointerdown', pd); el.removeEventListener('pointermove', pm); el.removeEventListener('pointerup', pu); el.removeEventListener('pointercancel', pu);
      el.removeEventListener('click', ck, true); el.removeEventListener('pointerenter', en); el.removeEventListener('pointerleave', lv);
      el.removeEventListener('focusin', fi); el.removeEventListener('focusout', fo);
    };
  }, [router]);
  return (
    <div className="reel" ref={root} role="group" aria-label="Selected work">
      {panels.map((p, i) => (
        <Link key={p.src} href={p.href} draggable={false} style={{ width: `${(p.w / 14.4).toFixed(2)}vw`, transform: `translate3d(${(lefts[i] / 14.4).toFixed(2)}vw,0,0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`/media/art/${p.src}.webp`)} alt={p.label} style={{ objectPosition: p.pos }} fetchPriority={i < 3 ? 'high' : 'auto'} />
        </Link>
      ))}
    </div>
  );
}
