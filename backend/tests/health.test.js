const request = require("supertest");
const app = require("../index");

describe("GET /health", () => {
  test("ตอบกลับ status 200 พร้อม status และ version", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("status", "ok");
    expect(res.body).toHaveProperty("version");
  });
});