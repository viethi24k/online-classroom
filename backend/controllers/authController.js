const jwt = require('jsonwebtoken');
const User = require('../models/User');
const sign = u => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const out = u => ({ token: sign(u), user: { id: u._id, name: u.name, email: u.email, role: u.role } });

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const r = role === 'teacher' ? 'teacher' : 'student'; // không cho tự đăng ký admin
  const u = await User.create({ name, email, password, role: r });
  res.status(201).json(out(u));
};
exports.login = async (req, res) => {
  const u = await User.findOne({ email: (req.body.email || '').toLowerCase() });
  if (!u || !(await u.match(req.body.password || '')))
    return res.status(400).json({ message: 'Sai email hoặc mật khẩu' });
  if (u.isLocked) return res.status(403).json({ message: 'Tài khoản đã bị khóa' });
  res.json(out(u));
};
exports.me = (req, res) => res.json(req.user);
