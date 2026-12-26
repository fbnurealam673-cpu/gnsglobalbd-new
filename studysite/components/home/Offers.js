'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

function Card({ o, copy }) {
  const off = copy ? { tabIndex: -1 } : {};
  // Only a photo and no text = a ready-made advertising banner
  if (!o.title && !o.text) return <Link href={o.url} {...off} className="block h-full rounded-[28px] overflow-hidden bg-[#000c8e]"><img src={o.image} alt={o.country || 'Offer'} loading="lazy" draggable={false} className="w-full h-full object-cover" /></Link>;
  return (<article className="group relative h-full rounded-[28px] overflow-hidden bg-[#000c8e] text-white flex flex-col md:block">
    <div className="relative h-48 md:absolute md:inset-y-0 md:left-0 md:h-full md:w-[48%] overflow-hidden">
      <img src={o.image} alt={o.title} loading="lazy" draggable={false} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000c8e] via-[#000c8e]/10 to-transparent md:bg-[linear-gradient(90deg,rgba(0,12,142,.12)_0%,rgba(0,12,142,.4)_55%,#000c8e_98%)]" /></div>
    <div className="relative flex-1 md:h-full md:ml-[52%] p-6 md:pl-2 md:pr-8 flex flex-col justify-center items-start">
      <div className="flex items-center gap-3">{o.flag && <img src={o.flag} alt="" draggable={false} className="w-10 h-7 rounded-md object-cover" />}<span className="text-[11px] font-semibold uppercase tracking-[.26em] text-white/75">{o.country}</span></div>
      <h3 className="mt-3 text-xl lg:text-[22px] font-medium tracking-tight">{o.title}</h3><p className="mt-2 text-sm text-white/85 leading-[1.4] line-clamp-4">{o.text}</p>
      {o.btn && <Link href={o.url} {...off} draggable={false} className="mt-5 rounded-2xl bg-white text-[#000c8e] text-sm font-bold px-6 py-3.5 transition hover:-translate-y-0.5 hover:shadow-xl">{o.btn}</Link>}</div></article>);
}

// Moves one card at a time in an endless loop. Swipe / drag also works.
export default function Offers({ items, seconds = 4 }) {
  const n = items.length; const loop = n > 1;
  const [i, setI] = useState(0); const [anim, setAnim] = useState(true); const [drag, setDrag] = useState(0);
  const hold = useRef(false), down = useRef(null), moved = useRef(false), box = useRef(null);
  const jump = (to, then) => { setAnim(false); setI(to); requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(true); setI(then); })); };
  const next = () => setI(v => Math.min(v + 1, n)); const prev = () => (i === 0 ? jump(n, n - 1) : setI(i - 1));
  useEffect(() => {
    if (!loop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!hold.current && !document.hidden) setI(v => Math.min(v + 1, n)); }, seconds * 1000); return () => clearInterval(t);
  }, [loop, n, seconds]);
  useEffect(() => { if (i !== n || !loop) return; const t = setTimeout(() => { setAnim(false); setI(0); requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true))); }, 780); return () => clearTimeout(t); }, [i, n, loop]);
  const start = (e) => { if (loop && e.button === 0) { down.current = e.clientX; moved.current = false; hold.current = true; } };
  const move = (e) => { if (down.current === null) return; const d = e.clientX - down.current; if (Math.abs(d) > 6) moved.current = true; if (moved.current) setDrag(d); };
  const end = () => { if (down.current === null) return; down.current = null; hold.current = false; if (drag < -50) next(); else if (drag > 50) prev(); setDrag(0); };
  return (<div onMouseEnter={() => hold.current = true} onMouseLeave={() => { hold.current = false; end(); }}>
    <div ref={box} className="nx-offers overflow-hidden" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClickCapture={e => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}>
      <div className="flex" style={{ gap: 20, transform: `translate3d(calc(${-i} * (var(--card) + 20px) + ${drag}px),0,0)`, transition: anim && !drag ? 'transform .75s cubic-bezier(.4,0,.2,1)' : 'none' }}>
        {(loop ? [...items, ...items, ...items.slice(0, 1)] : items).map((o, k) => <div key={k} aria-hidden={k >= n || undefined} className="shrink-0 h-[430px] md:h-[300px]" style={{ width: 'var(--card)' }}><Card o={o} copy={k >= n} /></div>)}
      </div></div>
    {loop && <div className="flex justify-center gap-2 mt-7">{items.map((_, k) => <button key={k} type="button" aria-label={`Slide ${k + 1}`} aria-current={k === i % n} onClick={() => setI(k)} className={'h-2.5 rounded-full transition-all duration-500 ' + (k === i % n ? 'w-7 bg-[#4f46ff]' : 'w-2.5 bg-slate-200 hover:bg-slate-300')} />)}</div>}
  </div>);
}
