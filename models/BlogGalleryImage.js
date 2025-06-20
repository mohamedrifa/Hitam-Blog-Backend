// models/BlogGalleryImage.js
const mongoose = require('mongoose');

const blogGalleryImageSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  blog_id: {
    type: String,
    ref: 'Blog',
    required: true,
  },
  image_url: String,
  caption: String,
  alt_text: String,
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('BlogGalleryImage', blogGalleryImageSchema);


