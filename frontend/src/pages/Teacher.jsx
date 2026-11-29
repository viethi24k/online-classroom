import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Teacher({ open }) {
  const [list, setList] = useState([]);
  const [cats, setCats] = useState([]);
  const [f, setF] = useState({ title: '', description: '', category: '' });
  const [msg, setMsg] = useState('');
  const load = () => api('/courses/mine').then(setList);
  useEffect(() => { load(); api('/categories').then(setCats); }, []);
  const run = async fn => { try { await fn(); setMsg(''); load(); } catch (e) { setMsg(e.message); } };
  return (
    <>
      <h2>Khóa học của tôi</h2>
      <div className="card">
        <input placeholder="Tên khóa học" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} />
        <textarea placeholder="Mô tả" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} />
        <select value={f.category} onChange={e => setF({ ...f, category: e.target.value })}>
          <option value="">-- Chọn danh mục --</option>
          {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <button onClick={() => run(async () => { await api('/courses', 'POST', f); setF({ title: '', description: '', category: '' }); })}>Tạo khóa học</button>
        <span className="msg">{msg}</span>
      </div>
      {list.map(c => (
        <div className="card" key={c._id}>
          <b>{c.title}</b> <small>({c.category?.name})</small>
          <p>{c.description}</p>
          <button onClick={() => open(c._id)}>Quản lý</button>
          <button className="gray" onClick={() => { const t = prompt('Tên mới', c.title); if (t) run(() => api(`/courses/${c._id}`, 'PUT', { title: t })); }}>Sửa tên</button>
          <button className="red" onClick={() => confirm('Xóa khóa học?') && run(() => api(`/courses/${c._id}`, 'DELETE'))}>Xóa</button>
        </div>
      ))}
    </>
  );
}
