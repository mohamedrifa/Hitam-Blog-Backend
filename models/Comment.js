const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  blog_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
  name: String,
  email: String,
  content: String,
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Comment', schema);
