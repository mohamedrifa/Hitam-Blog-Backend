const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');



router.post('/apply-job',jobController.applyToJob);
// Upload new job
router.post('/upload', jobController.uploadJob);
// Route to apply to a job

router.get('/all', jobController.getAllJobs);

// Route to get all applications
router.get('/applications', jobController.getAllApplications);

router.put('/update/:id', jobController.updateJob);
router.delete('/delete/:id', jobController.deleteJob);
module.exports = router;
