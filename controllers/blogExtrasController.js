const Comment = require('../models/Comment');
const Like = require('../models/Like');



exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ blog_id: req.params.blogId }).populate('user_id', 'name');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.addComment = async (req, res) => {
  try {
    const { blog_id, name, email, content } = req.body;
    const comment = await new Comment({ blog_id, name, email, content }).save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.likeBlog = async (req, res) => {
  try {
    const { blog_id, email } = req.body;
    await Like.findOneAndUpdate(
      { blog_id, email },
      {},
      { upsert: true, new: true }
    );
    res.json({ liked: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.unlikeBlog = async (req, res) => {
  try {
    const { blog_id, email } = req.body;
    await Like.findOneAndDelete({ blog_id, email });
    res.json({ liked: false });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getLikeCount = async (req, res) => {
  try {
    const count = await Like.countDocuments({ blog_id: req.params.blogId });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
