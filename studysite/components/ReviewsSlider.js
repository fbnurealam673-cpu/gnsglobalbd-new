'use client';
import { useState } from 'react';
import Marquee from './home/Marquee';
const Stars = ({ n }) => <span className="text-amber-400 tracking-tight" aria-label={`${n} stars`}>{'★'.repeat(Math.round(n))}<span className="text-slate-300">{'★'.repeat(5 - Math.round(n))}</span></span>;
const G = () => <svg viewBox="0 0 48 48" className="w-5 h-5" aria-label="Google"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6C12.3 13.5 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" /><path fill="#FBBC05" d="M10.4 28.8c-.5-1.5-.8-3-.8-4.8s.3-3.3.8-4.8l-7.8-6C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.8-6z" /><path fill="#34A853" d="M24 48c6.200 0 11.5-2 15.3-5.600l-7.5-5.800c-2.1 1.400-4.8 2.3-7.8 2.300-6.300 0-11.700-4-13.600-9.800l-7.8 6C6.500 42.6 14.600 48 24 48z" /></svg>;

function Card({ r }) {
  const [more, setMore] = useState(false); const long = r.text.length > 170;
  return (<article className="w-[300px] sm:w-[400px] h-full whitespace-normal bg-white border rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col">
    <div className="flex items-center gap-3">
      {r.photo || r.image ? <img src={r.photo || r.image} alt={r.name ? `${r.name}${r.uni ? ', ' + r.uni : ''}` : 'Student photo'} loading="lazy" referrerPolicy="no-referrer" className="w-12 h-12 rounded-full object-cover" /> : <div className="w-12 h-12 rounded-full bg-brand text-white grid place-items-center font-bold text-lg">{(r.name || '?')[0]}</div>}
      <div className="min-w-0 flex-1"><b className="block truncate">{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a> : r.name}</b><span className="text-xs text-slate-500">{r.src === 'google' ? r.time : r.uni}</span></div>
      {r.src === 'google' && <G />}</div>
    <div className="mt-3 text-lg"><Stars n={r.rating || 5} /></div>
    <p className={`mt-2 text-sm text-slate-700 leading-relaxed ${more ? '' : 'line-clamp-5'}`}>{r.text}</p>
    {long && <button onClick={() => setMore(!more)} className="text-brand text-xs font-semibold mt-2 self-start">{more ? 'Show less' : 'Read more'}</button>}
  </article>);
}

// Slow continuous slider; pauses while the visitor is reading (hover / touch)
export default function ReviewsSlider({ items }) {
  return <Marquee items={items} min={6} seconds={16} gap={24} label="Student reviews" render={(r) => <Card r={r} />} />;
}
