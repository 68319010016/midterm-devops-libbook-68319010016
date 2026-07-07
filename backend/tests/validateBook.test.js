const { validateBook } = require("../utils/validateBook");

describe("validateBook", () => {
  test("ผ่านเมื่อข้อมูลครบและถูกต้อง", () => {
    const result = validateBook({
      isbn: "978-616-00-0000-1",
      title: "คู่มือ Git เบื้องต้น",
      author: "นายชนน สุทธิรักษ์",
      category: "เทคโนโลยี",
      year: 2026,
      status: "พร้อมให้ยืม",
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("ไม่ผ่านเมื่อไม่มี title", () => {
    const result = validateBook({
      isbn: "978-616-00-0000-1",
      author: "นายชนน สุทธิรักษ์",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("title is required");
  });

  test("ไม่ผ่านเมื่อ year ไม่ใช่ตัวเลขที่ถูกต้อง", () => {
    const result = validateBook({
      isbn: "978-616-00-0000-1",
      title: "Test",
      author: "Test Author",
      year: "not-a-year",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("year must be a valid positive integer");
  });

  test("ไม่ผ่านเมื่อ status ไม่อยู่ในรายการที่กำหนด", () => {
    const result = validateBook({
      isbn: "978-616-00-0000-1",
      title: "Test",
      author: "Test Author",
      status: "หายไปแล้ว",
    });
    expect(result.valid).toBe(false);
  });
});