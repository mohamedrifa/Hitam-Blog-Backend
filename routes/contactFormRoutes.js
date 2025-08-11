const express = require('express');
const router = express.Router();
const contactFormController = require('../controllers/contactFormController');

// Route to submit the contact form
router.post('/submit', contactFormController.submitContactForm);

module.exports = router;