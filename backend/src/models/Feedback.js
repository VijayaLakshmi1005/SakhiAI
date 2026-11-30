const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String },
  email: { type: String },
  type: {
    type: String,
    enum: ['general', 'bug', 'feature', 'complaint', 'praise'],
    default: 'general'
  },
  message: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5 },
  status: {
    type: String,
    enum: ['new', 'reviewed', 'resolved'],
    default: 'new'
  },
  adminResponse: { type: String },
  language: { type: String, default: 'en' }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);
