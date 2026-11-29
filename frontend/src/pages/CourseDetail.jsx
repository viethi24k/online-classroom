import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../AuthContext';

function GradeBox({ a, s, run }) {
  const [g, setG] = useState(s.grade ?? '');
  return (
    <div className="card">
      <b>{s.student?.name}</b> <small>{s.student?.email}</small>
      <p>{s.text} {s.link && <a href={s.link} target="_blank" rel="noreferrer">{s.link}</a>}</p>
      <div className="row">
        <input type="number" min="0" max="10" placeholder="Điểm" value={g} onChange={e => setG(e.target.value)} />
        <button onClick={() => run(() => api(`/assignments/${a._id}/grade`, 'PUT', { studentId: s.student._id, grade: Number(g) }))}>Chấm</button>
      </div>
    </div>
  );
}

function Submit({ a, run }) {
  const [t, setT] = useState('');
  const [l, setL] = useState('');
  const mine = a.submissions[0];
  return (
    <div>
      {mine && <p>Đã nộp. Điểm: <b>{mine.grade ?? 'Chưa chấm'}</b></p>}
      <textarea placeholder="Nội dung bài làm" value={t} onChange={e => setT(e.target.value)} />
      <input placeholder="Link file (Drive, GitHub...)" value={l} onChange={e => setL(e.target.value)} />
      <button onClick={() => run(() => api(`/assignments/${a._id}/submit`, 'POST', { text: t, link: l }))}>{mine ? 'Nộp lại' : 'Nộp bài'}</button>
    </div>
  );
}

export default function CourseDetail({ id, back }) {
  const { user } = useAuth();
  const teacher = user.role === 'teacher';
  const student = user.role === 'student';
  const [c, setC] = useState(null);
  const [as, setAs] = useState([]);
  const [sts, setSts] = useState([]);
  const [msg, setMsg] = useState('');
  const [m, setM] = useState({ title: '', type: 'pdf', url: '', content: '' });
  const [a, setA] = useState({ title: '', description: '', dueDate: '' });
  const load = async () => {
    try {
      setC(await api(`/courses/${id}`));
      setAs(await api(`/courses/${id}/assignments`));
      if (teacher) setSts(await api(`/courses/${id}/students`));
    } catch (e) { setMsg(e.message); }
  };
  useEffect(() => { load(); }, [id]);
  const run = async fn => { try { await fn(); setMsg(''); load(); } catch (e) { setMsg(e.message); } };
  if (!c) return <p>Đang tải... <span className="msg">{msg}</span></p>;
  return (
    <>
      <button className="gray" onClick={back}>← Quay lại</button>
      <h2>{c.title}</h2>
      <p>{c.description}</p>
      <p className="msg">{msg}</p>

      <h3>Tài liệu</h3>
      {c.materials.map(x => (
        <div className="card" key={x._id}>
          <b>{x.title}</b> <small>[{x.type}]</small>
          {x.url && <div><a href={x.url} target="_blank" rel="noreferrer">Mở / tải tài liệu</a></div>}
          {x.content && <p>{x.content}</p>}
        </div>
      ))}
      {teacher && (
        <div className="card">
          <b>Thêm tài liệu</b>
          <input placeholder="Tiêu đề" value={m.title} onChange={e => setM({ ...m, title: e.target.value })} />
          <select value={m.type} onChange={e => setM({ ...m, type: e.target.value })}>
            <option value="pdf">PDF (link)</option><option value="video">Video (link)</option><option value="text">Bài đọc</option>
          </select>
          <input placeholder="Link (PDF/Video)" value={m.url} onChange={e => setM({ ...m, url: e.target.value })} />
          <textarea placeholder="Nội dung bài đọc" value={m.content} onChange={e => setM({ ...m, content: e.target.value })} />
          <button onClick={() => run(() => api(`/courses/${id}/materials`, 'POST', m))}>Thêm</button>
        </div>
      )}

      <h3>Bài tập</h3>
      {as.map(x => (
        <div className="card" key={x._id}>
          <b>{x.title}</b> <small>Hạn: {x.dueDate ? new Date(x.dueDate).toLocaleDateString('vi-VN') : 'không'}</small>
          <p>{x.description}</p>
          {student && <Submit a={x} run={run} />}
          {teacher && x.submissions.map(s => <GradeBox key={s._id} a={x} s={s} run={run} />)}
          {teacher && x.submissions.length === 0 && <small>Chưa có bài nộp</small>}
        </div>
      ))}
      {teacher && (
        <div className="card">
          <b>Tạo bài tập</b>
          <input placeholder="Tiêu đề" value={a.title} onChange={e => setA({ ...a, title: e.target.value })} />
          <textarea placeholder="Mô tả" value={a.description} onChange={e => setA({ ...a, description: e.target.value })} />
          <input type="date" value={a.dueDate} onChange={e => setA({ ...a, dueDate: e.target.value })} />
          <button onClick={() => run(() => api(`/courses/${id}/assignments`, 'POST', a))}>Tạo</button>
        </div>
      )}

      {teacher && (
        <>
          <h3>Sinh viên đã ghi danh ({sts.length})</h3>
          <div className="card">
            <table><tbody>{sts.map(s => <tr key={s._id}><td>{s.name}</td><td>{s.email}</td></tr>)}</tbody></table>
          </div>
        </>
      )}
    </>
  );
}
