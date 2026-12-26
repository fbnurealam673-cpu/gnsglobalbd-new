'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Marquee from './Marquee';
import Icon from './Icon';

const ytId = (u) => u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)?.[1];
const clamp = (n) => Math.min(1, Math.max(0, n));
const mix = (a, b, t) => a + (b - a) * t;
const HEADER = 65; // height of the sticky site header

function Media({ yt, video, poster, slides, active, paused, vref }) {
  if (yt) return paused ? <img src={poster || `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`} alt="" className="nx-cover" />
    : <iframe title="Background video" className="nx-yt" allow="autoplay; encrypted-media" tabIndex={-1} src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&loop=1&playlist=${yt}&controls=0&playsinline=1&rel=0`} />;
  if (video) return <video ref={vref} className="nx-cover" src={video} poster={poster || undefined} autoPlay muted loop playsInline />;
  return slides.map((s, n) => <picture key={n}>{s.mobile && <source media="(max-width: 767px)" srcSet={s.mobile} />}
    <img src={s.image} alt={s.alt || ''} className={'nx-cover nx-zoom transition-opacity duration-1000 ' + (n === active ? 'opacity-100' : 'opacity-0')} style={{ animationPlayState: paused ? 'paused' : 'running' }} /></picture>);
}

// 1. A small portrait frame plays the background between two short headlines.
// 2. Scrolling grows the frame to full width.
// 3. The main heading, button and the sliding country row appear.
export default function Hero({ h, video, poster, slides, btnUrl, brand, logo }) {
  const [paused, setPaused] = useState(false); const [active, setActive] = useState(0);
  const [intro, setIntro] = useState(h.heroIntro !== false); const [on, setOn] = useState(h.heroIntro === false);
  const vref = useRef(null), sec = useRef(null), stage = useRef(null), media = useRef(null), frame = useRef(null), left = useRef(null), right = useRef(null), dark = useRef(null);
  const yt = video ? ytId(video) : null;
  const secs = Math.min(30, Math.max(3, Number(h.heroInterval) || 5));

  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPaused(true); setIntro(false); setOn(true); } }, []);
  useEffect(() => { if (vref.current) paused ? vref.current.pause() : vref.current.play().catch(() => {}); }, [paused]);
  useEffect(() => { if (paused || video || slides.length < 2) return; const t = setInterval(() => setActive(n => (n + 1) % slides.length), secs * 1000); return () => clearInterval(t); }, [paused, video, slides.length, secs]);

  useEffect(() => {
    const m = media.current;
    if (!intro) { m.style.cssText = 'opacity:1'; return; }
    let raf = 0;
    const draw = () => {
      raf = 0; if (!stage.current || !sec.current) return; const W = stage.current.clientWidth, H = stage.current.clientHeight, room = sec.current.offsetHeight - H;
      const p = clamp((HEADER - sec.current.getBoundingClientRect().top) / Math.max(1, room));
      const e = clamp((p - .05) / .7), t = e * e * (3 - 2 * e);
      const f = frame.current, fw = f.offsetWidth, fh = f.offsetHeight, pad = 10, plate = fh * .2;
      // target rectangle of the picture: inside the frame first, the whole stage at the end
      const w = mix(fw - pad * 2, W, t), hh = mix(fh - pad * 2 - plate, H, t), dy = mix(f.offsetTop + fh / 2 - H / 2 - plate / 2, 0, t);
      const s = Math.max(w / W, hh / H), cx = (W - w / s) / 2, cy = (H - hh / s) / 2;
      m.style.clipPath = `inset(${cy.toFixed(1)}px ${cx.toFixed(1)}px round ${(mix(4, 0, t) / s).toFixed(1)}px)`;
      m.style.transform = `translate3d(0,${dy.toFixed(1)}px,0) scale(${s.toFixed(4)})`; m.style.opacity = 1;
      const gone = clamp(p / .22); f.style.opacity = 1 - gone; f.style.transform = `translateX(-50%) scale(${1 + p * .5})`;
      const out = clamp(p / .35), side = window.innerWidth >= 1024;
      left.current.style.opacity = right.current.style.opacity = 1 - out;
      left.current.style.transform = side ? `translateX(${-out * 160}px)` : `translateY(${-out * 60}px)`;
      right.current.style.transform = side ? `translateX(${out * 160}px)` : `translateY(${out * 60}px)`;
      dark.current.style.opacity = t; setOn(p > .72);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw(); window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    const ro = new ResizeObserver(ask); ro.observe(stage.current);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, [intro]);

  const words = String(h.heroTitle || '').split(/\s+/).filter(Boolean);
  const big = 'text-[44px] sm:text-6xl lg:text-[clamp(56px,5.4vw,92px)] font-bold uppercase leading-[.98] tracking-tight';
  return (<section ref={sec} className={intro ? 'nx-hero nx-hero-long' : 'nx-hero'}>
    <div ref={stage} className={'nx-stage text-white ' + (on ? 'on' : '')}>
      <div className="nx-grid" />
      {intro && <><div ref={left} className="nx-side nx-side-l"><p className={big}><span className="block">{h.introLeft1}</span><span className="nx-gradtext">{h.introLeft2}</span></p>
        <p className="mt-3 lg:mt-5 text-base lg:text-xl font-semibold">{h.introLeftText}</p><i className="nx-bar" /><p className="hidden lg:block mt-5 text-white/60">{h.introLeftSmall}</p></div>
      <div ref={right} className="nx-side nx-side-r"><p className={big}><span className="block">{h.introRight1}</span><span className="nx-gradtext">{h.introRight2}</span></p>
        <p className="mt-3 lg:mt-5 text-base lg:text-xl">{h.introRightText}</p><i className="nx-bar" /><p className="hidden lg:block mt-5 text-white/60">{h.introRightSmall}</p></div></>}

      <div ref={media} className="nx-media"><Media {...{ yt, video, poster, slides, active, paused, vref }} />
        <div ref={dark} className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,.3)_55%,rgba(0,0,0,.12)),linear-gradient(90deg,rgba(0,0,0,.5),transparent_65%)]" /></div>

      {intro && <div ref={frame} className="nx-frame" aria-hidden="true"><b /><b /><b /><b />
        <div className="nx-plate">{logo ? <img src={logo} alt="" /> : <strong>{brand}</strong>}<span>{h.introLeft1} {h.introLeft2} · {h.introRight1} {h.introRight2}</span></div>
        <div className="nx-scroll">{h.introScroll}<i /></div></div>}

      <div className="nx-copy absolute inset-x-0 bottom-[54px] px-4 lg:px-12 pb-9 lg:pb-14"><div className="max-w-[1820px] mx-auto">
        <h1 aria-label={h.heroTitle} className="text-[40px] leading-[1.08] sm:text-6xl lg:text-[clamp(60px,5.6vw,92px)] font-bold tracking-tight max-w-[14em] [text-wrap:balance] drop-shadow-lg">{words.map((w, n) => <span key={n} aria-hidden="true"><span className="nx-word"><span style={{ transitionDelay: `${n * 70}ms` }}>{w}</span></span>{' '}</span>)}</h1>
        <div className="nx-late flex flex-wrap items-center gap-x-7 gap-y-4 mt-7 lg:mt-9">
          <Link href={btnUrl} className="nx-btn nx-shine"><Icon name="phone" />{h.heroBtn}</Link>
          <p className="sm:border-l-2 sm:border-[#4f46ff] sm:pl-7 max-w-[24rem] text-sm sm:text-base text-white/90 leading-relaxed">{h.heroText}</p>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background' : 'Pause background'} className="w-11 h-11 rounded-full border border-white/50 bg-white/10 grid place-items-center hover:bg-white/25 transition"><Icon name={paused ? 'play' : 'pause'} size={14} fill="currentColor" /></button>
        </div></div></div>
      <div className="nx-late absolute bottom-0 inset-x-0 h-[54px] border-t border-white/20 bg-black/20 nx-fade">
        <Marquee items={h.heroCountries.filter(Boolean)} min={16} seconds={3.4} gap={0} label="Study destinations" render={(c) => <span className="flex items-center h-[38px] text-xs sm:text-sm font-semibold uppercase tracking-[.1em] whitespace-nowrap"><span className="px-8 text-white/90">{c}</span><span className="text-[#6d66ff] text-xs">✦</span></span>} />
      </div>
    </div>
  </section>);
}
