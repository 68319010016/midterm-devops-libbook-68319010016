// db.js
// เชื่อมต่อ PostgreSQL ผ่าน Pool — ค่าทั้งหมดอ่านจาก Environment Variables เท่านั้น
// ห้าม hardcode รหัสผ่านหรือ connection string ในไฟล์นี้
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// สร้างตาราง books อัตโนมัติถ้ายังไม่มี (ใช้ตอน container เริ่มทำงานครั้งแรก)
async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS books (
      id SERIAL PRIMARY KEY,
      isbn VARCHAR(20) NOT NULL,
      title VARCHAR(255) NOT NULL,
      author VARCHAR(255) NOT NULL,
      category VARCHAR(100),
      year INTEGER,
      status VARCHAR(20) NOT NULL DEFAULT 'พร้อมให้ยืม'
    );
  `);
}

module.exports = { pool, initDb };