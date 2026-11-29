const Assignment = require('../models/Assignment');
const Enrollment = require('../models/Enrollment');
const { getOwn } = require('./courseController');

const err = (status, message) => Object.assign(new Error(message), { status });

exports.create = async (req, res) => {
  await getOwn(req.params.id, req.user);
  const { title, description, dueDate } = req.body;
  res.status(201).json(await Assignment.create({ course: req.params.id, title, description, dueDate }));
};
exports.list = async (req, res) => {
  const list = await Assignment.find({ course: req.params.id }).populate('submissions.student', 'name email');
  if (req.user.role === 'student') // sinh viên chỉ thấy bài của mình
    return res.json(list.map(a => ({ ...a.toObject(), submissions: a.submissions.filter(s => String(s.student._id) === String(req.user._id)) })));
  res.json(list);
};
exports.submit = async (req, res) => {
  const a = await Assignment.findById(req.params.id);
  if (!a) throw err(404, 'Không tìm thấy bài tập');
  if (!(await Enrollment.exists({ student: req.user._id, course: a.course }))) throw err(403, 'Bạn chưa ghi danh khóa học này');
  const { text, link } = req.body;
  const old = a.submissions.find(s => String(s.student) === String(req.user._id));
  if (old) Object.assign(old, { text, link, submittedAt: new Date() });
  else a.submissions.push({ student: req.user._id, text, link });
  await a.save();
  res.status(201).json({ message: 'Đã nộp bài' });
};
exports.grade = async (req, res) => {
  const a = await Assignment.findById(req.params.id);
  if (!a) throw err(404, 'Không tìm thấy bài tập');
  await getOwn(a.course, req.user);
  const s = a.submissions.find(x => String(x.student) === String(req.body.studentId));
  if (!s) throw err(404, 'Sinh viên chưa nộp bài');
  s.grade = req.body.grade;
  await a.save();
  res.json({ message: 'Đã chấm điểm' });
};
exports.myGrades = async (req, res) => {
  const list = await Assignment.find({ 'submissions.student': req.user._id }).populate('course', 'title');
  res.json(list.map(a => ({ assignment: a.title, course: a.course.title, grade: a.submissions.find(s => String(s.student) === String(req.user._id)).grade ?? null })));
};
