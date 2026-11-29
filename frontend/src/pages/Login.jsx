import { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({ name: '', email: '', password: '', role: 'student' });
  const [msg, setMsg] = useState('');
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async () => {
    try { login(await api(reg ? '/auth/register' : '/auth/login', 'POST', f)); }
    catch (e) { setMsg(e.message); }
  };
  return (
    <div className="card login">
      <h2>{reg ? 'Đăng ký' : 'Đăng nhập'}</h2>
      {reg && <input placeholder="Họ tên" value={f.name} onChange={set('name')} />}
      <input placeholder="Email" value={f.email} onChange={set('email')} />
      <input type="password" placeholder="Mật khẩu (tối thiểu 6 ký tự)" value={f.password} onChange={set('password')} />
      {reg && <select value={f.role} onChange={set('role')}><option value="student">Sinh viên</option><option value="teacher">Giảng viên</option></select>}
      <p className="msg">{msg}</p>
      <button onClick={submit}>{reg ? 'Đăng ký' : 'Đăng nhập'}</button>
      <button className="gray" onClick={() => { setReg(!reg); setMsg(''); }}>{reg ? 'Đã có tài khoản' : 'Tạo tài khoản'}</button>
    </div>
  );
}
