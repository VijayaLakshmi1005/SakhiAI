import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Mic,
  Languages,
  Activity,
  ShieldCheck,
  BookOpen,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Heart,
  ChevronRight,
  Volume2
} from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState('all');

  const detailedFeatures = [
    {
      id: 'voice-ai',
      category: 'interaction',
      icon: Mic,
      color: '#C77BA7',
      bg: '#FDE8F0',
      title: 'Voice-First Conversational AI',
      tagline: 'Speak naturally, listen warmly — without typing a single word',
      body: 'Pregnancy involves moments of fatigue, stress, or urgency where typing complex symptoms into a screen is impractical. Sakhi’s voice engine allows mothers to speak naturally in their mother tongue, hearing compassionate, spoken guidance in return.',
      bullets: [
        'Hands-free speech-to-text with low audio latency and background noise resilience',
        'Dialect-aware acoustic models optimized for Indian linguistic nuances and accents',
        'Warm, comforting spoken audio synthesis for natural maternal reassurance',
        'Accessible for rural mothers and those with limited reading or digital literacy'
      ],
      preview: {
        type: 'voice',
        text: 'ನನ್ನ ಮಗು ಇಂದು ಕಡಿಮೆ ಚಲಿಸುತ್ತಿದೆ, ಏನು ಮಾಡಬೇಕು?',
        reply: '28 ವಾರಗಳ ನಂತರ ದಿನದಲ್ಲಿ ಕನಿಷ್ಠ 10 ಚಲನೆಗಳನ್ನು 2 ಗಂಟೆಗಳಲ್ಲಿ ಗಮನಿಸಬೇಕು. ತಣ್ಣೀರು ಕುಡಿದು ಎಡ ಮಗ್ಗುಲಲ್ಲಿ ಮಲಗಿ ನೋಡಿ. ಅರ್ಧ ಗಂಟೆಯಲ್ಲೂ ಚಲನೆ ಇಲ್ಲದಿದ್ದರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.'
      }
    },
    {
      id: 'multilingual',
      category: 'language',
      icon: Languages,
      color: '#88A989',
      bg: '#F0F6F0',
      title: 'Native Multilingual Maternal Care',
      tagline: 'Speaking Kannada, Hindi, Tamil, Telugu, and English with cultural sensitivity',
      body: 'Clinical guidance is most comforting and effective when received in one’s own mother tongue. Sakhi avoids awkward literal translations, employing culturally attuned maternal health vocabulary and respectful familial phrasing.',
      bullets: [
        'Full conversational fluency across 5 Indian languages with instant switching',
        'Culturally attuned maternal vocabulary (e.g. Godh Bharai, Seemantha, Postpartum paths)',
        'Accurately interprets regional colloquial terms for pregnancy symptoms and bodily sensations',
        'Preserves strict clinical fidelity across all translated obstetric advice'
      ],
      preview: {
        type: 'languages',
        list: ['ಕನ್ನಡ (Kannada)', 'हिन्दी (Hindi)', 'தமிழ் (Tamil)', 'తెలుగు (Telugu)', 'English']
      }
    },
    {
      id: 'symptom-checker',
      category: 'clinical',
      icon: Activity,
      color: '#A84E78',
      bg: '#F9C7DB',
      title: 'Evidence-Based Symptom Triage',
      tagline: 'Validated triage algorithms aligned with WHO and MoHFW guidelines',
      body: 'Not every pregnancy symptom requires panic, but some demand immediate attention. Sakhi evaluates symptoms against gestational week, severity, and clinical red flags, providing clear, structured next steps for maternal peace of mind.',
      bullets: [
        '4-Tier color-coded triage: Routine/Safe, Self-Care & Monitor, Seek Clinic Care, Immediate Emergency',
        'Gestational week calibration (differentiates 1st, 2nd, and 3rd trimester physiological norms)',
        'Early red-flag identification for Pre-eclampsia, Gestational Diabetes, and Preterm Labor',
        'Structured clinical summary generator ready to share with your visiting obstetrician'
      ],
      preview: {
        type: 'triage',
        levels: [
          { name: 'Safe / Routine', desc: 'Normal physiological changes', color: '#059669', bg: '#D1FAE5' },
          { name: 'Monitor & Self-Care', desc: 'Mild discomfort, observe 24-48h', color: '#2563EB', bg: '#DBEAFE' },
          { name: 'Seek Clinic Care', desc: 'Schedule visit within 24 hours', color: '#D97706', bg: '#FEF3C7' },
          { name: 'Emergency Care', desc: 'Call 108 or hospital immediately', color: '#DC2626', bg: '#FEE2E2' }
        ]
      }
    },
    {
      id: 'misinfo-checker',
      category: 'clinical',
      icon: ShieldCheck,
      color: '#C77BA7',
      bg: '#FCEFD9',
      title: 'Misinformation & Folklore Fact-Checker',
      tagline: 'Debunking dangerous pregnancy myths with peer-reviewed obstetric science',
      body: 'From dangerous home remedies to social media panic, misinformation during pregnancy can have severe health consequences. Sakhi analyzes claims and folk remedies with scientific rigour, explaining facts warmly without condescension.',
      bullets: [
        'Clear verdict badges: Supported by Evidence, Misleading / Inaccurate, or Unverifiable',
        'Debunks common Indian dietary myths (papaya, saffron skin-tone myths, ghee for easy labor)',
        'Cites accredited medical sources and obstetric literature for every debunked claim',
        'Respectful tone that honors cultural traditions while safeguarding maternal and fetal health'
      ],
      preview: {
        type: 'claim',
        claim: 'Does drinking raw saffron milk ensure a fair-skinned baby?',
        verdict: 'Misleading / Culturally Common',
        fact: 'Skin color is determined purely by genetics (melanin). Saffron in moderation provides antioxidants and improves mood, but has zero impact on fetal skin color.'
      }
    },
    {
      id: 'health-resources',
      category: 'education',
      icon: BookOpen,
      color: '#88A989',
      bg: '#F0F6F0',
      title: 'Curated Maternal Health Library',
      tagline: 'Week-by-week guides, nutrition roadmaps, and prenatal exercise plans',
      body: 'Access a wealth of verified articles, trimester checklists, and regional dietary plans curated specifically for Indian mothers. From iron-rich vegetarian recipes to hospital bag packing lists, everything is organized clearly.',
      bullets: [
        'Week-by-week fetal development tracking with anatomical size comparisons',
        'Indian vegetarian and non-vegetarian maternal nutrition plans rich in folate, iron, and calcium',
        'Obstetrician-approved prenatal yoga, pelvic floor exercises, and breathing techniques',
        'Downloadable checklists for antenatal tests, ultrasound milestones, and delivery preparation'
      ],
      preview: {
        type: 'resources',
        items: ['First Trimester Nutrition Guide', 'Fetal Kick Counting Protocol', 'Labour Hospital Bag Checklist', 'Postpartum Mental Wellness']
      }
    },
    {
      id: 'emergency-guidance',
      category: 'emergency',
      icon: PhoneCall,
      color: '#DC2626',
      bg: '#FEE2E2',
      title: '24/7 Emergency Guidance & 108 Protocol',
      tagline: 'Critical danger-sign recognition and rapid life-saving triage',
      body: 'When urgent complications occur, seconds count. Sakhi immediately highlights obstetric danger signs, offers step-by-step calming instructions, and provides a direct one-tap link to India’s 108 emergency ambulance response network.',
      bullets: [
        'One-tap direct dialer to 108 Emergency ambulance dispatch',
        'Clear identification of danger signs: severe bleeding, seizures, fluid rupture, or absence of movement',
        'Actionable immediate guidance on positioning and hydration while awaiting transport',
        'Emergency checklist for birth partners and family members during unexpected labor onset'
      ],
      preview: {
        type: 'emergency',
        dial: '108 (National Emergency Service)',
        rules: ['Lie down on left side', 'Do not take unprescribed medicine', 'Keep medical file & Aadhaar card ready']
      }
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#FFF8F0' }}>
      <PublicNavbar />

      {/* Hero Section */}
      <section className="gradient-hero" style={{ padding: '70px 0 60px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255,255,255,0.85)',
                padding: '6px 18px',
                borderRadius: '9999px',
                border: '1px solid #F9C7DB',
                marginBottom: '20px'
              }}
            >
              <Sparkles size={16} color="#A84E78" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#A84E78' }}>
                Comprehensive Platform Capabilities
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
                fontWeight: 800,
                color: '#2D1B2E',
                lineHeight: 1.2,
                marginBottom: '20px'
              }}
            >
              Intelligent, Evidence-Based Maternal Healthcare
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: '#5C4A5C',
                lineHeight: 1.7,
                maxWidth: '780px',
                margin: '0 auto'
              }}
            >
              Every feature of Sakhi Care AI has been crafted with clinical obstetric rigor, linguistic warmth, and a deep understanding of the diverse realities of Indian mothers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Feature Cards List */}
      <section style={{ padding: '60px 0 80px', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {detailedFeatures.map((feat, index) => {
              const Icon = feat.icon;
              const isEven = index % 2 === 1;

              return (
                <motion.div
                  key={feat.id}
                  id={feat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6 }}
                  className="sakhi-card"
                  style={{
                    padding: 'clamp(32px, 4vw, 48px)',
                    borderRadius: '28px',
                    border: '1px solid #F9C7DB',
                    boxShadow: '0 10px 40px rgba(168,78,120,0.08)',
                    background: '#FFFFFF'
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                      gap: '40px',
                      alignItems: 'center'
                    }}
                  >
                    {/* Content Column */}
                    <div style={{ order: isEven ? 2 : 1 }}>
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '16px',
                          background: feat.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '20px'
                        }}
                      >
                        <Icon size={28} color={feat.color} />
                      </div>

                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: feat.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {feat.tagline}
                      </span>

                      <h2
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)',
                          color: '#2D1B2E',
                          marginTop: '6px',
                          marginBottom: '16px'
                        }}
                      >
                        {feat.title}
                      </h2>

                      <p style={{ fontSize: '1rem', color: '#5C4A5C', lineHeight: 1.7, marginBottom: '24px' }}>
                        {feat.body}
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {feat.bullets.map((b, bIdx) => (
                          <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                              <CheckCircle2 size={13} color="#A84E78" />
                            </div>
                            <span style={{ fontSize: '0.92rem', color: '#2D1B2E', lineHeight: 1.5, fontWeight: 500 }}>
                              {b}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visual Preview Card Column */}
                    <div style={{ order: isEven ? 1 : 2 }}>
                      <div
                        style={{
                          background: '#FFF8F0',
                          border: '1px solid #F0D8E8',
                          borderRadius: '24px',
                          padding: '32px',
                          boxShadow: 'inset 0 2px 8px rgba(168,78,120,0.03)'
                        }}
                      >
                        {/* Voice preview */}
                        {feat.preview.type === 'voice' && (
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Volume2 size={18} color="#A84E78" />
                              </div>
                              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78' }}>
                                Voice Query & Spoken Triage
                              </span>
                            </div>
                            <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '16px', border: '1px solid #F9C7DB', marginBottom: '16px' }}>
                              <div style={{ fontSize: '0.75rem', color: '#9B8A9B', fontWeight: 600, marginBottom: '4px' }}>MOTHER (KANNADA)</div>
                              <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#2D1B2E' }}>"{feat.preview.text}"</div>
                            </div>
                            <div style={{ background: 'linear-gradient(135deg, #FDE8F0, #FFFFFF)', padding: '16px', borderRadius: '16px', border: '1px solid #F0D8E8' }}>
                              <div style={{ fontSize: '0.75rem', color: '#A84E78', fontWeight: 700, marginBottom: '4px' }}>SAKHI SPOKEN GUIDANCE</div>
                              <div style={{ fontSize: '0.9rem', color: '#5C4A5C', lineHeight: 1.6 }}>{feat.preview.reply}</div>
                            </div>
                          </div>
                        )}

                        {/* Languages preview */}
                        {feat.preview.type === 'languages' && (
                          <div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#88A989', display: 'block', marginBottom: '16px' }}>
                              Supported Maternal Languages
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              {feat.preview.list.map(l => (
                                <div key={l} style={{ background: '#FFFFFF', padding: '12px 16px', borderRadius: '12px', border: '1px solid #E0EEDF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                  <span style={{ fontWeight: 600, color: '#2D1B2E' }}>{l}</span>
                                  <span style={{ fontSize: '0.75rem', background: '#D1FAE5', color: '#059669', padding: '2px 8px', borderRadius: '9999px', fontWeight: 600 }}>Active</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Triage levels preview */}
                        {feat.preview.type === 'triage' && (
                          <div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', display: 'block', marginBottom: '16px' }}>
                              Clinical Urgency Hierarchy
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              {feat.preview.levels.map(lvl => (
                                <div key={lvl.name} style={{ background: lvl.bg, padding: '12px 16px', borderRadius: '14px', borderLeft: `5px solid ${lvl.color}` }}>
                                  <div style={{ fontWeight: 700, color: lvl.color, fontSize: '0.9rem' }}>{lvl.name}</div>
                                  <div style={{ fontSize: '0.8rem', color: '#2D1B2E', marginTop: '2px' }}>{lvl.desc}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Misinfo Claim preview */}
                        {feat.preview.type === 'claim' && (
                          <div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#C77BA7', display: 'block', marginBottom: '16px' }}>
                              Fact-Check Example
                            </span>
                            <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '14px', border: '1px solid #F9C7DB', marginBottom: '14px' }}>
                              <div style={{ fontSize: '0.75rem', color: '#9B8A9B', fontWeight: 600 }}>POPULAR CLAIM</div>
                              <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.92rem', marginTop: '4px' }}>"{feat.preview.claim}"</div>
                            </div>
                            <div style={{ background: '#FEE2E2', color: '#DC2626', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, display: 'inline-block', marginBottom: '12px' }}>
                              Verdict: {feat.preview.verdict}
                            </div>
                            <p style={{ fontSize: '0.88rem', color: '#5C4A5C', lineHeight: 1.6, margin: 0 }}>
                              {feat.preview.fact}
                            </p>
                          </div>
                        )}

                        {/* Resources preview */}
                        {feat.preview.type === 'resources' && (
                          <div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#88A989', display: 'block', marginBottom: '16px' }}>
                              Featured Guides
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              {feat.preview.items.map(item => (
                                <div key={item} style={{ background: '#FFFFFF', padding: '14px', borderRadius: '12px', border: '1px solid #F0D8E8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#2D1B2E' }}>{item}</span>
                                  <ChevronRight size={16} color="#A84E78" />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Emergency preview */}
                        {feat.preview.type === 'emergency' && (
                          <div>
                            <div style={{ background: '#FEE2E2', border: '2px solid #FCA5A5', padding: '16px', borderRadius: '16px', marginBottom: '16px', textAlign: 'center' }}>
                              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#DC2626' }}>NATIONAL AMBULANCE DISPATCH</div>
                              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#991B1B', margin: '4px 0' }}>{feat.preview.dial}</div>
                              <a href="tel:108" style={{ display: 'inline-block', background: '#DC2626', color: '#FFF', padding: '8px 20px', borderRadius: '9999px', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none', marginTop: '6px' }}>
                                Tap to Call 108
                              </a>
                            </div>
                            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2D1B2E', display: 'block', marginBottom: '8px' }}>
                              Immediate Crisis Protocols:
                            </span>
                            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.85rem', color: '#5C4A5C', lineHeight: 1.6 }}>
                              {feat.preview.rules.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Action Banner */}
      <section style={{ padding: '70px 0', background: '#FFF8F0', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.3rem', color: '#2D1B2E', marginBottom: '16px' }}>
            Ready to experience these features?
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#5C4A5C', lineHeight: 1.6, marginBottom: '32px' }}>
            Register in seconds and begin chatting with Sakhi in your mother tongue today.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>
              <span>Start Free With Sakhi</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/resources" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Browse Free Health Guides
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
