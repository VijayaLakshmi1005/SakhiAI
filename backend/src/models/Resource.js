const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  body: { type: String, required: true },
  summary: { type: String, maxlength: 300 },
  category: {
    type: String,
    enum: ['Nutrition', 'Checkups', 'Safety', 'Wellness', 'Emergency', 'Mental Health', 'Labor & Delivery', 'Postpartum'],
    required: true
  },
  trimester: {
    type: String,
    enum: ['All', 'First', 'Second', 'Third'],
    default: 'All'
  },
  language: {
    type: String,
    enum: ['en', 'hi', 'kn', 'ta', 'te'],
    default: 'en'
  },
  tags: [String],
  source: { type: String },
  imageUrl: { type: String },
  status: { type: String, enum: ['Published', 'Draft', 'Archived'], default: 'Draft' },
  authorNote: { type: String },
  viewCount: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

resourceSchema.index({ category: 1, language: 1, status: 1 });

module.exports = mongoose.model('Resource', resourceSchema);
