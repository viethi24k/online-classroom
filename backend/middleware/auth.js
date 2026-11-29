const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Chưa đăng nhập' });
  let id;
  try { id = jwt.verify(token, process.env.JWT_SECRET).id; }
  catch { return res.status(401).json({ message: 'Token không hợp lệ' }); }
  const user = await User.findById(id);
  if (!user || user.isLocked) return res.status(403).json({ message: 'Tài khoản không hợp lệ hoặc đã bị khóa' });
  req.user = user;
  next();
};

exports.role = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Không có quyền truy cập' });

exports.errorHandler = (err, req, res, next) => {
  let status = err.status || 500, message = err.message;
  if (err.code === 11000) { status = 400; message = 'Dữ liệu đã tồn tại'; }
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  res.status(status).json({ message });
};
