const Job = require('../models/job');
const Apply = require('../models/apply');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

// Upload new job 
const transporter = nodemailer.createTransport({
  host: 'smtp.hitamvidhya.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.SERVERBYT_EMAIL_USER,
    pass: process.env.SERVERBYT_EMAIL_PASSWORD,
  },
});

// Apply to a Job
// Apply to a Job (with job title in email)
exports.applyToJob = async (req, res) => {
  console.log("🚀 /api/jobs/apply HIT");
  console.log("📨 Payload received:", req.body);

  try {
    const { name, email, phone, jobId, resumeLink } = req.body;

    if (!name || !email || !phone || !jobId || !resumeLink) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // 1) Fetch job to get title (and other fields)
    const job = await Job.findById(jobId).lean();
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // 2) Save application
    const application = await Apply.create({ name, email, phone, jobId, resumeLink });

    // 3) Send email with job title (and company/location if you like)
    const mailOptions = {
      from: `"Job Portal" <${process.env.SERVERBYT_EMAIL_USER}>`,
      to: 'prasanna.s@hitamgroups.com',
      subject: `New Job Application: ${job.jobTitle} — ${name}`,
      html: `
        <h3>New Job Application Submitted</h3>
        <p><strong>Job Title:</strong> ${job.jobTitle}</p>
        <p><strong>Company:</strong> ${job.company || '-'}</p>
        <p><strong>Location:</strong> ${job.location || '-'}</p>
        <hr/>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Resume Link:</strong> <a href="${resumeLink}" target="_blank" rel="noreferrer">View Resume</a></p>
        <p style="font-size:12px;color:gray;">Submitted on ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    return res.status(201).json({
      success: true,
      message: 'Application submitted and email sent to admin',
      data: { applicationId: application._id }
    });

  } catch (err) {
    console.error('🔥 Apply error:', err);
    return res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};

// Get all applications (with job details)
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Apply.find().populate('jobId');

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (err) {
    console.error('Fetch applications error:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};


exports.uploadJob = async (req, res) => {
  try {
    const {
      jobTitle,
      company,
      location,
      jobDescription,
      jobType,
      salary
    } = req.body;



    // Validate required fields
    if (!jobTitle || !company || !location || !jobDescription) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const newJob = new Job({
      jobTitle,
      company,
      location,
      jobDescription,
      jobType,
      salary
    });

    await newJob.save();

    res.status(201).json({
      success: true,
      message: 'Job uploaded successfully',
      data: newJob
    });
  } catch (err) {
    console.error('Error uploading job:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getAllJobs = async (req, res) => {
  try {
    const { company } = req.query;

    console.log("check this working in log");

    // Build query object
    const query = {};
    if (company) {
      query.company = { $regex: new RegExp(company, 'i') }; // case-insensitive match
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (err) {
    console.error('Error fetching jobs:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
