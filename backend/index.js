// index.js
// REST API สำหรับระบบบันทึกข้อมูลหนังสือห้องสมุด (libbook)
// ชื่อ-นามสกุล: นายชนน สุทธิรักษ์ | รหัสนักศึกษา: 68319010016
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { pool, initDb } = require("./db");
const { validateBook } = require("./utils/validateBook");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ---------- Health check ----------
app.get("/health", (req, res) => {
  res.json({ status: "ok", version: "1.0.0" });
});

// ---------- GET /api/books : ดึงรายการหนังสือทั้งหมด ----------
app.get("/api/books", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM books ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- GET /api/books/:id : ดึงหนังสือตาม id ----------
app.get("/api/books/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM books WHERE id = $1", [
      req.params.id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- POST /api/books : เพิ่มหนังสือใหม่ ----------
app.post("/api/books", async (req, res) => {
  const { valid, errors } = validateBook(req.body);
  if (!valid) {
    return res.status(400).json({ errors });
  }
  const { isbn, title, author, category, year, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO books (isbn, title, author, category, year, status)
       VALUES ($1, $2, $3, $4, $5, COALESCE($6, 'พร้อมให้ยืม'))
       RETURNING *`,
      [isbn, title, author, category, year, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- PUT /api/books/:id : แก้ไขหนังสือ ----------
app.put("/api/books/:id", async (req, res) => {
  const { valid, errors } = validateBook(req.body);
  if (!valid) {
    return res.status(400).json({ errors });
  }
  const { isbn, title, author, category, year, status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE books
       SET isbn = $1, title = $2, author = $3, category = $4, year = $5, status = $6
       WHERE id = $7
       RETURNING *`,
      [isbn, title, author, category, year, status, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- DELETE /api/books/:id : ลบหนังสือ ----------
app.delete("/api/books/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM books WHERE id = $1 RETURNING *",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// เริ่มเซิร์ฟเวอร์ (ข้ามตอนถูก require เข้าไปใน test)
if (require.main === module) {
  initDb()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`libbook-api listening on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Failed to initialize database:", err.message);
      process.exit(1);
    });
}

module.exports = app;