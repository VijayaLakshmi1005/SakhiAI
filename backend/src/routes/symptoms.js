const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// Rule-based symptom urgency engine
const SYMPTOM_RULES = [
  {
    id: 'heavy-bleeding',
    symptom: 'Heavy Vaginal Bleeding',
    keywords: ['heavy bleeding', 'blood', 'hemorrhage'],
    urgency: 'emergency',
    guidance: 'Heavy vaginal bleeding during pregnancy is a medical emergency.',
    emergencyInstruction: 'Call 108 (India Emergency) or go to the nearest hospital IMMEDIATELY. Do not drive yourself.',
    emergencyFlag: true
  },
  {
    id: 'severe-abdominal-pain',
    symptom: 'Severe Abdominal Pain',
    keywords: ['severe pain', 'sharp pain', 'stomach pain', 'cramps'],
    urgency: 'emergency',
    guidance: 'Severe abdominal pain during pregnancy requires immediate medical evaluation.',
    emergencyInstruction: 'Seek emergency care immediately. Call 108 or go to the nearest hospital.',
    emergencyFlag: true
  },
  {
    id: 'no-fetal-movement',
    symptom: 'No Fetal Movement',
    keywords: ['no movement', 'baby not moving', 'reduced movement', 'no kicks'],
    urgency: 'emergency',
    guidance: 'Decreased or absent fetal movement in the third trimester needs immediate evaluation.',
    emergencyInstruction: 'Contact your doctor or go to the hospital today for a Non-Stress Test (NST).',
    emergencyFlag: true
  },
  {
    id: 'severe-headache',
    symptom: 'Severe Headache',
    keywords: ['headache', 'head pain', 'migraine'],
    urgency: 'seek_care',
    guidance: 'Severe headaches during pregnancy, especially with vision changes or swelling, can be a sign of preeclampsia.',
    emergencyInstruction: 'Contact your healthcare provider today, especially if accompanied by vision changes, upper abdominal pain, or swelling.',
    emergencyFlag: false
  },
  {
    id: 'swelling',
    symptom: 'Swelling (Hands/Face/Feet)',
    keywords: ['swelling', 'edema', 'puffy', 'swollen hands', 'swollen face'],
    urgency: 'seek_care',
    guidance: 'Sudden swelling of the hands, face, or severe leg swelling can be a warning sign of preeclampsia.',
    emergencyInstruction: 'Contact your healthcare provider promptly, especially if sudden or severe.',
    emergencyFlag: false
  },
  {
    id: 'fever',
    symptom: 'High Fever',
    keywords: ['fever', 'temperature', 'chills', 'hot'],
    urgency: 'seek_care',
    guidance: 'A high fever (above 38°C/100.4°F) during pregnancy requires medical attention as it can be harmful to your baby.',
    emergencyInstruction: 'Contact your healthcare provider today. Do not take any medication without medical advice.',
    emergencyFlag: false
  },
  {
    id: 'breathing-difficulty',
    symptom: 'Breathing Difficulty',
    keywords: ['breathing', 'shortness of breath', 'breathless', 'cant breathe'],
    urgency: 'emergency',
    guidance: 'Sudden severe shortness of breath during pregnancy is a medical emergency.',
    emergencyInstruction: 'Call 108 immediately or have someone take you to the emergency room.',
    emergencyFlag: true
  },
  {
    id: 'vision-changes',
    symptom: 'Vision Changes',
    keywords: ['blurry vision', 'seeing spots', 'vision loss', 'blind spots'],
    urgency: 'emergency',
    guidance: 'Vision changes such as blurring, flashing lights, or blind spots can be a sign of preeclampsia.',
    emergencyInstruction: 'Seek emergency care immediately. Call 108.',
    emergencyFlag: true
  },
  {
    id: 'nausea-vomiting',
    symptom: 'Nausea & Vomiting',
    keywords: ['nausea', 'vomiting', 'morning sickness', 'sick'],
    urgency: 'monitor',
    guidance: 'Mild to moderate nausea and vomiting (morning sickness) are common in early pregnancy. Stay hydrated and eat small, frequent meals.',
    emergencyInstruction: 'If you cannot keep any fluids down for more than 24 hours or are losing weight, contact your doctor.',
    emergencyFlag: false
  },
  {
    id: 'back-pain',
    symptom: 'Back Pain',
    keywords: ['back pain', 'backache', 'lower back', 'spine pain'],
    urgency: 'monitor',
    guidance: 'Mild back pain is common during pregnancy due to the growing uterus shifting your centre of gravity.',
    emergencyInstruction: 'If back pain is severe, sudden, or comes with fever or bleeding, contact your doctor immediately.',
    emergencyFlag: false
  },
  {
    id: 'fatigue',
    symptom: 'Fatigue',
    keywords: ['tired', 'fatigue', 'exhausted', 'weakness'],
    urgency: 'safe',
    guidance: 'Fatigue is very common during pregnancy, especially in the first and third trimesters. Rest as much as possible, eat iron-rich foods, and maintain a regular sleep schedule.',
    emergencyInstruction: null,
    emergencyFlag: false
  },
  {
    id: 'heartburn',
    symptom: 'Heartburn / Indigestion',
    keywords: ['heartburn', 'indigestion', 'acid reflux', 'burning chest'],
    urgency: 'safe',
    guidance: 'Heartburn is very common during pregnancy. Eat smaller meals, avoid spicy and fatty foods, and do not lie down immediately after eating.',
    emergencyInstruction: 'If heartburn is severe or accompanied by vomiting blood, contact your doctor.',
    emergencyFlag: false
  }
];

// @route   POST /api/symptoms/check
router.post('/check', auth, async (req, res, next) => {
  try {
    const { symptoms = [], additionalNotes = '' } = req.body;

    if (!symptoms || symptoms.length === 0) {
      return res.status(400).json({ success: false, message: 'Please select at least one symptom.' });
    }

    // Find matching rules
    const matchedRules = [];
    const symptomLower = [...symptoms, additionalNotes].join(' ').toLowerCase();

    for (const rule of SYMPTOM_RULES) {
      const isMatch = symptoms.some(s => 
        rule.symptom.toLowerCase().includes(s.toLowerCase()) ||
        s.toLowerCase().includes(rule.id) ||
        rule.keywords.some(k => symptomLower.includes(k))
      );
      if (isMatch) matchedRules.push(rule);
    }

    // Determine highest urgency
    const urgencyOrder = { emergency: 4, seek_care: 3, monitor: 2, safe: 1 };
    const highestUrgency = matchedRules.reduce((highest, rule) => {
      return (urgencyOrder[rule.urgency] || 0) > (urgencyOrder[highest] || 0) ? rule.urgency : highest;
    }, 'safe');

    const hasEmergency = matchedRules.some(r => r.emergencyFlag);

    res.json({
      success: true,
      results: {
        urgency: highestUrgency,
        hasEmergency,
        matchedSymptoms: matchedRules,
        summary: getSummary(highestUrgency),
        generalAdvice: 'This assessment is for educational purposes only. Always consult your qualified healthcare provider for medical decisions.',
        emergencyNumber: '108',
        checkedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/symptoms/list
router.get('/list', async (req, res) => {
  res.json({
    success: true,
    symptoms: SYMPTOM_RULES.map(r => ({
      id: r.id,
      name: r.symptom,
      urgency: r.urgency,
      emergencyFlag: r.emergencyFlag
    }))
  });
});

function getSummary(urgency) {
  const summaries = {
    emergency: 'One or more of your symptoms require IMMEDIATE medical attention. Please seek emergency care now.',
    seek_care: 'Some of your symptoms need prompt medical attention. Please contact your healthcare provider today.',
    monitor: 'Your symptoms are common during pregnancy but should be monitored. Contact your doctor if they worsen.',
    safe: 'Your symptoms appear to be common pregnancy experiences. Continue with your regular antenatal care schedule.'
  };
  return summaries[urgency] || summaries.safe;
}

module.exports = router;
