# NestJS Tasks API

REST API สำหรับจัดการ Task (To-Do) สร้างด้วย **NestJS** + **Prisma** + **PostgreSQL**

## Tech Stack

- **NestJS** — Node.js framework
- **Prisma** — ORM สำหรับเชื่อมต่อ Database
- **PostgreSQL** — ฐานข้อมูล (รันผ่าน Docker)
- **Docker Compose** — จัดการ Container ของ PostgreSQL

---

### 📂 โฟลเดอร์:

- node_modules: อันนี้สาย Node.js น่าจะรู้จักดี เอาไว้เก็บ dependacy ต่างๆ
- src: โฟลเดอร์ที่เก็บโค้ด TypeScript ของ NestJS application ของเรา
- tests: โฟลเดอร์สำหรับเก็บโค้ดเทส
- dist: ไฟล์หรือของที่ build แล้ว

## API ทำงานยังไง (Flow)

Client ส่ง request (เช่น กดปุ่ม login)
API รับ request
Backend ประมวลผล (เช็ค DB)
ส่ง response กลับ (success / error)

## API Endpoints

Base URL: `http://localhost:3000`

### สร้าง Task ใหม่

```
POST /task
```

**Body (JSON):**

```json
{
  "title": "เรียน NestJS",
  "description": "ฝึกทำ CRUD ด้วย Prisma"
}
```

**Response:**

```json
{
  "id": 1,
  "title": "เรียน NestJS",
  "description": "ฝึกทำ CRUD ด้วย Prisma",
  "completed": false,
  "createdAt": "2026-05-08T07:00:00.000Z",
  "updatedAt": "2026-05-08T07:00:00.000Z"
}
```

---

### ดึง Task ทั้งหมด

```
GET /task
```

**Response:**

```json
[
  {
    "id": 1,
    "title": "เรียน NestJS",
    "description": "ฝึกทำ CRUD ด้วย Prisma",
    "completed": false,
    "createdAt": "2026-05-08T07:00:00.000Z",
    "updatedAt": "2026-05-08T07:00:00.000Z"
  }
]
```

---

### ดึง Task ตาม ID

```
GET /task/:id
```

**ตัวอย่าง:** `GET /task/1`

**Response:**

```json
{
  "id": 1,
  "title": "เรียน NestJS",
  "description": "ฝึกทำ CRUD ด้วย Prisma",
  "completed": false,
  "createdAt": "2026-05-08T07:00:00.000Z",
  "updatedAt": "2026-05-08T07:00:00.000Z"
}
```

**Error (ไม่พบ Task):**

```json
{
  "statusCode": 404,
  "message": "Task #99 not found",
  "error": "Not Found"
}
```

---

### อัพเดท Task

```
PATCH /task/:id
```

**ตัวอย่าง:** `PATCH /task/1`

**Body (JSON) — ส่งเฉพาะ field ที่ต้องการแก้:**

```json
{
  "completed": true
}
```

หรือแก้หลาย field พร้อมกัน:

```json
{
  "title": "เรียน NestJS ขั้นสูง",
  "description": "ทำ Authentication ด้วย JWT",
  "completed": false
}
```

**Response:**

```json
{
  "id": 1,
  "title": "เรียน NestJS ขั้นสูง",
  "description": "ทำ Authentication ด้วย JWT",
  "completed": false,
  "createdAt": "2026-05-08T07:00:00.000Z",
  "updatedAt": "2026-05-08T07:05:00.000Z"
}
```

---

### ลบ Task

```
DELETE /task/:id
```

**ตัวอย่าง:** `DELETE /task/1`

**Response:**

```json
{
  "id": 1,
  "title": "เรียน NestJS ขั้นสูง",
  "description": "ทำ Authentication ด้วย JWT",
  "completed": false,
  "createdAt": "2026-05-08T07:00:00.000Z",
  "updatedAt": "2026-05-08T07:05:00.000Z"
}
```

---

## สรุป Endpoints

| Method   | Endpoint    | Description      | Body ที่ต้องส่ง                              |
| -------- | ----------- | ---------------- | -------------------------------------------- |
| `POST`   | `/task`     | สร้าง Task ใหม่  | `{ "title", "description" }`                 |
| `GET`    | `/task`     | ดึง Task ทั้งหมด | —                                            |
| `GET`    | `/task/:id` | ดึง Task ตาม ID  | —                                            |
| `PATCH`  | `/task/:id` | อัพเดท Task      | `{ "title?", "description?", "completed?" }` |
| `DELETE` | `/task/:id` | ลบ Task          | —                                            |

---

## Database Schema

```prisma
model task {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

## โครงสร้างโปรเจกต์

```
nestjs-tasks/
├── docker-compose.yaml        # ตั้งค่า PostgreSQL Container
└── nestjs-tasks/
    ├── prisma/
    │   ├── schema.prisma      # Database Schema
    │   └── migrations/        # Migration Files
    ├── src/
    │   ├── main.ts            # Entry Point
    │   ├── app.module.ts      # Root Module
    │   ├── prisma.service.ts  # Prisma Database Service
    │   └── task/
    │       ├── task.module.ts
    │       ├── task.controller.ts
    │       ├── task.service.ts
    │       └── dto/
    │           ├── create-task.dto.ts
    │           └── update-task.dto.ts
    ├── .env                   # Environment Variables
    └── package.json
```

---

## คำสั่งที่ใช้

```bash
# รัน Development Server
npm run start:dev

# ดู Database ผ่าน GUI
npx prisma studio

# สร้าง Migration ใหม่ (หลังแก้ schema.prisma)
npx prisma migrate dev --name <ชื่อ>

# Generate Prisma Client (หลังแก้ schema.prisma)
npx prisma generate

# Build สำหรับ Production
npm run build
npm run start:prod
```
