'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';

const ICONS = ['smile', 'user', 'doc', 'news', 'passport', 'takeoff', 'landing'];
const two = (n) => String(n).padStart(2, '0');
const PIN = '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)'; // same rule as .nx-pin in globals.css

// Large screens: the section stays in place while scrolling and the plane follows the scroll position.
// It also moves on by itself when the visitor stops. Small screens: it only moves on by itself.
export default function Process({ steps, btn, upNext, seconds = 4.5 }) {
  const n = steps.length; const [i, setI] = useState(0); const [f, setF] = useState(0); const [pin, setPin] = useState(false);
  const wrap = useRef(null), stage = useRef(null), row = useRef(null), hold = useRef(false);
  const span = () => { const r = wrap.current.getBoundingClientRect(), top = parseFloat(getComputedStyle(stage.current).top) || 0; return { start: r.top + window.scrollY - top, len: Math.max(1, r.height - stage.current.offsetHeight) }; };
  const go = (k) => { const t = Math.max(0, Math.min(n - 1, k)); if (pin && n > 1) { const s = span(); window.scrollTo({ top: s.start + s.len * t / (n - 1), behavior: 'smooth' }); } else { setI(t); setF(t); } };

  useEffect(() => { const m = window.matchMedia(PIN); const u = () => setPin(m.matches); u(); m.addEventListener('change', u); return () => m.removeEventListener('change', u); }, []);
  useEffect(() => {
    if (!pin || n < 2) return; let raf = 0, idle = 0;
    const wait = () => { clearTimeout(idle); idle = setTimeout(() => { if (!wrap.current) return; const s = span(), p = (window.scrollY - s.start) / s.len; if (!document.hidden && p > -.02 && p < .98) window.scrollTo({ top: s.start + s.len * Math.min(n - 1, Math.floor(p * (n - 1) + .02) + 1) / (n - 1), behavior: 'smooth' }); else wait(); }, seconds * 1000); };
    const draw = () => { raf = 0; if (!wrap.current) return; const s = span(); const v = Math.min(1, Math.max(0, (window.scrollY - s.start) / s.len)) * (n - 1); setF(v); setI(Math.round(v)); };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); wait(); };
    draw(); wait(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); clearTimeout(idle); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [pin, n, seconds]);
  useEffect(() => { if (pin || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => { if (!hold.current && !document.hidden) setI(x => { const v = (x + 1) % n; setF(v); return v; }); }, seconds * 1000); return () => clearInterval(t); }, [pin, n, seconds]);
  useEffect(() => { const el = row.current; if (el && el.scrollWidth > el.clientWidth) el.scrollTo({ left: el.scrollWidth * (i + .5) / n - el.clientWidth / 2, behavior: 'smooth' }); }, [i, n]);

  if (!n) return null; const s = steps[Math.min(i, n - 1)], last = i >= n - 1; const R = 45, L = 2 * Math.PI * R; const at = (v) => `${(v + .5) * 100 / n}%`;
  const icon = (k) => ICONS[k % ICONS.length]; const ease = pin ? '' : ' transition-all duration-700';
  return (<div ref={wrap} className="nx-pin" style={{ '--steps': n - 1 }}><div ref={stage} className="nx-pin-in" onMouseEnter={() => hold.current = true} onMouseLeave={() => hold.current = false}>
    <div ref={row} className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><div className="relative flex pt-14 pb-2" style={{ minWidth: n * 108 }}>
      <div className="absolute top-[89px] border-t-2 border-dashed border-[#c9cbe0]" style={{ left: at(0), right: at(0) }} />
      <div className={'absolute top-[89px] h-0.5 bg-gradient-to-r from-[#8d86ff] to-[#4f46ff]' + ease} style={{ left: at(0), width: `${f * 100 / n}%` }} />
      <span className={'absolute top-0 -translate-x-1/2' + ease} style={{ left: at(f) }}><span className="nx-float w-[34px] h-[34px] rounded-full bg-white shadow-[0_6px_18px_rgba(79,70,255,.28)] grid place-items-center text-[#4f46ff]"><Icon name="plane" size={17} className="rotate-45" fill="currentColor" stroke={1.2} /></span></span>
      {steps.map((st, k) => <button key={k} type="button" onClick={() => go(k)} aria-current={k === i ? 'step' : undefined} className="relative flex-1 flex flex-col items-center group">
        <span className={'relative w-[68px] h-[68px] rounded-full grid place-items-center border-2 transition-all duration-500 ' + (k === i ? 'bg-gradient-to-br from-[#4f46ff] to-[#3a2fd6] text-white border-transparent scale-110 nx-glow' : k < i ? 'bg-[#eeedff] text-[#4f46ff] border-[#c9c5ff]' : 'bg-white text-[#8285a8] border-[#e4e4f5] group-hover:border-[#4f46ff] group-hover:text-[#4f46ff]')}><Icon name={icon(k)} size={26} stroke={1.7} />
          {k < i && <i className="nx-tick"><Icon name="check" size={10} stroke={3} /></i>}</span>
        <small className={'mt-4 text-xs font-bold tracking-widest ' + (k === i ? 'text-[#4f46ff]' : 'text-[#9a9cb8]')}>{two(k + 1)}</small><b className={'mt-0.5 text-[15px] font-semibold ' + (k === i ? 'text-[#4f46ff]' : 'text-[#5b5e80]')}>{st.label}</b></button>)}
    </div></div>
    <div className="mt-8 grid lg:grid-cols-[1.6fr_1fr] rounded-[28px] border border-[#e8e8f8] overflow-hidden shadow-[0_24px_70px_-24px_rgba(79,70,255,.28)] bg-white">
      <div key={i} className="nx-steps p-6 sm:p-9 lg:p-12 min-h-[390px] lg:min-h-[330px]">
        <div className="flex items-center gap-4"><span className="w-[60px] h-[60px] rounded-2xl bg-gradient-to-br from-[#4f46ff] to-[#3a2fd6] text-white grid place-items-center shadow-[0_12px_24px_-8px_rgba(79,70,255,.7)]"><Icon name={icon(i)} size={28} stroke={1.8} /></span><span className="text-xs font-bold tracking-[.12em] text-[#4f46ff]">STEP {two(i + 1)} <span className="text-[#9a9cb8]">OF {two(n)}</span></span></div>
        <h3 className="mt-6 text-2xl lg:text-[31px] font-semibold text-[#0b0e2c]">{s.title}</h3><p className="mt-3 max-w-xl text-[#5b5e80] lg:text-[17px] leading-7">{s.text}</p>
        <div className="flex flex-wrap gap-2 mt-5">{String(s.tags || '').split(',').map(t => t.trim()).filter(Boolean).map(t => <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4f5] bg-[#f6f6ff] px-3.5 py-1.5 text-sm"><Icon name="check" size={14} className="text-green-500" />{t}</span>)}</div>
      </div>
      <div className="bg-[#f6f6ff] lg:border-l border-[#e8e8f8] p-6 lg:p-9 flex flex-col items-center gap-5 justify-center">
        <div className="relative w-[104px] h-[104px]"><svg viewBox="0 0 100 100" className="-rotate-90"><circle cx="50" cy="50" r={R} fill="none" stroke="#e4e3fb" strokeWidth="7" /><circle cx="50" cy="50" r={R} fill="none" stroke="#4f46ff" strokeWidth="7" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - (i + 1) / n)} className="transition-all duration-700" /></svg>
          <span className="absolute inset-0 grid place-items-center"><span><b className="text-3xl">{i + 1}</b><span className="text-[#9a9cb8] font-semibold">/{n}</span></span></span></div>
        <button type="button" onClick={() => go(i + 1)} disabled={last} className={'w-full text-left rounded-2xl border border-[#e4e4f5] bg-white px-5 py-3.5 flex items-center gap-3 transition hover:border-[#4f46ff] ' + (last ? 'invisible' : '')}><span className="flex-1 min-w-0"><small className="block text-[11px] font-bold uppercase tracking-wider text-[#9a9cb8]">{upNext}</small><b className="block text-[15px] font-semibold">{steps[last ? i : i + 1].title}</b></span><Icon name="right" className="text-[#4f46ff]" /></button>
        <div className="w-full flex gap-2.5"><button type="button" aria-label="Previous step" disabled={i === 0} onClick={() => go(i - 1)} className="w-12 h-12 shrink-0 rounded-xl border border-[#e4e4f5] bg-white grid place-items-center hover:border-[#4f46ff] transition"><Icon name="left" /></button>
          <Link href="/contact" className="nx-btn nx-shine flex-1 justify-center !py-0 h-12">{btn} <Icon name="up" size={17} /></Link></div>
      </div>
    </div>
  </div></div>);
}
