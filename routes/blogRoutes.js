const express = require('express');
const router = express.Router();
const blogCtrl = require('../controllers/blogController');

router.post('/', blogCtrl.createBlog);
router.get('/', blogCtrl.getAllBlogs);

router.get('/published', blogCtrl.getBlogsByWebsite);
router.get('/slug/:slug', blogCtrl.getBlogBySlug);
router.put('/:id', blogCtrl.updateBlog);
router.delete('/:id', blogCtrl.deleteBlog);
router.get('/all', blogCtrl.getAllBlogsByUser);       
router.get('/drafts', blogCtrl.getDraftsByUser);     
             


module.exports = router;
