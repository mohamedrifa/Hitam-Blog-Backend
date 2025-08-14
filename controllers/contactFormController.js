// controllers/contactController.js
const nodemailer = require('nodemailer');
const ContactForm = require('../models/contactForm');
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
  authMethod: 'LOGIN',              
  tls: { minVersion: 'TLSv1.2' },   
});


transporter.verify()
  .then(() => console.log('SMTP ready'))
  .catch(err => console.error('SMTP verify failed:', err.message));

exports.submitContactForm = async (req, res) => {
  console.log('Contact form submission received:', req.body);

  try {
    const {
      firstName, lastName, company, website, email,
      countryCode, phone, services, companySize, hearAbout, message
    } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ message: 'First name, last name, and email are required' });
    }

    const entry = new ContactForm({
      firstName, lastName, company, website, email,
      countryCode, phone, services, companySize, hearAbout, message
    });

    await entry.save();

    res.status(201).json({ message: 'Contact form submitted successfully' });

    const safe = escapeHtml;
    const mailOptions = {
      from: `"Hitam Contact Form" <${process.env.SERVERBYT_EMAIL_USER}>`,  // must match auth user
      to: 'prasanna.s@hitamgroups.com',
      subject: `New Contact Form Submission from ${firstName}`,
      html: `
        <h3>New Message from Contact Form</h3>
        <p><strong>Name:</strong> ${safe(firstName)} ${safe(lastName)}</p>
        <p><strong>Email:</strong> ${safe(email)}</p>
        <p><strong>Mobile:</strong> ${safe(countryCode || '')} ${safe(phone || '')}</p>
        <p><strong>Company:</strong> ${safe(company || '-')}</p>
        <p><strong>Website:</strong> ${safe(website || '-')}</p>
        <p><strong>Service:</strong> ${safe(services || '-')}</p>
        <p><strong>Company Size:</strong> ${safe(companySize || '-')}</p>
        <p><strong>Heard About:</strong> ${safe(hearAbout || '-')}</p>
        <p><strong>Message:</strong><br/>${safe(message || '-').replace(/\n/g, '<br/>')}</p>
        <hr/>
        <p style="font-size:12px;color:gray">Sent on ${new Date().toLocaleString()}</p>
      `,
    };

    transporter.sendMail(mailOptions).catch(err => {
      console.error('Contact email send failed:', err?.code || err?.message || err);
    });

  } catch (err) {
    console.error('Contact form error:', err);
    res.status(500).json({ error: 'Server Error, please try again later.' });
  }
};

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[m]));
}
