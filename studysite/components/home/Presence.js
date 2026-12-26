import Reveal from '@/components/Reveal';
import Icon from './Icon';
import { BD, project } from '@/lib/bdmap';

// Puts every label beside its pin and moves it when it would cover another label or pin
function layout(branches, brand) {
  const pins = branches.filter(b => String(b.lat).trim() && String(b.lng).trim()).map(b => ({ ...b, ...project(Number(b.lat), Number(b.lng)) })).filter(b => b.x > 0 && b.x < BD.w && b.y > 0 && b.y < BD.h);
  const used = []; const hit = (a, b) => a.x < b.x + b.w + 5 && b.x < a.x + a.w + 5 && a.y < b.y + b.h + 5 && b.y < a.y + a.h + 5;
  return pins.sort((a, b) => a.y - b.y).map(p => {
    const bw = brand.length * 6.3 + 20, cw = p.name.length * 10 + 26, w = Math.max(bw, cw), h = 50;
    const spots = [[24, -62], [-24 - w, -62], [24, -14], [-24 - w, -14], [24, -100], [-24 - w, -100], [30, 22], [-30 - w, 22]].map(([x, y]) => ({ x: p.x + x, y: p.y + y, w, h }));
    const cover = (s) => used.filter(u => hit(s, u)).length * 3 + pins.filter(o => hit(s, { x: o.x - 10, y: o.y - 24, w: 20, h: 28 })).length;
    const s = spots.reduce((a, b) => (cover(b) < cover(a) ? b : a)); used.push(s); return { ...p, s, bw, cw };
  });
}

export default function Presence({ p, branches, mapImage, phone, brand }) {
  const label = String(brand || '').slice(0, 24).toUpperCase(); const pins = mapImage ? [] : layout(branches, label);
  return (<div className="nx-presence rounded-[32px] overflow-hidden text-white grid lg:grid-cols-2 gap-8 p-6 sm:p-10 lg:p-[60px] lg:py-20">
    <Reveal variant="left" className="self-center">
      <span className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider"><i className="nx-dot" />{p.badge}</span>
      <h2 className="mt-5 text-3xl md:text-[40px] font-semibold leading-tight">{p.title}</h2><p className="mt-4 max-w-lg text-white/75 leading-7">{p.text}</p>
      <div className="flex items-center gap-4 mt-6"><b className="nx-count text-6xl lg:text-7xl leading-none font-bold">{String(branches.length).padStart(2, '0')}</b><span className="border-l-2 border-[#4f46ff] pl-4 text-sm font-semibold uppercase text-white/70 max-w-[140px]">{p.countLabel}</span></div>
      <ul className="grid sm:grid-cols-2 gap-2.5 mt-7">{branches.map((b, i) => <li key={i}><a href={b.url || undefined} target={b.url ? '_blank' : undefined} rel="noopener noreferrer" className="group h-full flex items-center gap-3 rounded-xl border border-white/15 bg-white/[.06] p-3.5 transition hover:bg-white/15 hover:border-white/30 hover:-translate-y-0.5">
        <span className="w-9 h-9 shrink-0 grid place-items-center rounded-lg bg-white/10 text-xs font-bold text-[#b9b6ff]">{String(i + 1).padStart(2, '0')}</span>
        <span className="min-w-0 flex-1"><b className="block text-[15px] font-semibold">{b.name}</b><small className="text-white/60">{b.area}</small></span><Icon name="up" className="text-white/50 transition group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" stroke={1.5} /></a></li>)}</ul>
      {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="nx-btn nx-shine mt-7"><Icon name="phone" />{p.callText} {phone}</a>}
    </Reveal>
    <Reveal variant="right" className="flex items-center justify-center">
      {mapImage ? <img src={mapImage} alt={p.title} loading="lazy" className="max-h-[680px] w-auto" /> :
        <svg viewBox={`-120 -30 ${BD.w + 240} ${BD.h + 70}`} className="w-full max-h-[700px]" role="img" aria-label={`Map: ${branches.map(b => b.name).join(', ')}`}>
          <defs><linearGradient id="bdTop" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2f7bff" /><stop offset=".5" stopColor="#2a45dc" /><stop offset="1" stopColor="#4a3fe0" /></linearGradient>
            <g id="bdShape">{BD.divisions.map(v => <path key={v.name} d={v.d} />)}</g></defs>
          {Array.from({ length: 9 }, (_, k) => <use key={k} href="#bdShape" transform={`translate(${-(9 - k) * .9} ${(9 - k) * 2})`} fill={k % 3 ? '#3a40b8' : '#6a6fe6'} />)}
          <use href="#bdShape" fill="url(#bdTop)" stroke="#dfe3ff" strokeWidth="1.3" strokeLinejoin="round" />
          {pins.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y})`}>{[0, 1].map(k => <circle key={k} r="9" fill="none" stroke="#c9ceff" strokeWidth="1.4" className="nx-ping" style={{ animationDelay: `${i * .3 + k * 1.1}s` }} />)}</g>)}
          {pins.map((b, i) => { const { s } = b; const rightSide = s.x > b.x; const cx = rightSide ? s.x + b.cw / 2 : s.x + s.w - b.cw / 2, bx = rightSide ? s.x + (b.cw - b.bw) / 2 * (b.cw > b.bw) : s.x + s.w - b.bw - (b.cw - b.bw) / 2 * (b.cw > b.bw); const ex = rightSide ? s.x + 8 : s.x + s.w - 8, ey = s.y + 38;
            return (<g key={i}><path d={`M${ex} ${ey - 9}L${b.x + (rightSide ? 5 : -5)} ${b.y - 12}L${ex + (rightSide ? 10 : -10)} ${ey + 9}Z`} fill="#fff" />
              <rect x={bx} y={s.y} width={b.bw} height="27" rx="6" fill="#141b5e" stroke="#fff" strokeWidth="1.6" /><text x={bx + b.bw / 2} y={s.y + 16.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff" letterSpacing=".3">{label}</text>
              <rect x={cx - b.cw / 2} y={s.y + 25} width={b.cw} height="25" rx="7" fill="#fff" /><text x={cx} y={s.y + 42.5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0b0e5c">{b.name.toUpperCase()}</text>
              <g transform={`translate(${b.x} ${b.y})`}><path d="M0 0C-4-7-9-12-9-17a9 9 0 0 1 18 0C9-12 4-7 0 0Z" fill="#fff" /><circle cy="-17" r="3.6" fill="#3a40d8" /></g></g>); })}
        </svg>}
    </Reveal>
  </div>);
}
