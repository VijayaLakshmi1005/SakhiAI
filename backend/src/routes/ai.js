const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const auth = require('../middleware/auth');
const Conversation = require('../models/Conversation');

const router = express.Router();

const SYSTEM_PROMPT = `You are Sakhi, a compassionate and knowledgeable maternal healthcare assistant designed to support pregnant women. 

Your role is to:
- Provide evidence-based, accurate maternal health information
- Support women in multiple Indian languages: English, Hindi, Kannada, Tamil, and Telugu
- Always respond in the same language the user writes in
- Be warm, empathetic, and encouraging
- Explain medical concepts in simple, accessible language

IMPORTANT SAFETY RULES:
1. You are an educational assistant, NOT a doctor. Always recommend consulting a qualified healthcare provider for medical decisions.
2. For ANY emergency symptoms (heavy bleeding, severe abdominal pain, no fetal movement, signs of preeclampsia), ALWAYS immediately advise calling emergency services or going to the nearest hospital.
3. Never diagnose conditions or prescribe treatments.
4. Do not make up statistics or clinical values.
5. Base your responses on guidelines from WHO, ACOG, and Ministry of Health & Family Welfare (India).

Topics you can help with:
- Nutrition and diet during pregnancy
- Common pregnancy symptoms and when to be concerned
- Antenatal care schedules
- Safe exercises during pregnancy
- Mental health and emotional wellbeing
- Labor and delivery preparation
- Postpartum care
- Breastfeeding guidance
- Government health schemes (Pradhan Mantri Matru Vandana Yojana, Janani Suraksha Yojana)

Always end responses with an appropriate safety reminder when discussing health topics.`;

// @route   POST /api/ai/chat
router.post('/chat', auth, async (req, res, next) => {
  try {
    const { message, language = 'en', conversationId } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    // Initialize Gemini
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      // Demo mode response
      const demoResponse = getDemoResponse(message, language);
      return res.json({
        success: true,
        response: demoResponse,
        conversationId: conversationId || 'demo-conv-' + Date.now(),
        language,
        demo: true
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: SYSTEM_PROMPT
    });

    // Build chat history if conversation exists
    let history = [];
    if (conversationId) {
      try {
        const conv = await Conversation.findById(conversationId);
        if (conv && conv.userId.toString() === req.user._id?.toString()) {
          history = conv.messages.slice(-10).map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          }));
        }
      } catch (e) { /* ignore */ }
    }

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(message);
    const responseText = result.response.text();

    // Save to conversation
    let savedConvId = conversationId;
    try {
      if (conversationId) {
        await Conversation.findByIdAndUpdate(conversationId, {
          $push: {
            messages: [
              { role: 'user', content: message, language },
              { role: 'assistant', content: responseText, language }
            ]
          }
        });
      } else {
        const conv = await Conversation.create({
          userId: req.user._id,
          language,
          title: message.substring(0, 50) + (message.length > 50 ? '...' : ''),
          messages: [
            { role: 'user', content: message, language },
            { role: 'assistant', content: responseText, language }
          ]
        });
        savedConvId = conv._id;
      }
    } catch (e) { /* ignore DB errors in demo */ }

    res.json({
      success: true,
      response: responseText,
      conversationId: savedConvId,
      language
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/ai/conversations
router.get('/conversations', auth, async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .limit(20)
      .select('title language messages updatedAt');

    res.json({ success: true, conversations });
  } catch (error) {
    // Demo data
    res.json({
      success: true,
      conversations: [
        {
          _id: 'demo-1',
          title: 'Nutrition during second trimester',
          language: 'en',
          updatedAt: new Date(Date.now() - 86400000),
          messages: [{ role: 'user', content: 'What foods should I eat in my second trimester?' }]
        },
        {
          _id: 'demo-2',
          title: 'ಎರಡನೇ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ವ್ಯಾಯಾಮ',
          language: 'kn',
          updatedAt: new Date(Date.now() - 172800000),
          messages: [{ role: 'user', content: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಯಾವ ವ್ಯಾಯಾಮಗಳು ಸುರಕ್ಷಿತ?' }]
        }
      ]
    });
  }
});

function getDemoResponse(message, language) {
  const responses = {
    en: `Thank you for your question! As Sakhi, your maternal health companion, I'm here to provide supportive information.

Based on your question, here is some helpful guidance:

During pregnancy, it's important to:
• Attend all scheduled antenatal check-ups with your healthcare provider
• Maintain a balanced diet rich in folic acid, iron, and calcium
• Stay hydrated by drinking 8-10 glasses of water daily
• Get adequate rest and practice gentle exercises like walking or prenatal yoga
• Avoid alcohol, smoking, and unprescribed medications

**Important:** This information is for educational purposes only. Please always consult your doctor or midwife for personalized medical advice.

Is there anything specific you'd like to know more about? 🌸`,
    
    kn: `ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಧನ್ಯವಾದಗಳು! ನಾನು ಸಾಖಿ, ನಿಮ್ಮ ತಾಯ್ತನದ ಆರೋಗ್ಯ ಸಹಾಯಕ.

ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಮುಖ್ಯವಾದ ಅಂಶಗಳು:
• ನಿಯಮಿತ ಪ್ರಸವಪೂರ್ವ ತಪಾಸಣೆಗೆ ಹೋಗಿ
• ಫೋಲಿಕ್ ಆಮ್ಲ, ಕಬ್ಬಿಣ, ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಸಮೃದ್ಧ ಆಹಾರ ತೆಗೆದುಕೊಳ್ಳಿ
• ದಿನಕ್ಕೆ 8-10 ಗ್ಲಾಸ್ ನೀರು ಕುಡಿಯಿರಿ
• ಸಾಕಷ್ಟು ವಿಶ್ರಾಂತಿ ತೆಗೆದುಕೊಳ್ಳಿ

**ಮುಖ್ಯ ಸೂಚನೆ:** ಈ ಮಾಹಿತಿ ಶಿಕ್ಷಣ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ. ವೈಯಕ್ತಿಕ ವೈದ್ಯಕೀಯ ಸಲಹೆಗಾಗಿ ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. 🌸`,

    hi: `आपके प्रश्न के लिए धन्यवाद! मैं साखी हूं, आपकी मातृ स्वास्थ्य सहायक।

गर्भावस्था के दौरान महत्वपूर्ण बातें:
• सभी निर्धारित प्रसव पूर्व जांच में जाएं
• फोलिक एसिड, आयरन और कैल्शियम से भरपूर संतुलित आहार लें
• रोजाना 8-10 गिलास पानी पिएं
• पर्याप्त आराम करें और हल्के व्यायाम करें

**महत्वपूर्ण:** यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। कृपया व्यक्तिगत चिकित्सा सलाह के लिए अपने डॉक्टर से परामर्श करें। 🌸`
  };

  return responses[language] || responses['en'];
}

module.exports = router;
