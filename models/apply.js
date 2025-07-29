const { default: mongoose } = require('mongoose');

const applySchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  resumeLink: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Apply', applySchema);
