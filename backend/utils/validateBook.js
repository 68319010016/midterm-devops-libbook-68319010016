// utils/validateBook.js
// ตรวจสอบความถูกต้องของข้อมูลหนังสือก่อนบันทึกลงฐานข้อมูล
// แยกเป็นฟังก์ชัน pure function เพื่อให้เขียน Unit Test ได้ง่าย ไม่ต้องต่อ DB จริง

const VALID_STATUSES = ["พร้อมให้ยืม", "ถูกยืม", "ชำรุด"];

function validateBook(book) {
  const errors = [];

  if (!book.isbn || typeof book.isbn !== "string" || !book.isbn.trim()) {
    errors.push("isbn is required");
  }
  if (!book.title || typeof book.title !== "string" || !book.title.trim()) {
    errors.push("title is required");
  }
  if (!book.author || typeof book.author !== "string" || !book.author.trim()) {
    errors.push("author is required");
  }
  if (book.year !== undefined && book.year !== null) {
    const year = Number(book.year);
    if (!Number.isInteger(year) || year < 0) {
      errors.push("year must be a valid positive integer");
    }
  }
  if (book.status !== undefined && !VALID_STATUSES.includes(book.status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(", ")}`);
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateBook, VALID_STATUSES };