const express = require('express');
const router = express.Router();
const blogCtrl = require('../controllers/blogController');

// ✅ Specific routes FIRST
router.post('/', blogCtrl.createBlog);
router.get('/published', blogCtrl.getBlogsByUserPublished);
router.get('/website', blogCtrl.getBlogsByWebsite);
router.get('/slug/:slug', blogCtrl.getBlogBySlug);
router.get('/all', blogCtrl.getAllBlogsByUser);
router.get('/drafts', blogCtrl.getDraftsByUser);

// ✅ More generic routes LAST
router.get('/', blogCtrl.getAllBlogs);
router.get('/:id', blogCtrl.getById);
router.put('/:id', blogCtrl.updateBlog);
router.delete('/:id', blogCtrl.deleteBlog);

module.exports = router;
