const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const s = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ['admin', 'teacher', 'student'], default: 'student' },
  isLocked: { type: Boolean, default: false }
}, { timestamps: true });
s.pre('save', async function (next) {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
  next();
});
s.methods.match = function (p) { return bcrypt.compare(p, this.password); };
module.exports = mongoose.model('User', s);
