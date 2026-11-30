
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  throw new Error('Falta DATABASE_URL en el archivo .env');
}

const url = new URL(process.env.DATABASE_URL);
const baseLocal = ['localhost', '127.0.0.1', '::1'].includes(url.hostname);
const sinSslLocal = process.env.DB_SSL === 'false' &&
  process.env.NODE_ENV !== 'production' && baseLocal;

if (process.env.DB_SSL === 'false' && !sinSslLocal) {
  throw new Error('DB_SSL=false solo se permite con una base local fuera de producción');
}

const ssl = sinSslLocal ? false : {
  ca: fs.readFileSync(
    path.join(__dirname, '../../database/certs/prod-ca-2021.crt'),
    'utf8'
  ),
  rejectUnauthorized: true
};

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl,
  connectionTimeoutMillis: 10000
});

module.exports = pool;
