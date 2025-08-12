const nodemailer = require('nodemailer');
const { Contact } = require('../models/contact');
const dotenv = require('dotenv');
dotenv.config();




const transporter = nodemailer.createTransport({
  host: 'smtp.hitamvidhya.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.SERVERBYT_EMAIL_USER,
    pass: process.env.SERVERBYT_EMAIL_PASSWORD,
  },
});

exports.submitContactForm = async (req, res) => {
  const { name, email, message } = req.body;

  try {
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // 1. Save to DB
    const newContact = await Contact.create({ name, email, message });



    // 2. Send email to admin
    const mailOptions = {
      from: `"Hitam Contact Form" <${process.env.SERVERBYT_EMAIL_USER}>`,
      to: 'prasanna.s@hitamgroups.com', // destination email
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h3>New Message from Contact Form</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br/>${message}</p>
        <hr/>
        <p style="font-size: 12px; color: gray;">Sent on ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: 'Message sent successfully!' });

  } catch (err) {
    console.error('Contact form error:', err);
    res.status(500).json({ success: false, message: 'Server Error, please try again later.' });
  }
};
