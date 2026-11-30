const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  text: { type: String, required: true },
  verdict: {
    type: String,
    enum: ['Supported', 'Misleading', 'Unverifiable', 'Pending'],
    default: 'Pending'
  },
  explanation: { type: String },
  sources: [{
    name: { type: String },
    url: { type: String }
  }],
  status: {
    type: String,
    enum: ['Pending', 'Reviewed', 'Published'],
    default: 'Pending'
  },
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  language: {
    type: String,
    enum: ['en', 'hi', 'kn', 'ta', 'te'],
    default: 'en'
  },
  category: { type: String },
  reviewNote: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Claim', claimSchema);
