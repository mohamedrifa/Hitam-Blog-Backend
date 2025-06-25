const Blog = require('../models/Blog');
const BlogGalleryImage = require('../models/BlogGalleryImage');

exports.createBlog = async (req, res) => {
  try {
    const {
      title, slug, content, cover_image_url, status,
      published_at, website_code, website_name, user_id, galleryImages
    } = req.body;

    const blog = await new Blog({
      title, slug, content, cover_image_url, status,
      published_at, website_code, website_name, user_id
    }).save();

    if (Array.isArray(galleryImages)) {
      await Promise.all(galleryImages.slice(0, 3).map(img =>
        new BlogGalleryImage({
          blog_id: blog._id,
          image_url: img.image_url,
          caption: img.caption,
          alt_text: img.alt_text,
        }).save()
      ));
    }

    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, website_code } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (website_code) filter.website_code = website_code;

    // Count total documents with filter
    const count = await Blog.countDocuments(filter);

    // Get paginated blogs with filter
    const blogs = await Blog.find(filter)
      .sort({ created_at: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      count,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(count / limit),
      blogs
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.getDraftsByUser = async (req, res) => {
  try {
    const { user_id } = req.query;
    const drafts = await Blog.find({ status: 'draft', user_id });
    res.json(drafts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.getBlogsByUserPublished = async (req, res) => {
  try {
    const { user_id } = req.query;
   
    const drafts = await Blog.find({ status: 'published', user_id });
    res.json(drafts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBlogsByWebsite = async (req, res) => {
  try {
    const { site } = req.query;
    const blogs = await Blog.find({ website_code: site, status: 'published' }).sort({ published_at: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ error: 'Not found' });

    const galleryImages = await BlogGalleryImage.find({ blog_id: blog._id });
    res.json({ blog, galleryImages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const updated = await Blog.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updated_at: new Date() },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById= async(req,res)=>{

  try {
    const blog = await Blog.findOne({ _id: req.params.id });
    if (!blog) return res.status(404).json({ error: 'Not found' });

    const galleryImages = await BlogGalleryImage.find({ blog_id: blog._id });
    res.json({ blog, galleryImages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

}

exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    await BlogGalleryImage.deleteMany({ blog_id: req.params.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllBlogsByUser = async (req, res) => {
  try {
    const userId = req.query.user_id;
    const isAdmin = req.query.role === 'admin';

    const blogs = isAdmin
      ? await Blog.find().sort({ created_at: -1 })
      : await Blog.find({ user_id: userId }).sort({ created_at: -1 });

    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) return res.status(404).json({ error: 'Blog not found' });

    if (String(blog.user_id) !== req.body.user_id)
      return res.status(403).json({ error: 'Unauthorized to edit this blog' });

    blog.set({ ...req.body, updated_at: new Date() });
    await blog.save();

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
