import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, ChevronRight } from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const LANGUAGES = [
  {
    code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳',
    speakers: '44 Million', coverage: 92,
    example: 'ನಾನು ಗರ್ಭಿಣಿ ಮತ್ತು ಪೌಷ್ಟಿಕಾಂಶದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ.',
    translation: 'I am pregnant and want to learn about nutrition.',
    color: '#A84E78', bg: '#FDE8F0',
    samplePhrases: ['ಗರ್ಭಾವಸ್ಥೆ', 'ಆರೋಗ್ಯ', 'ವೈದ್ಯ', 'ಪ್ರಸವ']
  },
  {
    code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳',
    speakers: '600 Million', coverage: 95,
    example: 'मैं गर्भवती हूं और पोषण के बारे में जानना चाहती हूं।',
    translation: 'I am pregnant and want to learn about nutrition.',
    color: '#C77BA7', bg: '#F9C7DB33',
    samplePhrases: ['गर्भावस्था', 'स्वास्थ्य', 'डॉक्टर', 'प्रसव']
  },
  {
    code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳',
    speakers: '75 Million', coverage: 88,
    example: 'நான் கர்ப்பமாக இருக்கிறேன், ஊட்டச்சத்து பற்றி தெரிந்துகொள்ள விரும்புகிறேன்.',
    translation: 'I am pregnant and want to learn about nutrition.',
    color: '#88A989', bg: '#d4e8d433',
    samplePhrases: ['கர்ப்பம்', 'ஆரோக்கியம்', 'மருத்துவர்', 'பிரசவம்']
  },
  {
    code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳',
    speakers: '82 Million', coverage: 85,
    example: 'నేను గర్భవతిని మరియు పోషణ గురించి తెలుసుకోవాలనుకుంటున్నాను.',
    translation: 'I am pregnant and want to learn about nutrition.',
    color: '#C77BA7', bg: '#FDE8F0',
    samplePhrases: ['గర్భం', 'ఆరోగ్యం', 'వైద్యుడు', 'ప్రసవం']
  },
  {
    code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧',
    speakers: '1.5 Billion', coverage: 99,
    example: 'I am pregnant and want to learn about nutrition during my second trimester.',
    translation: 'I am pregnant and want to learn about nutrition during my second trimester.',
    color: '#5C4A5C', bg: '#FCEFD9',
    samplePhrases: ['Pregnancy', 'Health', 'Doctor', 'Delivery']
  }
];

export default function LanguageSupportPage() {
  const [active, setActive] = useState('kn');
  const activeLang = LANGUAGES.find(l => l.code === active);

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <PublicNavbar />

      {/* Hero */}
      <section style={{ padding: '72px 24px 48px', textAlign: 'center', background: 'linear-gradient(135deg, #FFF8F0 0%, #FDE8F0 50%, #F9C7DB 100%)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', borderRadius: 20, padding: '6px 16px', marginBottom: 20, border: '1px solid #F9C7DB' }}>
          <Globe size={16} style={{ color: '#A84E78' }} />
          <span style={{ fontSize: '0.8rem', color: '#A84E78', fontWeight: 600 }}>Multilingual Support</span>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#2D1B2E', marginBottom: 16 }}>
          Healthcare in <span style={{ color: '#A84E78' }}>Your Language</span>
        </h1>
        <p style={{ color: '#5C4A5C', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7, fontSize: '1.05rem' }}>
          Sakhi Care AI supports 5 languages covering over 800 million people across India. Every mother deserves guidance she can truly understand.
        </p>
        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
          {[['5', 'Languages'], ['800M+', 'People Covered'], ['95%', 'Avg. Accuracy'], ['24/7', 'Available']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 700, color: '#A84E78' }}>{val}</div>
              <div style={{ fontSize: '0.8rem', color: '#9B8A9B', fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Language Tabs */}
      <section style={{ padding: '48px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", textAlign: 'center', color: '#2D1B2E', marginBottom: 32, fontSize: '1.8rem' }}>Explore Supported Languages</h2>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
          {LANGUAGES.map(lang => (
            <button key={lang.code} onClick={() => setActive(lang.code)}
              style={{ padding: '10px 24px', borderRadius: 999, border: `2px solid ${active === lang.code ? lang.color : '#F0D8E8'}`, background: active === lang.code ? lang.bg : 'white', color: active === lang.code ? lang.color : '#5C4A5C', fontWeight: active === lang.code ? 700 : 500, cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s', fontFamily: "'Inter', sans-serif" }}>
              {lang.flag} {lang.nativeName}
            </button>
          ))}
        </div>

        {activeLang && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {/* Demo card */}
            <div style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: '0 4px 32px rgba(167,78,120,0.10)', border: '1px solid rgba(249,199,219,0.2)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>{activeLang.flag}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', marginBottom: 4 }}>{activeLang.nativeName}</h3>
              <p style={{ color: '#9B8A9B', fontSize: '0.85rem', marginBottom: 20 }}>{activeLang.name} · {activeLang.speakers} speakers</p>
              <div style={{ background: activeLang.bg, borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <p style={{ color: activeLang.color, fontWeight: 600, marginBottom: 4, fontSize: '1rem', lineHeight: 1.6 }}>"{activeLang.example}"</p>
                {activeLang.translation !== activeLang.example && (
                  <p style={{ color: '#9B8A9B', fontSize: '0.8rem', fontStyle: 'italic' }}>{activeLang.translation}</p>
                )}
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: '0.8rem', color: '#9B8A9B', marginBottom: 6, fontWeight: 600 }}>AI Coverage</div>
                <div style={{ background: '#F0D8E8', borderRadius: 999, height: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${activeLang.coverage}%`, background: `linear-gradient(90deg, ${activeLang.color}, #F9C7DB)`, height: '100%', borderRadius: 999, transition: 'width 0.5s ease' }} />
                </div>
                <div style={{ fontSize: '0.75rem', color: activeLang.color, fontWeight: 700, marginTop: 4 }}>{activeLang.coverage}%</div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {activeLang.samplePhrases.map(phrase => (
                  <span key={phrase} style={{ background: '#FFF8F0', border: '1px solid #F0D8E8', borderRadius: 999, padding: '4px 12px', fontSize: '0.8rem', color: '#5C4A5C' }}>{phrase}</span>
                ))}
              </div>
            </div>

            {/* Features for this language */}
            <div style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: '0 4px 32px rgba(167,78,120,0.10)', border: '1px solid rgba(249,199,219,0.2)' }}>
              <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 20, fontSize: '1.2rem' }}>What Sakhi can do in {activeLang.name}</h4>
              {[
                '✅ Full voice input and speech recognition',
                '✅ AI responses in natural, fluent language',
                '✅ Symptom descriptions and guidance',
                '✅ Misinformation fact-checking',
                '✅ Health resource library',
                '✅ Emergency guidance and escalation',
                '✅ Pregnancy milestone tracking',
              ].map(feature => (
                <div key={feature} style={{ padding: '10px 0', borderBottom: '1px solid #FDE8F0', fontSize: '0.9rem', color: '#5C4A5C' }}>{feature}</div>
              ))}
              <Link to="/register" className="btn-primary" style={{ display: 'inline-flex', marginTop: 20, textDecoration: 'none', fontSize: '0.9rem' }}>
                Start in {activeLang.nativeName} <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* All Languages Grid */}
      <section style={{ padding: '0 24px 64px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", textAlign: 'center', color: '#2D1B2E', marginBottom: 32, fontSize: '1.8rem' }}>All Supported Languages</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {LANGUAGES.map(lang => (
            <button key={lang.code} onClick={() => setActive(lang.code)}
              style={{ background: 'white', borderRadius: 16, padding: 24, textAlign: 'center', border: `2px solid ${active === lang.code ? lang.color : 'rgba(249,199,219,0.2)'}`, cursor: 'pointer', boxShadow: '0 4px 20px rgba(167,78,120,0.08)', transition: 'all 0.2s', fontFamily: "'Inter', sans-serif" }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{lang.flag}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#2D1B2E', marginBottom: 4 }}>{lang.nativeName}</div>
              <div style={{ fontSize: '0.75rem', color: '#9B8A9B' }}>{lang.speakers} speakers</div>
              <div style={{ marginTop: 10, background: '#F0D8E8', borderRadius: 999, height: 4 }}>
                <div style={{ width: `${lang.coverage}%`, background: lang.color, height: '100%', borderRadius: 999 }} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
