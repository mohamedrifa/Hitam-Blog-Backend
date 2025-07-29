const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

// Upload new job
router.post('/upload', jobController.uploadJob);
// Route to apply to a job
router.post('/apply', jobController.applyToJob);
router.get('/all', jobController.getAllJobs);

// Route to get all applications
router.get('/applications', jobController.getAllApplications);
module.exports = router;
