'use client';
import { useEffect, useState, useRef } from 'react';
// Full-width hero slider. Separate image for desktop and mobile, arrows, dots and swipe.
export default function HeroSlider({ slides, interval = 4, auto = true }) {
  const n = slides.length; const [i, setI] = useState(0); const [hold, setHold] = useState(false); const x0 = useRef(null);
  const go = (d) => setI(v => (v + d + n) % n);
  useEffect(() => {
    if (!auto || n < 2 || hold) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden) setI(v => (v + 1) % n); }, Math.min(30, Math.max(2, Number(interval) || 4)) * 1000);
    return () => clearInterval(t);
  }, [auto, n, hold, interval, i]);
  const arrow = 'absolute top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 md:w-12 md:h-12 rounded-full bg-white/85 text-brand text-2xl shadow-lg hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand';
  return (<div className="relative w-full overflow-hidden aspect-[4/5] md:aspect-[192/70] bg-sky-100" role="region" aria-roledescription="carousel" aria-label="Photo slider"
    onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
    onTouchStart={e => { x0.current = e.touches[0].clientX; setHold(true); }}
    onTouchEnd={e => { const d = e.changedTouches[0].clientX - (x0.current ?? 0); if (x0.current !== null && Math.abs(d) > 40 && n > 1) go(d < 0 ? 1 : -1); x0.current = null; setHold(false); }}>
    <div className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${i * 100}%)` }}>
      {slides.map((s, k) => <picture key={k} className="block w-full h-full shrink-0" aria-hidden={k !== i}>
        {s.mobile && <source media="(max-width: 767px)" srcSet={s.mobile} />}
        <img src={s.image} alt={s.alt || ''} loading={k === 0 ? 'eager' : 'lazy'} fetchPriority={k === 0 ? 'high' : undefined} className="w-full h-full object-cover" /></picture>)}
    </div>
    {n > 1 && <>
      <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className={`${arrow} left-2 md:left-5`}>‹</button>
      <button type="button" aria-label="Next slide" onClick={() => go(1)} className={`${arrow} right-2 md:right-5`}>›</button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex rounded-full bg-slate-900/35 px-2 py-1">
        {slides.map((_, k) => <button key={k} type="button" aria-label={`Slide ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className="p-1.5">
          <span className={`block h-2 rounded-full transition-all ${k === i ? 'w-6 bg-white' : 'w-2 bg-white/60'}`} /></button>)}</div>
    </>}
  </div>);
}
