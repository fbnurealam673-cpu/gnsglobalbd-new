import Reveal from '@/components/Reveal';
export default function Head({ title, sub, id }) {
  return (<Reveal className="text-center max-w-[860px] mx-auto mb-10"><h2 id={id} className="text-3xl md:text-[40px] font-semibold leading-tight text-[#0b0e2c]">{title}</h2>{sub && <p className="mt-4 text-base text-slate-600 leading-7">{sub}</p>}</Reveal>);
}
