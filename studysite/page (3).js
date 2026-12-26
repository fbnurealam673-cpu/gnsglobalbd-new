import Link from 'next/link';
import { getContent, safeUrl } from '@/lib/content'; import { q } from '@/lib/db'; import { getGoogle } from '@/lib/reviews';
import { pageMeta, heroSlides, siteUrl, absUrl, ld } from '@/lib/seo'; import { listCols } from '@/lib/posts'; import HeroSlider from '@/components/HeroSlider';
import Finder from '@/components/Finder'; import BlogSlider from '@/components/BlogSlider';
import Reveal from '@/components/Reveal'; import Counter from '@/components/Counter'; import ReviewsSlider from '@/components/ReviewsSlider';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const c = await getContent(); const m = pageMeta(c, 'home', c.site.name, '/', safeUrl); m.title = { absolute: c.seo.homeTitle || c.site.name }; return m; }
export default async function Home() {
  const c = await getContent(); const { home: h, site, finder, blog } = c;
  const slides = heroSlides(h, safeUrl); const base = siteUrl(c);
  const org = { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: site.name, url: base, logo: absUrl(base, safeUrl(site.logo)), image: absUrl(base, slides[0]?.image), telephone: site.phone || undefined, email: site.email || undefined, address: site.address || undefined, sameAs: [site.facebook, site.youtube, site.linkedin, site.x, site.instagram, site.tiktok].map(safeUrl).filter(u => /^https?:/.test(u)) };
  let posts = [];
  try { posts = await q(`SELECT ${await listCols()},GREATEST(1,CEIL(CHAR_LENGTH(body)/1400)) read_min FROM posts WHERE status='published' ORDER BY created_at DESC LIMIT 8`); } catch {}
  const google = await getGoogle();
  const reviews = [...(google?.reviews || []), ...h.stories.filter(s => s.text).map(s => ({ src: 'site', rating: 5, ...s }))];
  const tick = [...h.ticker, ...h.ticker, ...h.ticker, ...h.ticker];
  return (<div className="overflow-x-clip">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(org) }} />
    <section>
      <h1 className="sr-only">{h.title1} {h.title2}</h1>
      {slides.length ? <HeroSlider slides={slides} interval={h.heroInterval} auto={h.heroAuto !== false} /> : <div className="aspect-[4/5] md:aspect-[192/70] bg-gradient-to-br from-brand to-sky-400" />}
    </section>
    <div className="max-w-6xl mx-auto px-4 mt-8"><Reveal variant="zoom"><Finder f={finder} /></Reveal></div>
    <div className="bg-brand text-white mt-10 overflow-hidden"><div className="marquee py-3 text-sm font-medium">{tick.map((t, i) => <span key={i} className="mx-8 whitespace-nowrap"><span className="text-accent mr-3">◆</span>{t}</span>)}</div></div>

    {h.stats?.length > 0 && <section className="max-w-6xl mx-auto px-4 mt-12"><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{h.stats.map((s, i) => <Reveal key={i} delay={i * 100} className="lift text-center bg-white border rounded-2xl py-6 px-3">
      <div className="text-3xl sm:text-4xl font-extrabold text-brand"><Counter value={s.value} suffix={s.suffix} /></div><div className="text-sm text-slate-600 mt-1">{s.label}</div></Reveal>)}</div></section>}

    <section className="max-w-6xl mx-auto px-4 mt-12"><div className="bg-white rounded-2xl shadow-lg grid grid-cols-2 md:grid-cols-5 gap-4 p-5 text-center text-sm">
      {h.features.map((f, i) => <Reveal key={i} delay={i * 90} className="group rounded-xl p-2 hover:bg-sky-50 transition"><div className="text-3xl transition group-hover:scale-125 group-hover:-rotate-6">{f.icon}</div>{f.title}</Reveal>)}</div></section>

    <section className="max-w-6xl mx-auto px-4 mt-16"><Reveal><h2 className="text-3xl font-bold text-brand">{h.uniTitle}</h2><p>{h.uniSub}</p></Reveal>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-6">{h.universities.map((u, i) => <Reveal key={i} variant="zoom" delay={i * 70} className="lift border rounded-xl p-3 h-24 flex items-center justify-center text-center font-semibold text-sm bg-white">{u.logo ? <img src={safeUrl(u.logo)} alt={u.name} loading="lazy" className="max-h-full" /> : u.name}</Reveal>)}</div></section>

    <section id="why" className="scroll-mt-24 max-w-6xl mx-auto px-4 mt-16 grid md:grid-cols-5 gap-6">
      <Reveal variant="left" className="md:col-span-2 gradbg text-white rounded-2xl p-7 shadow-xl"><h2 className="text-2xl font-bold">{h.whyTitle}</h2>
        <ul className="mt-4 space-y-2.5">{h.why.map((w, i) => <li key={i} className="flex gap-2"><span className="text-accent">✔</span>{w}</li>)}</ul>
        <Link href="/contact" className="inline-block mt-6 bg-accent text-black font-semibold rounded-full px-6 py-2.5 hover:scale-105 transition">{h.whyBtn}</Link>{h.whyImage && <img src={safeUrl(h.whyImage)} alt={h.whyImageAlt || h.whyTitle} loading="lazy" className="mt-5 rounded-xl w-full" />}</Reveal>
      <Reveal variant="right" className="md:col-span-3 rounded-2xl border p-7 bg-white"><h2 className="text-2xl font-bold text-brand">{h.stepsTitle}</h2><p>{h.stepsSub}</p>
        <div className="relative mt-8"><div className="stepline hidden md:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand to-accent" />
          <div className="relative grid grid-cols-2 md:grid-cols-5 gap-4 text-center text-sm">{h.steps.map((s, i) => <Reveal key={i} delay={i * 130} className="group"><div className="w-14 h-14 mx-auto rounded-full bg-brand text-2xl flex items-center justify-center ring-4 ring-white shadow-lg transition group-hover:scale-110 group-hover:bg-accent">{s.icon}</div><b className="block mt-2 text-brand">{i + 1}</b><div>{s.title}</div></Reveal>)}</div></div></Reveal></section>

    {posts.length > 0 && <Reveal as="section" className="max-w-6xl mx-auto px-4 mt-16"><div className="flex justify-between items-end mb-5"><div><h2 className="text-3xl font-bold text-brand">{blog.title}</h2><p>{blog.sub}</p></div><Link href="/blog" className="text-brand font-semibold text-sm hover:underline">View all →</Link></div><BlogSlider posts={posts} /></Reveal>}

    {reviews.length > 0 && <section id="stories" className="scroll-mt-24 mt-16 bg-gradient-to-b from-slate-50 to-white py-14"><div className="max-w-6xl mx-auto px-4">
      <Reveal className="flex flex-wrap gap-6 justify-between items-end mb-6"><div><h2 className="text-3xl font-bold text-brand">{h.storiesTitle}</h2><p>{h.storiesSub}</p></div>
        {google && <div className="flex items-center gap-4 bg-white border rounded-2xl px-5 py-3 shadow-sm"><div className="text-4xl font-extrabold">{google.rating.toFixed(1)}</div><div><div className="text-amber-400 text-lg leading-none">{'★'.repeat(Math.round(google.rating))}</div><div className="text-xs text-slate-500 mt-1">{google.total} Google reviews</div></div>
          <a href={`https://search.google.com/local/writereview?placeid=${encodeURIComponent(google.placeId)}`} target="_blank" rel="noopener noreferrer" className="ml-2 bg-brand text-white text-xs font-semibold rounded-full px-4 py-2 hover:opacity-90">{h.writeReview}</a></div>}</Reveal>
      <Reveal delay={150}><ReviewsSlider items={reviews} /></Reveal></div></section>}

    <section className="max-w-6xl mx-auto px-4 mt-16"><Reveal variant="zoom" className="gradbg text-white rounded-3xl p-8 sm:p-10 flex flex-wrap gap-6 justify-between items-center shadow-2xl">
      <div><h2 className="text-3xl font-bold">{h.ctaTitle}</h2><p className="mt-1 opacity-90">{h.ctaText}</p><Link href="/contact" className="inline-block mt-5 bg-accent text-black font-semibold rounded-full px-7 py-3 hover:scale-105 transition">{h.ctaBtn}</Link></div>
      <div className="flex gap-4 text-sm"><a href={`https://wa.me/${site.whatsapp}`} className="bg-white/15 hover:bg-white/25 rounded-xl px-4 py-3 transition">WhatsApp<br />{site.phone}</a><a href={site.messenger} className="bg-white/15 hover:bg-white/25 rounded-xl px-4 py-3 transition">Messenger</a></div></Reveal></section>
  </div>);
}
