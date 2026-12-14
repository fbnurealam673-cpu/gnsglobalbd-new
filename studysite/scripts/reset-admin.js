// Forgot the admin password?  npm run reset-admin -- "NewPassword123" [username]
const mysql = require('mysql2/promise'); const bcrypt = require('bcryptjs');
(async () => {
  const [pass, name] = process.argv.slice(2);
  if (!pass || pass.length < 10) { console.log('Use: npm run reset-admin -- "NewPassword123" [username]   (at least 10 characters)'); process.exit(1); }
  const db = await mysql.createConnection({ host: process.env.DB_HOST, user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME });
  const [[u]] = await db.query('SELECT id, username FROM users ORDER BY id LIMIT 1');
  const username = name || u?.username || 'admin'; const hash = await bcrypt.hash(pass, 12);
  if (u) await db.query('UPDATE users SET username=?, pass_hash=?, must_change=0 WHERE id=?', [username, hash, u.id]);
  else await db.query('INSERT INTO users(username,pass_hash,must_change) VALUES(?,?,0)', [username, hash]);
  await db.query('DELETE FROM login_attempts');
  console.log('Done. Login username:', username); await db.end();
})().catch(e => { console.error('Failed:', e.message); process.exit(1); });
