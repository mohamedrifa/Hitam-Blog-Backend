const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  blog_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
  email: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
});

schema.index({ blog_id: 1, email: 1 }, { unique: true });

module.exports = mongoose.model('Like', schema);
