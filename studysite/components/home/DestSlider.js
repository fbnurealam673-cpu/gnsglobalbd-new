'use client';
import { Children, useRef } from 'react';

// Up to 4 destinations: a normal grid. More than 4: one row of 4 with arrows.
export default function DestSlider({ children }) {
  const ref = useRef(null);
  const count = Children.count(children);
  if (count <= 4) return <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">{children}</div>;
  const go = (d) => {
    const el = ref.current; if (!el) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (d > 0 && end) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (d < 0 && el.scrollLeft < 8) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: d * (el.firstChild.getBoundingClientRect().width + 28), behavior: 'smooth' });
  };
  const btn = 'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-slate-200 text-[#000c8e] shadow-lg grid place-items-center transition hover:bg-[#000c8e] hover:text-white';
  return (<div className="relative">
    <button type="button" aria-label="Previous destinations" onClick={() => go(-1)} className={btn + ' left-0 lg:-left-5'}>←</button>
    <div ref={ref} className="flex gap-7 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {Children.map(children, (child) => <div className="snap-start shrink-0 w-[85%] sm:w-[calc((100%-28px)/2)] lg:w-[calc((100%-84px)/4)] [&>*]:h-full">{child}</div>)}
    </div>
    <button type="button" aria-label="Next destinations" onClick={() => go(1)} className={btn + ' right-0 lg:-right-5'}>→</button>
  </div>);
}
