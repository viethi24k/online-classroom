const User = require('../models/User');
const Category = require('../models/Category');

exports.users = async (req, res) => res.json(await User.find().select('-password'));
exports.toggleLock = async (req, res) => {
  const u = await User.findById(req.params.id);
  if (!u) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
  if (u.role === 'admin') return res.status(400).json({ message: 'Không thể khóa admin' });
  u.isLocked = !u.isLocked;
  await u.save();
  res.json({ id: u._id, isLocked: u.isLocked });
};
exports.categories = async (req, res) => res.json(await Category.find());
exports.createCategory = async (req, res) => res.status(201).json(await Category.create({ name: req.body.name }));
exports.updateCategory = async (req, res) => res.json(await Category.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true }));
exports.deleteCategory = async (req, res) => { await Category.findByIdAndDelete(req.params.id); res.json({ message: 'Đã xóa danh mục' }); };
