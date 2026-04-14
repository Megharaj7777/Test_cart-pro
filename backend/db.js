const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
<<<<<<< HEAD
  password: process.env.DB_PASS || 'root@123',
=======
  password: process.env.DB_PASS || '',
>>>>>>> a5b88857697892f8ca75ef6596ce5ef46e426a64
  database: process.env.DB_NAME || 'testcart',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

<<<<<<< HEAD
// ✅ No top-level await
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database');
=======
// Test connection safely using async/await
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database via Promisified Pool');
>>>>>>> a5b88857697892f8ca75ef6596ce5ef46e426a64
    connection.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
<<<<<<< HEAD
}

testConnection();
=======
})();
>>>>>>> a5b88857697892f8ca75ef6596ce5ef46e426a64

module.exports = pool;