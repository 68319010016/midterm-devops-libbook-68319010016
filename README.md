# 📚 libbook — ระบบบันทึกข้อมูลหนังสือห้องสมุด

## นายชนน สุทธิรักษ์

**รหัสนักศึกษา**: 68319010016

**ระดับชั้น/กลุ่มเรียน**: ปวส. 2/3

[![CI - libbook](https://github.com/68319010016/midterm-devops-libbook-68319010016/actions/workflows/ci.yml/badge.svg)](https://github.com/68319010016/midterm-devops-libbook-68319010016/actions/workflows/ci.yml)

## คำอธิบายระบบ

ระบบบันทึกทะเบียนหนังสือของห้องสมุดวิทยาลัย รองรับการเพิ่ม แก้ไข ลบ และแสดงข้อมูลหนังสือ (เลขทะเบียน/ISBN, ชื่อหนังสือ, ผู้แต่ง, หมวดหมู่, ปีที่พิมพ์, สถานะการยืม) พัฒนาด้วย Node.js + Express (Backend), HTML + Vanilla JS (Frontend) และ PostgreSQL (Database) พร้อม containerize ด้วย Docker

## 📋 API Endpoints

| Method | Endpoint | คำอธิบาย |
|--------|----------|----------|
| GET | `/health` | ตรวจสอบสถานะระบบ |
| GET | `/api/books` | ดึงรายการหนังสือทั้งหมด |
| GET | `/api/books/:id` | ดึงข้อมูลหนังสือตาม id |
| POST | `/api/books` | เพิ่มหนังสือใหม่ |
| PUT | `/api/books/:id` | แก้ไขข้อมูลหนังสือ |
| DELETE | `/api/books/:id` | ลบหนังสือ |

## 🐳 Docker Hub

- Backend: [68319010016/libbook-api](https://hub.docker.com/r/68319010016/libbook-api)
- Frontend: [68319010016/libbook-web](https://hub.docker.com/r/68319010016/libbook-web)

## 🚀 วิธีรันระบบ

### แบบ Dev (build เอง)

```bash
docker compose up --build
```

### แบบ Production (pull image จาก Docker Hub)

```bash
docker compose -f docker-compose.prod.yml up
```

เปิดเว็บที่ `http://localhost:8080` และ API ที่ `http://localhost:3000`

## 🔧 Environment Variables

ดูตัวอย่างได้ที่ `.env.example` (backend)

```
DB_HOST=db
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=libbook
PORT=3000
```