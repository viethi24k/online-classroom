const mongoose = require('mongoose');
const s = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }
}, { timestamps: true });
s.index({ student: 1, course: 1 }, { unique: true });
module.exports = mongoose.model('Enrollment', s);
