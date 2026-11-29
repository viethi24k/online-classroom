const mongoose = require('mongoose');
module.exports = mongoose.model('Course', new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  materials: [{
    title: String,
    type: { type: String, enum: ['pdf', 'video', 'text'], default: 'text' },
    url: String,
    content: String
  }]
}, { timestamps: true }));
