import { useEffect, useState } from 'react';
import { api } from '../api';

export function MyCourses({ open }) {
  const [list, setList] = useState([]);
  useEffect(() => { api('/my/courses').then(setList); }, []);
  return (
    <>
      <h2>Lớp học của tôi</h2>
      {list.length === 0 && <p>Bạn chưa ghi danh lớp nào.</p>}
      {list.map(c => c && (
        <div className="card" key={c._id}>
          <b>{c.title}</b> <small>GV: {c.teacher?.name}</small>
          <div><button onClick={() => open(c._id)}>Vào học</button></div>
        </div>
      ))}
    </>
  );
}

export function Grades() {
  const [list, setList] = useState([]);
  useEffect(() => { api('/my/grades').then(setList); }, []);
  return (
    <>
      <h2>Điểm số của tôi</h2>
      <div className="card">
        <table>
          <thead><tr><th>Khóa học</th><th>Bài tập</th><th>Điểm</th></tr></thead>
          <tbody>{list.map((g, i) => <tr key={i}><td>{g.course}</td><td>{g.assignment}</td><td>{g.grade ?? 'Chưa chấm'}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
