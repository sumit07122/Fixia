// Shared database access for the enquiry bot. The table is created by api/inquiry.js.
let client = null;

async function query(text, params = []) {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  if (!client) client = require('@neondatabase/serverless').neon(url);
  try {
    return await client(text, params);
  } catch (err) {
    // The table does not exist until the first enquiry arrives.
    if (err.code === '42P01') return [];
    throw err;
  }
}

module.exports = { query };
