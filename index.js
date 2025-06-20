const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

// Import models
const User = require('./models/User');
const Blog = require('./models/Blog');
const BlogGalleryImage = require('./models/BlogGalleryImage');

// MongoDB connection
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.once('open', async () => {
  console.log('✅ Connected to MongoDB');

  try {
    // 1. Create a new user
    const userId = uuidv4();
    const user = new User({
      id: userId,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password_hash: 'hashed_password_here',
      role: 'editor',
      created_at: new Date(),
    });
    await user.save();
    console.log('👤 User created:', user);

    // 2. Create a new blog
    const blogId = uuidv4();
    const blog = new Blog({
      id: blogId,
      user_id: userId,
      title: 'My First Blog',
      slug: 'my-first-blog',
      content: 'This is the blog content.',
      cover_image_url: 'https://example.com/cover.jpg',
      status: 'published',
      published_at: new Date(),
      website_code: 'htima',
      website_name: 'HtimaLabs',
      created_at: new Date(),
      updated_at: new Date(),
    });
    await blog.save();
    console.log('📝 Blog created:', blog);

    // 3. Add gallery images to the blog
    const image1 = new BlogGalleryImage({
      id: uuidv4(),
      blog_id: blogId,
      image_url: 'https://example.com/image1.jpg',
      caption: 'Cover Image',
      alt_text: 'A nice cover image',
      created_at: new Date(),
    });

    const image2 = new BlogGalleryImage({
      id: uuidv4(),
      blog_id: blogId,
      image_url: 'https://example.com/image2.jpg',
      caption: 'Second Image',
      alt_text: 'Another image',
      created_at: new Date(),
    });

    await image1.save();
    await image2.save();
    console.log('🖼️ Gallery images added.');

    // Done
    console.log('🎉 Data setup complete!');
    process.exit();
  } catch (err) {
    console.error('❌ Error:', err);
    process.exit(1);
  }
});
