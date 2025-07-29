const {default: mongoose} = require('mongoose');

const jobSchema= new mongoose.Schema({
    jobTitle:{type:String, required:true},
    company:{type :String, required:true},
    location:{type :String, required:true},
    jobDescription:{type: String, required:true},
    jobType:{type :String},
    salary:{type :String}

});

module.exports = mongoose.model('Job', jobSchema);
