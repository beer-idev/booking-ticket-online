## Online Booking System (Node.js + Express + Prisma + Vue 3 + TS)

ระบบจองตั๋ว มีทั้ง backend API และ frontend (Vue) พร้อมหน้าแผนที่ GIS

### โครงสร้าง
- backend/ — Express + Prisma, SQLite, Jest tests
- frontend/ — Vue 3 + Vite + Tailwind (minimal)
- prisma/ — schema.prisma, dev.db (หลัง sync)
- public/geojson — ไฟล์ GeoJSON สำหรับแผนที่ (ตั้งผ่าน `VITE_GEOJSON_URL`)

### เตรียมใช้งาน
1) ติดตั้ง
```bash
cd backend && npm install
cd ../frontend && npm install
```
2) Environment
- root `.env` และ `backend/.env` (ตัวอย่างค่า)
```
DATABASE_URL="file:./dev.db"
PORT=3000
BOOKING_CAPACITY=10
```
- frontend `.env` (ถ้าจะชี้ GeoJSON เอง)
```
VITE_GEOJSON_URL=/geojson/data.geojson
```
3) Prisma
- สร้าง/ซิงก์ DB (ใช้ค่าใน backend/.env)
```bash
cd backend
npx prisma db push
# หรือถ้าจะสร้าง migration history:
npx prisma migrate dev --schema prisma/schema.prisma --name init
```
4) รัน
```bash
# backend
cd backend
npm run dev  # http://localhost:3000

# frontend
cd ../frontend
npm run dev  # http://localhost:5173
```

### API หลัก
- POST `/bookings` { name, email } — จอง
- DELETE `/bookings/:email` — ยกเลิก
- GET `/bookings` — รายชื่อ + สถานะที่นั่ง

ตัวอย่าง curl
```bash
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@mail.com"}'

curl http://localhost:3000/bookings

curl -X DELETE http://localhost:3000/bookings/alice@mail.com
```

### Tests
```bash
cd backend
npm test
```

### แผนที่ GIS (Bonus)
- ตั้งค่า `VITE_GEOJSON_URL` ไปยังไฟล์หรือ URL GeoJSON (เช่น `/geojson/data.geojson` ใน `frontend/public/geojson`)

### Design choices (สรุปสั้น)
- Prisma + SQLite: ง่ายต่อการตั้งค่า, ใช้ unique constraint ป้องกันซ้ำ
- Capacity ควบคุมผ่าน env (`BOOKING_CAPACITY`), เช็กซ้ำ/เต็มก่อนเขียน DB
- Controller แปลง error code เป็นข้อความไทย มี middleware validate + error handler กลาง
- Frontend แยก services/components/pages, แจ้งเตือนภาษาไทย, Map รองรับสลับแหล่ง GeoJSON ผ่าน env
