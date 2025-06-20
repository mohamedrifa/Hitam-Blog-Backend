const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  slug: { type: String, unique: true, required: true },
  content: String,
  cover_image_url: String,
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  published_at: Date,
  website_code: String,
  website_name: String,
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Blog', blogSchema);
