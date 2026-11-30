import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Mic,
  Languages,
  ShieldCheck,
  Activity,
  Phone,
  ArrowRight,
  Play,
  Star,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Volume2,
  X,
  Stethoscope,
  ChevronRight
} from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

export default function HomePage() {
  const { lang, changeLang, t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  const heroLanguages = [
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
    { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    { code: 'te', label: 'తెలుగు (Telugu)', flag: '🇮🇳' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  const features = [
    {
      icon: Mic,
      title: 'Voice Interaction',
      color: '#C77BA7',
      bg: '#FDE8F0',
      description: 'Speak naturally in your mother tongue without typing. Sakhi understands regional dialects and responds with warm, spoken reassurance.'
    },
    {
      icon: Languages,
      title: 'Multilingual Support',
      color: '#88A989',
      bg: '#F0F6F0',
      description: 'Seamless assistance across Kannada, Hindi, Tamil, Telugu, and English, using culturally attuned maternal health terminology.'
    },
    {
      icon: ShieldCheck,
      title: 'Misinformation Detection',
      color: '#A84E78',
      bg: '#F9C7DB',
      description: 'Instant verification of pregnancy myths, dietary folklore, and social media claims against peer-reviewed clinical obstetric guidelines.'
    },
    {
      icon: Activity,
      title: 'Symptom Awareness',
      color: '#C77BA7',
      bg: '#FCEFD9',
      description: 'Clinical triage algorithms categorize symptoms into safe routine discomforts, monitor closely, or seek urgent doctor attention.'
    },
    {
      icon: Phone,
      title: 'Emergency Guidance',
      color: '#DC2626',
      bg: '#FEE2E2',
      description: 'Direct 108 emergency dialer, danger sign checklists, and immediate instructions for urgent maternal obstetric red flags.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Register & Set Language',
      desc: 'Create your secure account in under a minute and choose your mother tongue. Switch languages anytime.',
      icon: Heart
    },
    {
      number: '02',
      title: 'Ask Sakhi by Voice or Text',
      desc: 'Simply tap the microphone or type any question about pregnancy symptoms, foods, tests, or emotions.',
      icon: Mic
    },
    {
      number: '03',
      title: 'Get Evidence-Based Guidance',
      desc: 'Receive immediate, culturally sensitive advice grounded in WHO and Indian Ministry of Health protocols.',
      icon: ShieldCheck
    },
    {
      number: '04',
      title: 'Track Your Pregnancy Journey',
      desc: 'Monitor week-by-week fetal growth, log symptoms, track kick counts, and prepare doctor visit summaries.',
      icon: Calendar
    }
  ];

  const testimonials = [
    {
      name: 'Vijaya Lakshmi',
      location: 'Mandya, Karnataka',
      language: 'ಕನ್ನಡ (Kannada)',
      rating: 5,
      quote: 'ನನ್ನ ಮೊದಲ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಸಾಖಿ ನನಗೆ ಒಬ್ಬ ಹಿರಿಯ ಅಕ್ಕನಂತೆ ಮಾರ್ಗದರ್ಶನ ನೀಡಿತು. ರಾತ್ರಿ ವೇಳೆ ಆತಂಕವಾದಾಗ ಧ್ವನಿ ಮೂಲಕ ಧೈರ್ಯ ತುಂಬಿತು.',
      translation: 'During my first pregnancy, Sakhi guided me like an elder sister. When I felt anxious at night, speaking to it brought me instant comfort.'
    },
    {
      name: 'Priya Sharma',
      location: 'Lucknow, Uttar Pradesh',
      language: 'हिन्दी (Hindi)',
      rating: 5,
      quote: 'घर में सब अलग-अलग घरेलू नुस्खे बताते थे। साखी ने मुझे समझाया कि क्या सुरक्षित है और क्या नहीं। चक्कर और उल्टी में बहुत मदद मिली।',
      translation: 'Family elders gave conflicting advice. Sakhi clearly verified what was medically safe. It helped me immensely through morning sickness.'
    },
    {
      name: 'Kavitha Raman',
      location: 'Madurai, Tamil Nadu',
      language: 'தமிழ் (Tamil)',
      rating: 5,
      quote: 'தமிழிலேயே பேசி எனது சந்தேகங்களைத் தீர்த்துக் கொள்ள முடிந்தது மிகப்பெரிய நிம்மதி. மருத்துவமனைக்கு எப்போது போக வேண்டும் என்பதை தெளிவாக வழிகாட்டுகிறது.',
      translation: 'Being able to speak in Tamil to clear my doubts was the biggest relief. It clearly guided me on when to visit the clinic.'
    }
  ];

  const languagesShowcase = [
    {
      code: 'kn',
      name: 'Kannada',
      native: 'ಕನ್ನಡ',
      flag: '🇮🇳',
      example: 'ನನ್ನ ಮಗುವಿನ ಚಲನೆ ಸಾಮಾನ್ಯವೇ?',
      meaning: 'Is my baby’s movement normal for the 28th week?',
      badge: 'South India'
    },
    {
      code: 'hi',
      name: 'Hindi',
      native: 'हिन्दी',
      flag: '🇮🇳',
      example: 'क्या गर्भावस्था में नारियल पानी पीना सुरक्षित है?',
      meaning: 'Is coconut water safe and beneficial during pregnancy?',
      badge: 'North & Central India'
    },
    {
      code: 'ta',
      name: 'Tamil',
      native: 'தமிழ்',
      flag: '🇮🇳',
      example: 'ஐந்தாவது மாதத்தில் என்னென்ன சத்தான உணவுகள் சாப்பிட வேண்டும்?',
      meaning: 'What nutritious foods should I include in the 5th month?',
      badge: 'Tamil Nadu & Puducherry'
    },
    {
      code: 'te',
      name: 'Telugu',
      native: 'తెలుగు',
      flag: '🇮🇳',
      example: 'నా కాళ్ల వాపులు సాధారణమైనవా లేదా వైద్యుడిని కలవాలా?',
      meaning: 'Are my swollen ankles normal or should I visit my doctor?',
      badge: 'Andhra Pradesh & Telangana'
    },
    {
      code: 'en',
      name: 'English',
      native: 'English',
      flag: '🇬🇧',
      example: 'What are the early signs of pre-eclampsia to watch out for?',
      meaning: 'Clinical explanation of blood pressure warning signs',
      badge: 'Pan-India & Global'
    }
  ];

  const demoConversation = [
    {
      speaker: 'mother',
      text: 'ನನಗೆ 28 ನೇ ವಾರದಲ್ಲಿ ಹೊಟ್ಟೆ ನೋವು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತಿದೆ. ಇದು ಅಪಾಯಕಾರಿಯೇ?',
      sub: 'Mother asks in Kannada: "I am experiencing stomach cramps at 28 weeks. Is this dangerous?"'
    },
    {
      speaker: 'sakhi',
      text: 'ನಮಸ್ಕಾರ ವಿಜಯಾ. 28 ನೇ ವಾರದಲ್ಲಿ ಸೌಮ್ಯವಾದ ಬ್ರಾಕ್ಸ್‌ಟನ್ ಹಿಕ್ಸ್ (Braxton Hicks) ಸಂಕೋಚನಗಳು ಸಾಮಾನ್ಯ. ಆದರೆ ನೋವು ತೀವ್ರವಾಗಿದ್ದರೆ, ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ಅಥವಾ ವಿಶ್ರಾಂತಿ ಪಡೆದರೂ ಕಡಿಮೆಯಾಗದಿದ್ದರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ. ನಿಮ್ಮ ಇತರ ಲಕ್ಷಣಗಳೇನು?',
      sub: 'Sakhi responds with clinical triage: Explains mild Braxton Hicks vs true preterm labor red flags and asks gentle diagnostic follow-ups.'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#FFF8F0' }}>
      <PublicNavbar />

      {/* Hero Section */}
      <section className="gradient-hero" style={{ padding: '60px 0 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
            
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.85)', padding: '6px 16px', borderRadius: '9999px', border: '1px solid #F9C7DB', marginBottom: '20px', boxShadow: '0 2px 10px rgba(168,78,120,0.08)' }}>
                <Heart size={16} color="#A84E78" fill="#F9C7DB" />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#A84E78', fontFamily: "'Inter', sans-serif" }}>
                  AI-Powered Maternal Healthcare Companion
                </span>
              </div>

              {/* Subheading */}
              <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#C77BA7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', fontFamily: "'Inter', sans-serif" }}>
                Your Multilingual Maternal Health Assistant
              </p>

              {/* Main Heading */}
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 800, color: '#2D1B2E', lineHeight: 1.15, marginBottom: '20px' }}>
                Sakhi Care <span style={{ color: '#A84E78' }}>AI</span>
              </h1>

              {/* Description */}
              <p style={{ fontSize: '1.1rem', color: '#5C4A5C', lineHeight: 1.7, marginBottom: '32px', maxWidth: '540px', fontFamily: "'Inter', sans-serif" }}>
                Empowering every expectant mother across India with compassionate, culturally sensitive, and clinically verified maternal guidance. Available 24/7 in your mother tongue via gentle voice and text.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '36px' }}>
                <Link
                  to={isAuthenticated ? '/dashboard' : '/register'}
                  className="btn-primary"
                  style={{ textDecoration: 'none', padding: '14px 32px', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <span>Start Using Sakhi</span>
                  <ArrowRight size={18} />
                </Link>

                <button
                  onClick={() => setShowDemoModal(true)}
                  className="btn-secondary"
                  style={{ padding: '13px 28px', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <Play size={16} color="#A84E78" fill="#A84E78" />
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Language Flags Row */}
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#9B8A9B', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Available in your language:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {heroLanguages.map(l => (
                    <button
                      key={l.code}
                      onClick={() => changeLang(l.code)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 14px',
                        borderRadius: '9999px',
                        border: lang === l.code ? '2px solid #A84E78' : '1px solid rgba(199,123,167,0.3)',
                        background: lang === l.code ? '#FDE8F0' : 'rgba(255,255,255,0.7)',
                        color: lang === l.code ? '#A84E78' : '#5C4A5C',
                        fontWeight: lang === l.code ? 700 : 500,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Floral Botanical Illustration of Pregnant Woman in Saree */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
            >
              <div style={{ position: 'relative', width: '100%', maxWidth: '480px' }}>
                {/* SVG Illustration */}
                <div
                  className="sakhi-card"
                  style={{
                    padding: '24px',
                    background: 'radial-gradient(circle at center, #FFFFFF 40%, #FFF8F0 100%)',
                    borderRadius: '28px',
                    boxShadow: '0 20px 50px rgba(168,78,120,0.18)',
                    border: '2px solid rgba(249,199,219,0.5)',
                    overflow: 'hidden'
                  }}
                >
                  <svg
                    viewBox="0 0 500 520"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  >
                    <defs>
                      <linearGradient id="sareeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F9C7DB" />
                        <stop offset="50%" stopColor="#C77BA7" />
                        <stop offset="100%" stopColor="#A84E78" />
                      </linearGradient>
                      <linearGradient id="goldBorder" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FCEFD9" />
                        <stop offset="50%" stopColor="#E2A662" />
                        <stop offset="100%" stopColor="#FCEFD9" />
                      </linearGradient>
                      <linearGradient id="auraGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FDE8F0" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#F9C7DB" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="lotusPink" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#F9C7DB" />
                        <stop offset="100%" stopColor="#C77BA7" />
                      </linearGradient>
                      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Aura background circle */}
                    <circle cx="250" cy="260" r="190" fill="url(#auraGlow)" />
                    <circle cx="250" cy="260" r="160" fill="none" stroke="#F9C7DB" strokeWidth="1.5" strokeDasharray="4 6" />
                    
                    {/* Botanical foliage - Back leaves */}
                    <path d="M 120 400 C 90 350, 110 300, 150 290 C 130 330, 140 370, 120 400 Z" fill="#88A989" opacity="0.6" />
                    <path d="M 380 400 C 410 350, 390 300, 350 290 C 370 330, 360 370, 380 400 Z" fill="#88A989" opacity="0.6" />
                    <path d="M 80 280 C 60 230, 90 190, 130 190 C 100 220, 100 260, 80 280 Z" fill="#88A989" opacity="0.4" />
                    <path d="M 420 280 C 440 230, 410 190, 370 190 C 400 220, 400 260, 420 280 Z" fill="#88A989" opacity="0.4" />

                    {/* Lotus Blossoms around base */}
                    <g transform="translate(60, 380) scale(0.65)">
                      <path d="M 50 10 C 20 40, 10 70, 50 100 C 90 70, 80 40, 50 10 Z" fill="url(#lotusPink)" opacity="0.9" />
                      <path d="M 50 30 C 10 50, 0 80, 40 100 C 70 80, 80 60, 50 30 Z" fill="#F9C7DB" opacity="0.8" />
                      <path d="M 50 30 C 90 50, 100 80, 60 100 C 30 80, 20 60, 50 30 Z" fill="#C77BA7" opacity="0.7" />
                    </g>
                    <g transform="translate(370, 380) scale(0.65) scale(-1, 1)">
                      <path d="M 50 10 C 20 40, 10 70, 50 100 C 90 70, 80 40, 50 10 Z" fill="url(#lotusPink)" opacity="0.9" />
                      <path d="M 50 30 C 10 50, 0 80, 40 100 C 70 80, 80 60, 50 30 Z" fill="#F9C7DB" opacity="0.8" />
                      <path d="M 50 30 C 90 50, 100 80, 60 100 C 30 80, 20 60, 50 30 Z" fill="#C77BA7" opacity="0.7" />
                    </g>

                    {/* Woman in Saree - Sitting peacefully */}
                    {/* Head & Hair Bun */}
                    <circle cx="230" cy="135" r="28" fill="#2D1B2E" /> {/* Hair bun back */}
                    <ellipse cx="230" cy="135" rx="30" ry="26" fill="#2D1B2E" />
                    {/* Jasmine Flowers (Mogra/Gajra) in hair */}
                    <circle cx="205" cy="125" r="6" fill="#FFF" />
                    <circle cx="210" cy="115" r="6" fill="#FFF" />
                    <circle cx="220" cy="110" r="6" fill="#FFF" />
                    <circle cx="235" cy="108" r="6" fill="#FFF" />
                    <circle cx="248" cy="112" r="6" fill="#FFF" />

                    {/* Face Profile */}
                    <path d="M 235 130 C 248 132, 260 140, 262 155 C 263 162, 258 170, 250 178 L 245 192 L 230 188 L 230 175 C 220 165, 220 145, 235 130 Z" fill="#F3D5C0" />
                    {/* Gentle eye and smile */}
                    <path d="M 246 153 Q 252 158 256 153" stroke="#2D1B2E" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <circle cx="258" cy="146" r="2" fill="#A84E78" /> {/* Small bindi */}
                    <path d="M 248 166 Q 253 168 256 165" stroke="#C77BA7" strokeWidth="1.8" fill="none" strokeLinecap="round" />

                    {/* Neck and Blouse */}
                    <path d="M 232 186 L 246 188 L 248 215 C 235 220, 218 218, 210 210 Z" fill="#F3D5C0" />
                    <path d="M 218 210 C 232 214, 250 214, 256 210 L 260 250 C 240 256, 215 252, 205 240 Z" fill="#A84E78" />
                    {/* Gold necklace */}
                    <path d="M 232 196 Q 242 205 250 198" stroke="#E2A662" strokeWidth="3" fill="none" />

                    {/* Saree Pallu drape over shoulder */}
                    <path d="M 205 215 C 220 225, 240 230, 265 220 C 275 235, 280 270, 260 310 C 235 315, 210 290, 200 260 Z" fill="url(#sareeGrad)" />
                    <path d="M 210 218 C 225 228, 245 232, 268 222" stroke="url(#goldBorder)" strokeWidth="4" fill="none" />

                    {/* Pregnant Belly / Torso silhouette */}
                    <path d="M 230 250 C 275 250, 310 280, 315 330 C 320 375, 285 410, 230 415 C 195 415, 175 390, 185 360 C 190 330, 205 280, 230 250 Z" fill="url(#sareeGrad)" />
                    {/* Saree pleats and folds */}
                    <path d="M 240 290 C 295 305, 305 345, 295 385" stroke="#FDE8F0" strokeWidth="2.5" opacity="0.6" fill="none" />
                    <path d="M 225 310 C 275 330, 285 370, 275 400" stroke="#F9C7DB" strokeWidth="2.5" opacity="0.6" fill="none" />
                    <path d="M 205 330 C 250 355, 260 385, 250 410" stroke="#FDE8F0" strokeWidth="2.5" opacity="0.6" fill="none" />

                    {/* Gentle Hands resting lovingly on the baby bump */}
                    {/* Arm extending */}
                    <path d="M 252 235 C 270 250, 285 280, 280 320 L 265 325 C 265 295, 255 270, 240 250 Z" fill="#F3D5C0" />
                    {/* Hand softly curving over belly */}
                    <path d="M 280 320 C 285 330, 290 342, 282 350 C 275 355, 265 352, 258 345 C 255 340, 262 332, 270 330 Z" fill="#F3D5C0" />
                    {/* Gold bangles on wrist */}
                    <line x1="274" y1="316" x2="282" y2="322" stroke="#E2A662" strokeWidth="4" strokeLinecap="round" />
                    <line x1="271" y1="319" x2="279" y2="325" stroke="#A84E78" strokeWidth="3" strokeLinecap="round" />
                    <line x1="268" y1="322" x2="276" y2="328" stroke="#E2A662" strokeWidth="4" strokeLinecap="round" />

                    {/* Sitting seated posture base */}
                    <path d="M 160 410 C 180 400, 310 400, 340 410 C 355 425, 330 445, 250 445 C 170 445, 145 425, 160 410 Z" fill="#A84E78" opacity="0.9" />
                    {/* Lotus flower at feet center */}
                    <g transform="translate(215, 395) scale(0.7)">
                      <path d="M 50 10 C 25 40, 15 70, 50 95 C 85 70, 75 40, 50 10 Z" fill="#F9C7DB" />
                      <path d="M 50 25 C 15 50, 10 75, 45 95 C 75 75, 80 50, 50 25 Z" fill="#C77BA7" />
                      <circle cx="50" cy="70" r="6" fill="#FCEFD9" />
                    </g>

                    {/* Floating sparkles */}
                    <circle cx="170" cy="180" r="3" fill="#E2A662" opacity="0.8" />
                    <circle cx="330" cy="200" r="4" fill="#C77BA7" opacity="0.7" />
                    <circle cx="340" cy="140" r="2.5" fill="#E2A662" opacity="0.8" />
                    <circle cx="140" cy="250" r="3" fill="#A84E78" opacity="0.6" />
                  </svg>
                </div>

                {/* Floating pill badge 1: 24/7 Voice Support */}
                <motion.div
                  className="glass-card animate-float"
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '-20px',
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderRadius: '9999px',
                    boxShadow: '0 8px 24px rgba(168,78,120,0.15)'
                  }}
                >
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mic size={16} color="#A84E78" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2D1B2E' }}>24/7 Voice AI</div>
                    <div style={{ fontSize: '0.7rem', color: '#88A989', fontWeight: 600 }}>Active in 5 Languages</div>
                  </div>
                </motion.div>

                {/* Floating pill badge 2: Verified Guidance */}
                <motion.div
                  className="glass-card animate-float-slow"
                  style={{
                    position: 'absolute',
                    bottom: '24px',
                    right: '-16px',
                    padding: '12px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderRadius: '20px',
                    boxShadow: '0 8px 24px rgba(168,78,120,0.15)'
                  }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShieldCheck size={20} color="#059669" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2D1B2E' }}>WHO & MoHFW Aligned</div>
                    <div style={{ fontSize: '0.7rem', color: '#5C4A5C' }}>Clinical Obstetric Triage</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '90px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Comprehensive Maternal Care
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#2D1B2E', marginTop: '8px', marginBottom: '16px' }}>
              Designed for Every Mother’s Peace of Mind
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#5C4A5C', lineHeight: 1.6 }}>
              From initial conception queries to postpartum recovery, Sakhi brings culturally sensitive, clinically grounded healthcare tools to your fingertips.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="sakhi-card"
                  style={{
                    padding: '32px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    border: '1px solid rgba(249,199,219,0.3)',
                    height: '100%'
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '16px',
                      background: item.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px'
                    }}
                  >
                    <Icon size={26} color={item.color} />
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', color: '#2D1B2E', marginBottom: '12px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#5C4A5C', lineHeight: 1.6, flexGrow: 1, margin: 0 }}>
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ padding: '90px 0', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 60px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Step by Step
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#2D1B2E', marginTop: '8px', marginBottom: '16px' }}>
              How Sakhi Supports You Every Day
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#5C4A5C' }}>
              Simple, accessible, and intuitive — whether you are tech-savvy or using a smartphone for the very first time.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px', position: 'relative' }}>
            {steps.map((st, i) => {
              const Icon = st.icon;
              return (
                <motion.div
                  key={st.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="sakhi-card"
                  style={{
                    padding: '36px 28px',
                    background: '#FFFFFF',
                    borderRadius: '24px',
                    position: 'relative',
                    border: '1px solid #F9C7DB',
                    boxShadow: '0 8px 30px rgba(168,78,120,0.08)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={22} color="#A84E78" />
                    </div>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 800, color: '#F9C7DB' }}>
                      {st.number}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', color: '#2D1B2E', marginBottom: '12px' }}>
                    {st.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: '#5C4A5C', lineHeight: 1.6, margin: 0 }}>
                    {st.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/how-it-works" className="btn-secondary" style={{ textDecoration: 'none' }}>
              View Detailed Walkthrough & Triage Process →
            </Link>
          </div>
        </div>
      </section>

      {/* Language Support Showcase */}
      <section style={{ padding: '90px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 50px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Linguistic Inclusivity
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#2D1B2E', marginTop: '8px', marginBottom: '16px' }}>
              Your Mother Tongue, Your Maternal Health
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#5C4A5C' }}>
              Healthcare terminology that feels natural and warm. Explore sample queries mothers frequently ask Sakhi in their own language.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {languagesShowcase.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="sakhi-card"
                style={{
                  padding: '28px',
                  background: '#FFF8F0',
                  borderRadius: '20px',
                  border: '1px solid #F0D8E8',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.4rem' }}>{item.flag}</span>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#2D1B2E' }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, background: '#FDE8F0', color: '#A84E78', padding: '3px 10px', borderRadius: '9999px' }}>
                    {item.badge}
                  </span>
                </div>

                <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#A84E78', marginBottom: '10px' }}>
                  {item.native}
                </div>

                <div style={{ background: '#FFFFFF', padding: '14px', borderRadius: '12px', border: '1px solid #F9C7DB', marginBottom: '12px', flexGrow: 1 }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#2D1B2E', marginBottom: '6px' }}>
                    "{item.example}"
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5C4A5C', fontStyle: 'italic' }}>
                    Translation: {item.meaning}
                  </div>
                </div>

                <button
                  onClick={() => {
                    changeLang(item.code);
                    navigate('/features');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#A84E78',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: 0
                  }}
                >
                  <span>Experience in {item.name}</span>
                  <ChevronRight size={15} />
                </button>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/language-support" style={{ color: '#A84E78', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}>
              Learn more about our language coverage and regional dialet models →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials: Trusted by Mothers */}
      <section style={{ padding: '90px 0', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 60px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Real Mother Stories
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#2D1B2E', marginTop: '8px', marginBottom: '16px' }}>
              Trusted by Mothers Across India
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#5C4A5C' }}>
              Hear how Sakhi Care AI helps mothers feel supported, confident, and medically informed in their everyday pregnancy journey.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {testimonials.map((tItem, i) => (
              <motion.div
                key={tItem.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="sakhi-card"
                style={{
                  padding: '32px',
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid #F9C7DB',
                  boxShadow: '0 8px 30px rgba(168,78,120,0.07)'
                }}
              >
                {/* Stars */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '18px' }}>
                  {[...Array(tItem.rating)].map((_, idx) => (
                    <Star key={idx} size={16} fill="#E2A662" color="#E2A662" />
                  ))}
                </div>

                {/* Quote in Native Tongue */}
                <p style={{ fontSize: '1.02rem', fontWeight: 600, color: '#2D1B2E', lineHeight: 1.6, marginBottom: '14px' }}>
                  "{tItem.quote}"
                </p>

                {/* Translation */}
                <p style={{ fontSize: '0.88rem', color: '#5C4A5C', fontStyle: 'italic', lineHeight: 1.5, marginBottom: '24px', flexGrow: 1 }}>
                  {tItem.translation}
                </p>

                {/* Author Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid #FDE8F0', paddingTop: '16px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #F9C7DB, #C77BA7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 700, fontSize: '1.1rem' }}>
                    {tItem.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#2D1B2E', fontSize: '0.95rem' }}>{tItem.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#9B8A9B' }}>{tItem.location} • {tItem.language}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '80px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, #F9C7DB 0%, #C77BA7 50%, #A84E78 100%)',
              borderRadius: '28px',
              padding: 'clamp(40px, 6vw, 64px) clamp(24px, 5vw, 60px)',
              color: '#FFFFFF',
              boxShadow: '0 16px 48px rgba(168,78,120,0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '220px', height: '220px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
            <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />

            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
              <Heart size={24} fill="#FFFFFF" color="#FFFFFF" />
            </div>

            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#FFFFFF', marginBottom: '16px', maxWidth: '750px', lineHeight: 1.2 }}>
              Start Your Journey with Sakhi Care AI Today
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#FFF8F0', maxWidth: '600px', lineHeight: 1.6, marginBottom: '32px' }}>
              Free, confidential, and medically verified care designed specifically for Indian mothers and families.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                style={{
                  background: '#FFFFFF',
                  color: '#A84E78',
                  padding: '14px 34px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span>Create Free Account</span>
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/features"
                style={{
                  background: 'transparent',
                  color: '#FFFFFF',
                  border: '2px solid rgba(255,255,255,0.8)',
                  padding: '12px 30px',
                  borderRadius: '9999px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  textDecoration: 'none',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                Explore All Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Disclaimer Banner */}
      <section style={{ background: '#FFF8F0', padding: '24px 0', borderTop: '1px solid #F0D8E8' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <AlertCircle size={24} color="#C77BA7" style={{ flexShrink: 0 }} />
          <p style={{ fontSize: '0.85rem', color: '#5C4A5C', margin: 0, lineHeight: 1.5 }}>
            <strong>Medical Disclaimer:</strong> Sakhi Care AI is an AI-powered educational and clinical guidance assistant designed to support mothers and families. It does not replace professional medical diagnosis, prenatal clinical checkups, or emergency interventions. Always consult your obstetrician, gynecologist, or healthcare provider for medical treatment.
          </p>
        </div>
      </section>

      {/* Interactive Demo Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(45,27,46,0.6)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999,
              padding: '16px'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                maxWidth: '600px',
                width: '100%',
                padding: '32px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
                position: 'relative'
              }}
            >
              <button
                onClick={() => setShowDemoModal(false)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#FDE8F0',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#A84E78'
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Volume2 size={20} color="#A84E78" />
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#2D1B2E', margin: 0 }}>
                    Sakhi Voice Assistant Demo
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#9B8A9B', margin: 0 }}>
                    Experience how Sakhi listens and responds in regional languages
                  </p>
                </div>
              </div>

              {/* Chat Demo Box */}
              <div style={{ background: '#FFF8F0', borderRadius: '16px', padding: '20px', marginBottom: '24px', border: '1px solid #F9C7DB', maxHeight: '320px', overflowY: 'auto' }}>
                {demoConversation.map((item, idx) => (
                  <div key={idx} style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: item.speaker === 'mother' ? '#C77BA7' : '#059669' }}>
                        {item.speaker === 'mother' ? '👩 Expectant Mother (Kannada)' : '🌸 Sakhi Care AI'}
                      </span>
                    </div>
                    <div
                      style={{
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: item.speaker === 'mother' ? 'linear-gradient(135deg, #FDE8F0, #F9C7DB)' : '#FFFFFF',
                        border: '1px solid #F0D8E8',
                        color: '#2D1B2E',
                        fontSize: '0.95rem',
                        lineHeight: 1.5
                      }}
                    >
                      {item.text}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#9B8A9B', marginTop: '4px', fontStyle: 'italic', paddingLeft: '8px' }}>
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: '#5C4A5C' }}>
                  Ready to test with your own symptoms?
                </span>
                <Link
                  to="/register"
                  onClick={() => setShowDemoModal(false)}
                  className="btn-primary"
                  style={{ textDecoration: 'none', padding: '10px 24px', fontSize: '0.9rem' }}
                >
                  Try Now Free
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <PublicFooter />
    </div>
  );
}
