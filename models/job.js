const e = require('express');
const {default: mongoose} = require('mongoose');

const jobSchema= new mongoose.Schema({
    jobTitle:{type:String, required:true},
    company:{type :String, required:true},
    location:{type :String, required:true},
    jobDescription:{type: String, required:true},
    jobType:{type :String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship'], default: 'Full-time', required: true},
    salary:{type :String , enum: ['Below 20k', '20k-50k', '50k-80k', '80k-1L', '1L+'], default: 'Below 20k', required: true},
    experience:{type :String,enum: ['Fresher', '1-3 years', '3-5 years', '5+ years'], default: 'Fresher', required: true}

});

module.exports = mongoose.model('Job', jobSchema);
