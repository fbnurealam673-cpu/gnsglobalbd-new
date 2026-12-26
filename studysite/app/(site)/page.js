import Link from 'next/link'; import { sceneFor, HERO_SCENE } from '@/lib/scenes'; import Icon from '@/components/home/Icon';
import { getContent, safeUrl } from '@/lib/content'; import { q } from '@/lib/db'; import { getGoogle } from '@/lib/reviews';
import { pageMeta, heroSlides, siteUrl, absUrl, ld } from '@/lib/seo'; import { listCols } from '@/lib/posts'; import BlogSlider from '@/components/BlogSlider';
import Reveal from '@/components/Reveal';
import Hero from '@/components/home/Hero'; import DestSlider from '@/components/home/DestSlider'; import Offers from '@/components/home/Offers'; import Presence from '@/components/home/Presence';
import Process from '@/components/home/Process'; import Marquee from '@/components/home/Marquee'; import Head from '@/components/home/Head'; import Counter from '@/components/Counter'; import ReviewsSlider from '@/components/ReviewsSlider';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const c = await getContent(); const m = pageMeta(c, 'home', c.site.name, '/', safeUrl); m.title = { absolute: c.seo.homeTitle || c.site.name }; return m; }
export default async function Home() {
  const c = await getContent(); const { home: h, site, blog } = c;
  const slides = heroSlides(h, safeUrl); const base = siteUrl(c);
  const org = { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: site.name, url: base, logo: absUrl(base, safeUrl(site.logo)), image: absUrl(base, slides[0]?.image), telephone: site.phone || undefined, email: site.email || undefined, address: site.address || undefined, sameAs: [site.facebook, site.youtube, site.linkedin, site.x, site.instagram, site.tiktok].map(safeUrl).filter(u => /^https?:/.test(u)) };
  let posts = [];
  try { posts = await q(`SELECT ${await listCols()},GREATEST(1,CEIL(CHAR_LENGTH(body)/1400)) read_min FROM posts WHERE status='published' ORDER BY created_at DESC LIMIT 8`); } catch {}
  const google = await getGoogle();
  const reviews = [...(google?.reviews || []), ...h.stories.filter(s => s.text).map(s => ({ src: 'site', rating: 5, ...s }))];
  const u = (v) => safeUrl(v); const link = (v) => safeUrl(v) || '/contact';
  const offers = h.offers.map(o => ({ ...o, image: u(o.image) || sceneFor(o.flag), flag: u(o.flag), url: link(o.url) }));
  const branches = h.presence.branches.filter(b => b.name).map(b => ({ ...b, url: u(b.url) }));
  const bgs = slides.length ? slides : [{ image: HERO_SCENE, alt: '' }];
  const half = Math.ceil(h.universities.length / 2);
  const rows = h.universities.length > 9 ? [h.universities.slice(0, half), h.universities.slice(half)] : [h.universities, [...h.universities.slice(half), ...h.universities.slice(0, half)]];
  const logo = (x) => <div className="w-[170px] sm:w-[214px] h-[84px] rounded-2xl border border-[#e8e8f8] bg-white shadow-[0_6px_18px_-10px_rgba(79,70,255,.3)] transition hover:border-[#4f46ff] grid place-items-center p-3 text-center text-sm font-bold text-[#0b0e5c]">{u(x.logo) ? <img src={u(x.logo)} alt={x.name} loading="lazy" className="max-h-[60px] max-w-full object-contain" /> : x.name}</div>;
  const wrap = 'max-w-[1820px] mx-auto px-4 lg:px-12';
  return (<div className="overflow-x-clip nx">
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap" rel="stylesheet" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(org) }} />
    <Hero h={h} video={u(h.heroVideo)} poster={u(h.heroPoster)} slides={bgs} btnUrl="/contact" brand={site.name} logo={u(site.logo)} />

    {offers.length > 0 && <section className="max-w-[1900px] mx-auto px-4 lg:px-5 mt-5"><Offers items={offers} /></section>}

    <section id="why" className={wrap + ' scroll-mt-24 mt-16'}><Presence p={h.presence} branches={branches} mapImage={u(h.presence.mapImage)} phone={site.phone} brand={site.name} /></section>

    {h.stats?.length > 0 && <section className={wrap + ' mt-24'}><Head title={h.statsTitle} sub={h.statsSub} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{h.stats.map((s, i) => <Reveal key={i} delay={i * 110} className="lift text-center rounded-2xl border border-[#d5e0ea] bg-[#ebf2f8] py-8 px-5">
        <div className="text-3xl lg:text-[34px] font-semibold"><Counter value={s.value} suffix={s.suffix} /></div><p className="mt-2 text-[17px] text-[#565656] leading-snug">{s.label}</p></Reveal>)}</div></section>}

    {h.destinations.length > 0 && <section className="bg-[#ebf2f9] py-20 mt-20"><div className={wrap}><Head title={h.destTitle} sub={h.destSub} />
      <DestSlider>{h.destinations.map((d, i) => <Reveal key={i} delay={(i % 4) * 110} className="group h-full">
        <article className="lift h-full flex flex-col rounded-[20px] bg-white overflow-hidden text-center shadow-[0_10px_30px_-12px_rgba(15,40,90,.18)]">
          <div className="relative h-[215px]"><div className="absolute inset-0 overflow-hidden"><img src={u(d.image) || sceneFor(d.flag)} alt={d.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
            {u(d.flag) && <img src={u(d.flag)} alt={`${d.name} flag`} className="absolute left-1/2 -bottom-8 -translate-x-1/2 w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg" />}</div>
          <div className="flex-1 flex flex-col items-center px-6 pt-12 pb-6"><h3 className="text-lg font-bold uppercase tracking-wider text-[#000c8e]">{d.name}</h3><p className="mt-2 text-sm text-slate-600 leading-6 flex-1">{d.text}</p>
            <Link href={link(d.url)} className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#000c8e] text-[#000c8e] text-sm font-bold px-6 py-2.5 transition hover:bg-[#000c8e] hover:text-white">Explore {d.name} <Icon name="right" size={16} stroke={1.6} /></Link></div></article></Reveal>)}</DestSlider></div></section>}

    {h.universities.length > 0 && <section className="mt-20"><div className={wrap}><Head title={h.uniTitle} sub={h.uniSub} /></div>
      <div className="space-y-4"><Marquee items={rows[0]} min={10} render={logo} label="Universities" /><Marquee items={rows[1]} min={10} reverse render={logo} label="More universities" /></div></section>}

    {reviews.length > 0 && <section id="stories" className="scroll-mt-24 mt-20 bg-gradient-to-b from-slate-50 to-white py-16"><Head title={h.storiesTitle} sub={h.storiesSub} />
      {google && <div className="flex justify-center mb-8 px-4"><div className="flex flex-wrap justify-center items-center gap-4 bg-white border rounded-2xl px-5 py-3 shadow-sm"><div className="text-4xl font-extrabold">{google.rating.toFixed(1)}</div><div><div className="text-amber-400 text-lg leading-none">{'★'.repeat(Math.round(google.rating))}</div><div className="text-xs text-slate-500 mt-1">{google.total} Google reviews</div></div>
        <a href={`https://search.google.com/local/writereview?placeid=${encodeURIComponent(google.placeId)}`} target="_blank" rel="noopener noreferrer" className="bg-brand text-white text-xs font-semibold rounded-full px-4 py-2 hover:opacity-90">{h.writeReview}</a></div></div>}
      <ReviewsSlider items={reviews} /></section>}

    {h.process.length > 0 && <section className={wrap + ' mt-20'}><Head title={h.processTitle} sub={h.processSub} /><Process steps={h.process} btn={h.processBtn} upNext={h.processNext} /></section>}

    {posts.length > 0 && <Reveal as="section" className={wrap + ' mt-20 mb-4'}><Head title={blog.title} sub={blog.sub} /><BlogSlider posts={posts} />
      <div className="text-center mt-8"><Link href="/blog" className="nx-btn nx-shine">View all articles <Icon name="right" /></Link></div></Reveal>}
    <div className="h-16" />
  </div>);
}
