# Online Classroom (MERN) - Backend

## Chạy dự án
1. Cài Node.js và MongoDB (hoặc dùng MongoDB Atlas).
2. `cd backend`
3. `npm install`
4. Sao chép `.env.example` thành `.env` và chỉnh `MONGO_URI`, `JWT_SECRET`.
5. `npm run seed` (tạo admin `admin@gmail.com` / `123456` và vài danh mục)
6. `npm start` (chạy tại http://localhost:5000)

## API chính (tiền tố /api, trừ auth cần header `Authorization: Bearer <token>`)
- Auth: POST /auth/register, POST /auth/login, GET /auth/me
- Teacher: GET /courses/mine, POST/PUT/DELETE /courses, POST /courses/:id/materials, POST /courses/:id/assignments, GET /courses/:id/students, PUT /assignments/:id/grade
- Student: GET /courses, POST /courses/:id/enroll, GET /my/courses, GET /courses/:id/assignments, POST /assignments/:id/submit, GET /my/grades
- Admin: GET /admin/users, PUT /admin/users/:id/lock, POST/PUT/DELETE /admin/categories (xem danh mục: GET /categories)
