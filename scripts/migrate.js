const fs = require('fs');
const { Client } = require('pg');
require('dotenv').config();

(async () => {
  try {
    const sql = fs.readFileSync('./migrations/001_init.sql', 'utf8');
    const client = new Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();
    await client.query(sql);
    console.log('Migrations applied');
    await client.end();
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  }
})();
