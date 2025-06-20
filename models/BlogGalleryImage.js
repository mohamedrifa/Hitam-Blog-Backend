const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  blog_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
  image_url: String,
  caption: String,
  alt_text: String,
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('BlogGalleryImage', schema);
