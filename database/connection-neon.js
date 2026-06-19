const { Pool } = require('pg');
require('dotenv').config();

// Support both Neon connection string and individual credentials
const pool = new Pool({
  // If DATABASE_URL is set (Neon), use it
  connectionString: process.env.DATABASE_URL || 
    `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}?sslmode=require`,
  
  // SSL configuration (required for Neon)
  ssl: process.env.DATABASE_URL ? {
    rejectUnauthorized: false
  } : false
});

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL Database (Local or Neon)');
});

pool.on('error', (err) => {
  console.error('❌ Database Connection Error:', err.message);
});

module.exports = pool;
