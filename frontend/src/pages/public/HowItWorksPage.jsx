import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  UserPlus,
  Mic,
  Cpu,
  HeartHandshake,
  CalendarCheck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Languages,
  Sparkles,
  HelpCircle,
  Volume2
} from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

export default function HowItWorksPage() {
  const steps = [
    {
      step: '01',
      title: 'Simple Onboarding & Language Selection',
      tagline: 'Get started in under 60 seconds',
      description:
        'Create your secure, private profile with just basic details. Choose your preferred mother tongue (Kannada, Hindi, Tamil, Telugu, or English) and enter your current gestational week or expected due date. Sakhi immediately customizes all tips and milestone tracking to your exact pregnancy timeline.',
      icon: UserPlus,
      color: '#A84E78',
      bg: '#FDE8F0',
      illustration: 'onboarding'
    },
    {
      step: '02',
      title: 'Express Queries Freely by Voice or Text',
      tagline: 'No complex typing, just natural conversation',
      description:
        'Tap the gentle microphone icon and talk as you would to a trusted friend or elder sister. Whether you have questions about strange belly twinges, food cravings, laboratory ultrasound terms, or emotional anxiety, speak naturally in your dialect or type whenever preferred.',
      icon: Mic,
      color: '#C77BA7',
      bg: '#FCEFD9',
      illustration: 'voice'
    },
    {
      step: '03',
      title: 'AI Clinical Triage & Misinformation Check',
      tagline: 'Evidence-based algorithms cross-referenced against WHO protocols',
      description:
        'Sakhi immediately evaluates your query against clinical obstetrics rules from WHO, MoHFW, and FOGSI. If you ask about a viral home remedy or dietary rumor, Sakhi checks its medical validity and flags misleading advice before any harm occurs.',
      icon: Cpu,
      color: '#88A989',
      bg: '#F0F6F0',
      illustration: 'triage'
    },
    {
      step: '04',
      title: 'Actionable Advice & Compassionate Reassurance',
      tagline: 'Clear, comforting guidance without overwhelming jargon',
      description:
        'You receive clear, categorized feedback: reassuring explanations for benign symptoms, home-care recommendations for mild discomforts, or explicit instructions to visit your doctor. If urgent obstetric red flags are detected, 108 emergency contact buttons appear immediately.',
      icon: HeartHandshake,
      color: '#A84E78',
      bg: '#F9C7DB',
      illustration: 'guidance'
    },
    {
      step: '05',
      title: 'Continuous Tracking & Doctor Summary Reports',
      tagline: 'Your complete pregnancy companion through every trimester',
      description:
        'Log your weekly symptoms, track kick counts in the third trimester, and record blood pressure or blood sugar readings. Prior to your antenatal checkup, generate an organized summary report in one click to show your doctor or ASHA worker.',
      icon: CalendarCheck,
      color: '#88A989',
      bg: '#FCEFD9',
      illustration: 'tracking'
    }
  ];

  const renderIllustration = (type) => {
    switch (type) {
      case 'onboarding':
        return (
          <div style={{ background: '#FFFFFF', padding: '28px', borderRadius: '20px', border: '1px solid #F9C7DB', boxShadow: '0 8px 30px rgba(168,78,120,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Languages size={18} color="#A84E78" />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2D1B2E' }}>Language Preference</div>
                <div style={{ fontSize: '0.75rem', color: '#9B8A9B' }}>Select once, change anytime</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '16px' }}>
              {['🇮🇳 ಕನ್ನಡ (Kannada)', '🇮🇳 हिन्दी (Hindi)', '🇮🇳 தமிழ் (Tamil)', '🇮🇳 తెలుగు (Telugu)'].map((l, i) => (
                <div key={l} style={{ padding: '10px 12px', borderRadius: '12px', background: i === 0 ? '#FDE8F0' : '#FFF8F0', border: i === 0 ? '2px solid #A84E78' : '1px solid #F0D8E8', fontSize: '0.82rem', fontWeight: 600, color: i === 0 ? '#A84E78' : '#5C4A5C', textAlign: 'center' }}>
                  {l}
                </div>
              ))}
            </div>
            <div style={{ background: '#FFF8F0', padding: '12px 16px', borderRadius: '12px', border: '1px solid #F0D8E8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', color: '#5C4A5C' }}>Current Stage:</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78' }}>Week 24 (2nd Trimester)</span>
            </div>
          </div>
        );

      case 'voice':
        return (
          <div style={{ background: '#FFFFFF', padding: '28px', borderRadius: '20px', border: '1px solid #F9C7DB', boxShadow: '0 8px 30px rgba(168,78,120,0.06)', textAlign: 'center' }}>
            <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="mic-ring" />
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, #C77BA7, #A84E78)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(168,78,120,0.3)' }}>
                <Mic size={28} color="#FFFFFF" />
              </div>
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', marginBottom: '8px' }}>
              Listening to mother's voice...
            </div>
            {/* Audio Waveform Graphic */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', height: '36px', marginBottom: '16px' }}>
              {[16, 28, 20, 36, 18, 30, 22, 34, 14, 26].map((h, i) => (
                <div key={i} style={{ width: '4px', height: `${h}px`, borderRadius: '9999px', background: '#C77BA7' }} />
              ))}
            </div>
            <div style={{ background: '#FFF8F0', padding: '12px 14px', borderRadius: '12px', border: '1px solid #F0D8E8', fontSize: '0.85rem', color: '#2D1B2E', fontStyle: 'italic' }}>
              "ನನ್ನ ಹೊಟ್ಟೆಯಲ್ಲಿ ಮಗು ಚಲಿಸುವುದು ಸ್ವಲ್ಪ ಕಡಿಮೆಯಾಗಿದೆ..."
            </div>
          </div>
        );

      case 'triage':
        return (
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '20px', border: '1px solid #F9C7DB', boxShadow: '0 8px 30px rgba(168,78,120,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2D1B2E' }}>Obstetric Triage Engine</span>
              <span style={{ fontSize: '0.75rem', background: '#D1FAE5', color: '#059669', padding: '3px 10px', borderRadius: '9999px', fontWeight: 600 }}>Validated</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ background: '#D1FAE5', padding: '10px 14px', borderRadius: '12px', borderLeft: '4px solid #059669', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#059669' }}>Routine Physiological</span>
                <span style={{ fontSize: '0.75rem', color: '#065F46' }}>Safe • Home Care</span>
              </div>
              <div style={{ background: '#DBEAFE', padding: '10px 14px', borderRadius: '12px', borderLeft: '4px solid #2563EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#2563EB' }}>Mild Discomfort</span>
                <span style={{ fontSize: '0.75rem', color: '#1E40AF' }}>Monitor 24-48h</span>
              </div>
              <div style={{ background: '#FEF3C7', padding: '10px 14px', borderRadius: '12px', borderLeft: '4px solid #D97706', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#D97706' }}>Potential Concern</span>
                <span style={{ fontSize: '0.75rem', color: '#92400E' }}>Visit Clinic</span>
              </div>
              <div style={{ background: '#FEE2E2', padding: '10px 14px', borderRadius: '12px', borderLeft: '4px solid #DC2626', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#DC2626' }}>Red Flag Emergency</span>
                <span style={{ fontSize: '0.75rem', color: '#991B1B' }}>Dial 108 Now</span>
              </div>
            </div>
          </div>
        );

      case 'guidance':
        return (
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '20px', border: '1px solid #F9C7DB', boxShadow: '0 8px 30px rgba(168,78,120,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Sparkles size={18} color="#A84E78" />
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78' }}>Personalized Guidance</span>
            </div>
            <div style={{ background: '#FFF8F0', padding: '14px', borderRadius: '14px', border: '1px solid #F0D8E8', marginBottom: '14px' }}>
              <p style={{ fontSize: '0.88rem', color: '#2D1B2E', lineHeight: 1.5, margin: 0, fontWeight: 500 }}>
                "Drink 1 glass of cold water and lie on your left lateral side for 40 minutes. Baby movements peak after meals."
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#5C4A5C' }}>
                <CheckCircle2 size={14} color="#059669" />
                <span>Kick counter active (Count to 10 kicks)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#5C4A5C' }}>
                <CheckCircle2 size={14} color="#059669" />
                <span>Audio explanation available in Kannada</span>
              </div>
            </div>
          </div>
        );

      case 'tracking':
        return (
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '20px', border: '1px solid #F9C7DB', boxShadow: '0 8px 30px rgba(168,78,120,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2D1B2E' }}>Weekly Milestone: Week 24</span>
              <span style={{ fontSize: '0.75rem', color: '#C77BA7', fontWeight: 600 }}>Baby Size: Papaya</span>
            </div>
            <div style={{ background: '#FFF8F0', padding: '14px', borderRadius: '14px', border: '1px solid #F0D8E8', marginBottom: '14px' }}>
              <div style={{ fontSize: '0.78rem', color: '#9B8A9B', fontWeight: 600 }}>UPCOMING HEALTH CHECKS</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#2D1B2E', marginTop: '4px' }}>
                Glucose Challenge Test (OGTT) & Tetanus Booster
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid #FDE8F0' }}>
              <span style={{ fontSize: '0.8rem', color: '#5C4A5C' }}>Doctor Summary Ready:</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#88A989' }}>1-Click Export PDF</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#FFF8F0' }}>
      <PublicNavbar />

      {/* Hero */}
      <section className="gradient-hero" style={{ padding: '70px 0 60px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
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
                Seamless User Journey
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
              How Sakhi Care AI Works
            </h1>

            <p style={{ fontSize: '1.15rem', color: '#5C4A5C', lineHeight: 1.7, maxWidth: '750px', margin: '0 auto' }}>
              From your very first question to post-delivery recovery, discover how our voice-first platform guides, reassures, and protects you at every step.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Alternating Steps Section */}
      <section style={{ padding: '80px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {steps.map((st, idx) => {
              const Icon = st.icon;
              const isEven = idx % 2 === 1;

              return (
                <motion.div
                  key={st.step}
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '48px',
                    alignItems: 'center'
                  }}
                >
                  {/* Text Details (Alternating) */}
                  <div style={{ order: isEven ? 2 : 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                      <span
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: '2.5rem',
                          fontWeight: 800,
                          color: '#A84E78',
                          lineHeight: 1
                        }}
                      >
                        {st.step}
                      </span>
                      <div
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          background: st.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Icon size={22} color={st.color} />
                      </div>
                    </div>

                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: st.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {st.tagline}
                    </span>

                    <h2
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 'clamp(1.7rem, 2.5vw, 2.2rem)',
                        color: '#2D1B2E',
                        marginTop: '6px',
                        marginBottom: '16px'
                      }}
                    >
                      {st.title}
                    </h2>

                    <p style={{ fontSize: '1.02rem', color: '#5C4A5C', lineHeight: 1.7, margin: 0 }}>
                      {st.description}
                    </p>
                  </div>

                  {/* Visual Illustration Card (Alternating) */}
                  <div style={{ order: isEven ? 1 : 2 }}>
                    <div
                      style={{
                        background: '#FFF8F0',
                        border: '1px solid #F9C7DB',
                        borderRadius: '28px',
                        padding: '32px',
                        boxShadow: '0 12px 40px rgba(168,78,120,0.08)'
                      }}
                    >
                      {renderIllustration(st.illustration)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clinical Integrity Reassurance */}
      <section style={{ padding: '70px 0', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <ShieldCheck size={28} color="#A84E78" />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#2D1B2E', marginBottom: '14px' }}>
            Built with Clinical Safety at Core
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#5C4A5C', lineHeight: 1.7, marginBottom: '32px' }}>
            Sakhi does not invent medical facts. Every symptom assessment is evaluated against pre-approved clinical decision trees vetted by senior gynecologists and public health specialists.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>
              <span>Try It Yourself Now</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/features" className="btn-secondary" style={{ textDecoration: 'none' }}>
              View Clinical Protocols
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
