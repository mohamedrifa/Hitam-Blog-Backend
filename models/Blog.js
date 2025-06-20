// models/Blog.js
const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  user_id: {
    type: String, // You can also use mongoose.Schema.Types.ObjectId if referencing MongoDB _id
    ref: 'User',
    required: true,
  },
  title: String,
  slug: {
    type: String,
    unique: true,
    required: true,
  },
  content: String,
  cover_image_url: String,
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft',
  },
  published_at: Date,
  website_code: String,
  website_name: String,
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: Date,
});

module.exports = mongoose.model('Blog', blogSchema);
