const mongoose = require('mongoose');

const symptomRuleSchema = new mongoose.Schema({
  symptom: { type: String, required: true, trim: true },
  keywords: [String],
  urgency: {
    type: String,
    enum: ['safe', 'monitor', 'seek_care', 'emergency'],
    required: true
  },
  guidance: { type: String, required: true },
  emergencyInstruction: { type: String },
  emergencyFlag: { type: Boolean, default: false },
  trimesterRelevance: {
    type: [String],
    enum: ['All', 'First', 'Second', 'Third'],
    default: ['All']
  },
  relatedSymptoms: [String],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('SymptomRule', symptomRuleSchema);
