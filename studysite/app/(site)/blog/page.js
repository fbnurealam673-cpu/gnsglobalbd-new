import Link from 'next/link';
import { q } from '@/lib/db';
import { getContent, safeUrl } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { listCols } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  try {
    const content = await getContent();
    return pageMeta(content, 'blog', 'Blog', '/blog', safeUrl);
  } catch {
    return {
      title: 'Blog',
    };
  }
}

async function getBlogData(rawCat) {
  const cat = typeof rawCat === 'string' ? rawCat.trim() : '';
  let categories = [];
  let posts = [];

  try {
    const catRows = await q(
      "SELECT DISTINCT category FROM posts WHERE status='published' AND category IS NOT NULL AND category <> ''"
    );
    if (Array.isArray(catRows)) {
      categories = catRows.map((r) => r?.category).filter(Boolean);
    }
  } catch (err) {
    console.error('Blog categories query failed:', err);
  }

  try {
    const cols = await listCols();
    const safeCols = cols || 'title, slug, excerpt, image, category';
    const sql = cat
      ? `SELECT ${safeCols}, GREATEST(1, CEIL(CHAR_LENGTH(COALESCE(body, '')) / 1400)) AS read_min FROM posts WHERE status='published' AND category = ? ORDER BY created_at DESC LIMIT 60`
      : `SELECT ${safeCols}, GREATEST(1, CEIL(CHAR_LENGTH(COALESCE(body, '')) / 1400)) AS read_min FROM posts WHERE status='published' ORDER BY created_at DESC LIMIT 60`;
    const params = cat ? [cat] : [];
    const postRows = await q(sql, params);
    if (Array.isArray(postRows)) {
      posts = postRows;
    }
  } catch (err) {
    console.error('Blog posts query failed:', err);
  }

  return { cat, categories, posts };
}

export default async function Blog({ searchParams }) {
  let blog = {};
  try {
    blog = (await getContent()) || {};
  } catch {
    blog = {};
  }

  const resolvedParams = searchParams ? await searchParams : {};
  const { cat, categories, posts } = await getBlogData(resolvedParams?.cat);

  const chip = (active) =>
    `px-4 py-1.5 rounded-full text-sm border ${
      active
        ? 'bg-brand text-white border-brand'
        : 'bg-white text-slate-700 border-slate-300 hover:border-brand'
    }`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-brand">{blog.blog_title || 'Blog'}</h1>
      <p className="mt-2 text-slate-600">{blog.blog_sub || ''}</p>

      <div className="flex flex-wrap gap-2 mt-6">
        <Link href="/blog" className={chip(!cat)}>
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={`/blog?cat=${encodeURIComponent(c)}`}
            className={chip(cat === c)}
          >
            {c}
          </Link>
        ))}
      </div>

      {!posts.length ? (
        <p className="mt-8 text-slate-600">No posts yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {posts.map((p, idx) => (
            <PostCard key={p.slug || p.id || idx} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
