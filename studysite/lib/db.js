import mysql from 'mysql2/promise';

const g = globalThis;

// TiDB Cloud refuses plain connections, so TLS is switched on for it automatically
const useSsl = process.env.DB_SSL === 'true' || (process.env.DB_SSL !== 'false' && /\.tidbcloud\.com$/i.test(process.env.DB_HOST || ''));

export const pool =
  g._pool ||
  (g._pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    ...(useSsl
      ? {
          ssl: {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false',
          },
        }
      : {}),
    connectionLimit: 10,
    charset: 'utf8mb4',
  }));

export const q = async (sql, p = []) => (await pool.query(sql, p))[0];
