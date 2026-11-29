import { useState } from 'react';
import { useAuth } from './AuthContext';
import Login from './pages/Login';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Teacher from './pages/Teacher';
import { MyCourses, Grades } from './pages/Student';
import { Users, Categories } from './pages/Admin';

const menus = {
  student: [['courses', 'Khóa học'], ['my', 'Lớp của tôi'], ['grades', 'Điểm số']],
  teacher: [['mine', 'Khóa học của tôi']],
  admin: [['users', 'Người dùng'], ['cats', 'Danh mục']]
};

export default function App() {
  const { user, logout } = useAuth();
  const [page, setPage] = useState(null);
  const [cid, setCid] = useState(null);
  if (!user) return <Login />;
  const cur = page || menus[user.role][0][0];
  const go = p => { setPage(p); setCid(null); };
  return (
    <>
      <nav>
        <b>Online Classroom</b>
        {menus[user.role].map(([k, t]) => <button key={k} className={!cid && cur === k ? 'on' : ''} onClick={() => go(k)}>{t}</button>)}
        <button onClick={logout}>Đăng xuất ({user.name} - {user.role})</button>
      </nav>
      <main>
        {cid ? <CourseDetail id={cid} back={() => setCid(null)} /> :
          cur === 'courses' ? <Courses open={setCid} /> :
          cur === 'my' ? <MyCourses open={setCid} /> :
          cur === 'grades' ? <Grades /> :
          cur === 'mine' ? <Teacher open={setCid} /> :
          cur === 'users' ? <Users /> : <Categories />}
      </main>
    </>
  );
}
