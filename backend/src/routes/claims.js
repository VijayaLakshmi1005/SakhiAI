const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const auth = require('../middleware/auth');
const Claim = require('../models/Claim');

const router = express.Router();

const CLAIM_SYSTEM_PROMPT = `You are a medical fact-checker specializing in maternal health and pregnancy. 
Your task is to evaluate claims about pregnancy and maternal health for accuracy.

For each claim, provide:
1. A verdict: "Supported", "Misleading", or "Unverifiable"
2. A clear explanation (2-3 sentences max) in simple language
3. 2-3 trusted sources

Supported = Backed by strong scientific evidence from WHO, ACOG, or peer-reviewed research
Misleading = Contradicted by scientific evidence or potentially harmful
Unverifiable = Not enough evidence to confirm or deny

Always emphasize consulting healthcare providers. Never be alarmist.
Return ONLY valid JSON in this format:
{
  "verdict": "Supported|Misleading|Unverifiable",
  "explanation": "...",
  "sources": [{"name": "...", "url": "..."}],
  "category": "Nutrition|Exercise|Medication|Traditional Practice|General"
}`;

// @route   POST /api/claims/check
router.post('/check', auth, async (req, res, next) => {
  try {
    const { text, language = 'en' } = req.body;

    if (!text || text.trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Please enter a claim to verify (at least 10 characters).' });
    }

    // Check if Gemini is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return res.json({
        success: true,
        result: getDemoClaimResult(text),
        demo: true
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: CLAIM_SYSTEM_PROMPT,
      generationConfig: { responseMimeType: 'application/json' }
    });

    const result = await model.generateContent(
      `Evaluate this pregnancy/maternal health claim: "${text}"`
    );
    
    let parsed;
    try {
      parsed = JSON.parse(result.response.text());
    } catch (e) {
      parsed = getDemoClaimResult(text);
    }

    // Save claim to DB
    try {
      await Claim.create({
        text,
        verdict: parsed.verdict,
        explanation: parsed.explanation,
        sources: parsed.sources || [],
        status: 'Reviewed',
        submittedBy: req.user._id,
        language,
        category: parsed.category
      });
    } catch (e) { /* ignore */ }

    res.json({ success: true, result: parsed });
  } catch (error) {
    next(error);
  }
});

function getDemoClaimResult(text) {
  const textLower = text.toLowerCase();
  
  if (textLower.includes('herbal') || textLower.includes('remedy') || textLower.includes('traditional')) {
    return {
      verdict: 'Misleading',
      explanation: 'Not all herbal medicines are safe during pregnancy. Some can cause harm to your baby. Always consult a healthcare professional before using any herbal product during pregnancy.',
      sources: [
        { name: 'WHO Maternal Health Guidelines', url: 'https://www.who.int/health-topics/maternal-health' },
        { name: 'Ministry of Health & Family Welfare', url: 'https://mohfw.gov.in' }
      ],
      category: 'Traditional Practice'
    };
  }
  
  if (textLower.includes('folic acid') || textLower.includes('iron') || textLower.includes('supplement')) {
    return {
      verdict: 'Supported',
      explanation: 'Folic acid and iron supplementation during pregnancy are strongly recommended by WHO and ACOG. Folic acid reduces neural tube defect risk, and iron prevents anemia, which is very common in pregnancy in India.',
      sources: [
        { name: 'WHO Antenatal Care Guidelines', url: 'https://www.who.int/publications/i/item/9789241549912' },
        { name: 'ACOG Nutrition in Pregnancy', url: 'https://www.acog.org' }
      ],
      category: 'Nutrition'
    };
  }

  return {
    verdict: 'Unverifiable',
    explanation: 'This claim could not be verified with current available evidence. Medical knowledge continues to evolve. Always consult your qualified healthcare provider for personalized advice during pregnancy.',
    sources: [
      { name: 'WHO Maternal Health', url: 'https://www.who.int/health-topics/maternal-health' },
      { name: 'Ministry of Health & Family Welfare', url: 'https://mohfw.gov.in' }
    ],
    category: 'General'
  };
}

module.exports = router;
