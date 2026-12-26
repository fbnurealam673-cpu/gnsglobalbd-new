import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { q } from './db';
import { sign, ipOf, cookieOpts, throttled } from './auth';
const DUMMY = '$2a$12$' + 'a'.repeat(53);
function reason(e) {
  if (/JWT_SECRET/.test(e.message)) return 'JWT_SECRET is missing in .env';
  if (e.code === 'ER_ACCESS_DENIED_ERROR') return 'database username or password is wrong';
  if (e.code === 'ER_NO_SUCH_TABLE') return 'database tables are missing (run npm run setup)';
  if (e.code === 'ER_BAD_DB_ERROR') return 'database name is wrong';
  if (/insecure transport/i.test(e.message)) return 'database needs SSL (DB_SSL=true)';
  if (['ECONNREFUSED', 'ENOTFOUND', 'ETIMEDOUT', 'EAI_AGAIN'].includes(e.code)) return 'cannot reach the database (check DB_HOST and DB_PORT)';
  return e.code || 'see the server log';
}
export async function loginFlow(req, { table, field, role, cookie, exp, maxAge }) {
  try {
    const ip = ipOf(req);
    if (await throttled(ip)) return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
    const b = await req.json().catch(() => ({}));
    let id = String(b[field] || '').trim(); if (field === 'email') id = id.toLowerCase();
    const [u] = await q(`SELECT * FROM ${table} WHERE ${field}=?`, [id]);
    const ok = await bcrypt.compare(String(b.password || ''), u?.pass_hash || DUMMY);
    if (!u || !ok) { await q('INSERT INTO login_attempts(ip) VALUES(?)', [ip]); return NextResponse.json({ error: 'Wrong login details.' }, { status: 401 }); }
    await q('DELETE FROM login_attempts WHERE ip=?', [ip]);
    const res = NextResponse.json({ ok: true, mustChange: !!u.must_change });
    res.cookies.set(cookie, await sign({ uid: u.id, role }, exp), cookieOpts(maxAge));
    return res;
  } catch (e) {
    console.error('Login failed:', e.code || '', e.message);
    return NextResponse.json({ error: 'Server error: ' + reason(e) }, { status: 500 });
  }
}
