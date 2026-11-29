const mongoose = require('mongoose');
module.exports = mongoose.model('Assignment', new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  description: String,
  dueDate: Date,
  submissions: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    link: String,
    grade: Number,
    submittedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true }));
