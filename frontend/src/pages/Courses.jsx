import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Courses({ open }) {
  const [list, setList] = useState([]);
  const [cats, setCats] = useState([]);
  const [cat, setCat] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => { api('/categories').then(setCats); }, []);
  useEffect(() => { api('/courses' + (cat ? `?category=${cat}` : '')).then(setList); }, [cat]);
  const enroll = async id => {
    try { await api(`/courses/${id}/enroll`, 'POST'); setMsg('Ghi danh thành công'); }
    catch (e) { setMsg(e.message); }
  };
  return (
    <>
      <h2>Danh sách khóa học đang mở</h2>
      <select value={cat} onChange={e => setCat(e.target.value)}>
        <option value="">Tất cả danh mục</option>
        {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <p className="msg">{msg}</p>
      {list.map(c => (
        <div className="card" key={c._id}>
          <b>{c.title}</b> <small>({c.category?.name || 'Chưa phân loại'} - GV: {c.teacher?.name})</small>
          <p>{c.description}</p>
          <button onClick={() => open(c._id)}>Xem</button>
          <button onClick={() => enroll(c._id)}>Ghi danh</button>
        </div>
      ))}
    </>
  );
}
