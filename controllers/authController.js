const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ error: 'Email already exists' });

  const password_hash = await bcrypt.hash(password, 10);
  const user = await new User({ name, email, password_hash }).save();

  res.status(201).json({ message: 'User created', user_id: user._id });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: 'User not found' });

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) return res.status(400).json({ error: 'Invalid password' });

  res.json({
    message: 'Login successful',
    user: { _id: user._id, name: user.name, email: user.email, role: user.role }
  });
};
