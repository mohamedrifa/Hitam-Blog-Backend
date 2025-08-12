const ContactForm = require("../models/contactForm");

exports.submitContactForm = async (req, res) => {
  try {
    const {
      firstName, lastName, company, website, email,
      countryCode, phone, services, companySize, hearAbout, message
    } = req.body;

    const existing = await ContactForm.find
    if (existing){
        return res.status(400).json({ error: 'Email already exists' });
    }

    const contactForm = new ContactForm({
      firstName, lastName, company, website, email,
      countryCode, phone, services, companySize, hearAbout, message
    });

    await contactForm.save();
    res.status(201).json({ message: 'Contact form submitted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}