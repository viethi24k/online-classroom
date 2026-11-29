import { useEffect, useState } from 'react';
import { api } from '../api';

export function Users() {
  const [list, setList] = useState([]);
  const load = () => api('/admin/users').then(setList);
  useEffect(() => { load(); }, []);
  const toggle = async id => { await api(`/admin/users/${id}/lock`, 'PUT'); load(); };
  return (
    <>
      <h2>Quản lý người dùng</h2>
      <div className="card">
        <table>
          <thead><tr><th>Tên</th><th>Email</th><th>Vai trò</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>
            {list.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                <td>{u.isLocked ? 'Đã khóa' : 'Hoạt động'}</td>
                <td>{u.role !== 'admin' && <button className={u.isLocked ? '' : 'red'} onClick={() => toggle(u._id)}>{u.isLocked ? 'Mở khóa' : 'Khóa'}</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function Categories() {
  const [list, setList] = useState([]);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const load = () => api('/categories').then(setList);
  useEffect(() => { load(); }, []);
  const run = async fn => { try { await fn(); setMsg(''); setName(''); load(); } catch (e) { setMsg(e.message); } };
  return (
    <>
      <h2>Quản lý danh mục khóa học</h2>
      <div className="card">
        <div className="row">
          <input placeholder="Tên danh mục mới" value={name} onChange={e => setName(e.target.value)} />
          <button onClick={() => run(() => api('/admin/categories', 'POST', { name }))}>Thêm</button>
        </div>
        <p className="msg">{msg}</p>
        <table>
          <tbody>
            {list.map(c => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>
                  <button className="gray" onClick={() => { const n = prompt('Tên mới', c.name); if (n) run(() => api(`/admin/categories/${c._id}`, 'PUT', { name: n })); }}>Sửa</button>
                  <button className="red" onClick={() => run(() => api(`/admin/categories/${c._id}`, 'DELETE'))}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
