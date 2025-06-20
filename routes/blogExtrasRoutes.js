const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/blogExtrasController');

router.get('/comments/:blogId', ctrl.getComments);
router.delete('/likes', ctrl.unlikeBlog);
router.get('/likes/count/:blogId', ctrl.getLikeCount);
router.post('/comments', ctrl.addComment);
router.post('/likes', ctrl.likeBlog);

module.exports = router;
