# Online Classroom - MERN Stack

Hệ thống lớp học trực tuyến: Admin / Teacher / Student.

## Chạy dự án
**Backend** (cổng 5000)
```
cd backend
npm install
cp .env.example .env     # sửa MONGO_URI, JWT_SECRET
npm run seed             # tạo admin@gmail.com / 123456
npm start
```
**Frontend** (cổng 5173)
```
cd frontend
npm install
npm run dev
```
Mở http://localhost:5173. Chi tiết API xem `backend/README.md`.
