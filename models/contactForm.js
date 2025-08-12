const mongoose = require("mongoose");

const ContactFormSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, trim: true },
  company: { type: String, trim: true },
  website: { type: String, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  countryCode: { type: String, required: true, default: "+91" },
  phone: { type: String, required:true, trim: true },
  services: { type: String, trim: true },
  companySize: { type: String, trim: true },
  hearAbout: { type: String, trim: true },
  message: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model("ContactForm", ContactFormSchema);
