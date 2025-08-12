const Job = require('../models/job');
const Apply = require('../models/apply');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

// Upload new job 
const transporter = nodemailer.createTransport({
  service: 'gmail', // or use host: 'smtp.gmail.com'
  host: 'smtp.gmail.com',
  port: 465, // use 587 if secure is false
  secure: true, // true for port 465, false for port 587
  auth: {
    user: 'hitamvidhyadigital@gmail.com', // your Gmail address
    pass: 'uouy pgak fqwo aamb', // App Password from Google, NOT your Gmail password
  },
});

const sendMail = async (mailto, subject, htmlContent) => {
  try {
    await transporter.sendMail({
      from: `"Job Portal" <${process.env.SERVERBYT_EMAIL_USER}>`,
      to: mailto,   
      subject: subject,
      html: htmlContent,
    });
    return { success: true, message: 'Email sent successfully' };
  } catch (error) { 
    console.error('Error sending email:', error);
    return { success: false, message: 'Failed to send email', error: error.message };
  }
};

exports.applyToJob = async (req, res) => {
  console.log("🚀 /api/jobs/apply HIT");
  console.log("📨 Payload received:", req.body);

  try {
    const { name, email, phone, jobId, resumeLink } = req.body;

    // Validate
    if (!name || !email || !phone || !jobId || !resumeLink) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Save to DB
    const application = new Apply({ name, email, phone, jobId, resumeLink });
    await application.save();

    const adminMailOptions = {
      from: `"Job Portal" <${process.env.SERVERBYT_EMAIL_USER}>`,
      to: 'hitamvidyadigital@gmail.com',
      subject: `New Job Application from ${name}`,
      html: `
        <h3>New Job Application Submitted</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Job ID:</strong> ${jobId}</p>
        <p><strong>Resume Link:</strong> <a href="${resumeLink}" target="_blank">View Resume</a></p>
        <hr/>
        <p style="font-size: 12px; color: gray;">Submitted on ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(adminMailOptions);

    const userMailOptions = {
      from: `"Job Portal" <${process.env.SERVERBYT_EMAIL_USER}>`,
      to: email,
      subject: `Application Received - Thank You, ${name}`,
      html: `
        <h3>Hi ${name},</h3>
        <p>Thank you for applying for the position (Job ID: ${jobId}).</p>
        <p>We have received your application and our HR team will review it soon.</p>
        <p><strong>Summary of your application:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Phone:</strong> ${phone}</li>
          <li><strong>Resume:</strong> <a href="${resumeLink}" target="_blank">View Resume</a></li>
        </ul>
        <br/>
        <p>Best regards,</p>
        <p><strong>HR Team</strong></p>
        <hr/>
        <p style="font-size: 12px; color: gray;">This is an automated email. Please do not reply.</p>
      `
    };

    await transporter.sendMail(userMailOptions);

    // Response to frontend
    res.status(201).json({
      success: true,
      message: 'Application submitted, email sent to admin and applicant'
    });

  } catch (err) {
    console.error('🔥 Apply error:', err);
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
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


// controllers/jobController.js
exports.uploadJob = async (req, res) => {
  try {
    const {
      jobTitle,
      company,
      location,
      jobDescription,
      jobType,
      salary,
      experience
    } = req.body;

    // Validate required fields
    if (!jobTitle || !company || !location || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields'
      });
    }

    // Create and save job to DB
    const newJob = new Job({
      jobTitle,
      company,
      location,
      jobDescription,
      jobType,
      salary,
      experience,
    });

    await newJob.save();

    res.status(201).json({
      success: true,
      message: 'Job uploaded successfully',
      data: newJob
    });

  } catch (err) {
    console.error('Error uploading job:', err);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: err.message
    });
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

exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validate required fields
    if (!updateData.jobTitle || !updateData.company || !updateData.location || !updateData.jobDescription) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const updatedJob = await Job.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      data: updatedJob
    });
  } catch (err) {
    console.error('Error updating job:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
}

exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedJob = await Job.findByIdAndDelete(id);

    if (!deletedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (err) {
    console.error('Error deleting job:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
