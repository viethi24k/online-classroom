const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const err = (status, message) => Object.assign(new Error(message), { status });
const getOwn = async (id, user) => {
  const c = await Course.findById(id);
  if (!c) throw err(404, 'Không tìm thấy khóa học');
  if (user.role !== 'admin' && String(c.teacher) !== String(user._id)) throw err(403, 'Không phải khóa học của bạn');
  return c;
};
exports.getOwn = getOwn;

exports.list = async (req, res) => {
  const q = req.query.category ? { category: req.query.category } : {};
  res.json(await Course.find(q).populate('teacher', 'name').populate('category', 'name'));
};
exports.mine = async (req, res) => res.json(await Course.find({ teacher: req.user._id }).populate('category', 'name'));
exports.get = async (req, res) => {
  const c = await Course.findById(req.params.id).populate('teacher', 'name').populate('category', 'name');
  if (!c) throw err(404, 'Không tìm thấy khóa học');
  res.json(c);
};
exports.create = async (req, res) => {
  const { title, description, category } = req.body;
  res.status(201).json(await Course.create({ title, description, category, teacher: req.user._id }));
};
exports.update = async (req, res) => {
  const c = await getOwn(req.params.id, req.user);
  const { title, description, category } = req.body;
  Object.assign(c, { title: title ?? c.title, description: description ?? c.description, category: category ?? c.category });
  res.json(await c.save());
};
exports.remove = async (req, res) => {
  const c = await getOwn(req.params.id, req.user);
  await Enrollment.deleteMany({ course: c._id });
  await c.deleteOne();
  res.json({ message: 'Đã xóa khóa học' });
};
exports.addMaterial = async (req, res) => {
  const c = await getOwn(req.params.id, req.user);
  c.materials.push(req.body); // {title, type: pdf|video|text, url, content}
  res.status(201).json(await c.save());
};
exports.enroll = async (req, res) => {
  if (!(await Course.exists({ _id: req.params.id }))) throw err(404, 'Không tìm thấy khóa học');
  res.status(201).json(await Enrollment.create({ student: req.user._id, course: req.params.id }));
};
exports.students = async (req, res) => {
  await getOwn(req.params.id, req.user);
  const list = await Enrollment.find({ course: req.params.id }).populate('student', 'name email');
  res.json(list.map(e => e.student));
};
exports.myCourses = async (req, res) => {
  const list = await Enrollment.find({ student: req.user._id }).populate({ path: 'course', populate: { path: 'teacher', select: 'name' } });
  res.json(list.map(e => e.course));
};
