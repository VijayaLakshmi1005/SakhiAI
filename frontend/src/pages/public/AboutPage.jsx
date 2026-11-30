import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Heart,
  Target,
  Eye,
  ShieldCheck,
  Languages,
  Sparkles,
  AlertTriangle,
  Award,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

export default function AboutPage() {
  const pillars = [
    {
      icon: Languages,
      title: 'Linguistic Inclusivity',
      subtitle: 'Speaking Her Mother Tongue',
      color: '#C77BA7',
      bg: '#FDE8F0',
      description:
        'India’s maternal health crisis cannot be solved in English alone. Sakhi Care AI supports Kannada, Hindi, Tamil, Telugu, and English, accommodating colloquial dialects, local pregnancy terms, and spoken communication so literacy is never a barrier.'
    },
    {
      icon: ShieldCheck,
      title: 'Medical Accuracy',
      subtitle: 'Rooted in Clinical Science',
      color: '#88A989',
      bg: '#F0F6F0',
      description:
        'Every response, symptom check, and nutritional tip is grounded in World Health Organization (WHO), Federation of Obstetric and Gynaecological Societies of India (FOGSI), and Ministry of Health & Family Welfare (MoHFW) protocols.'
    },
    {
      icon: Sparkles,
      title: 'Accessible Design',
      subtitle: 'Gentle, Calming, and Voice-First',
      color: '#A84E78',
      bg: '#F9C7DB',
      description:
        'Pregnancy can bring overwhelming anxiety. Sakhi’s gentle voice interactions, calming pastel design system, and low-cognitive-load interface provide immediate warmth and comfort whenever doubts arise.'
    }
  ];

  const govPrograms = [
    {
      acronym: 'PMMVY',
      name: 'Pradhan Mantri Matru Vandana Yojana',
      role: 'Direct Benefit Transfer & Nutrition Support',
      description:
        'Sakhi helps pregnant women navigate registration requirements, ANC checkup milestones, and documentation needed to receive financial maternity benefits.'
    },
    {
      acronym: 'JSY',
      name: 'Janani Suraksha Yojana',
      role: 'Promoting Institutional Delivery',
      description:
        'Guiding mothers toward safe, accredited hospital deliveries rather than unassisted home births, reducing neonatal and maternal mortality.'
    },
    {
      acronym: 'ASHA & AWC',
      name: 'Grassroots Healthcare Synergy',
      role: 'Empowering Anganwadi & ASHA Workers',
      description:
        'Serving as an educational companion that complements the vital on-ground work of Accredited Social Health Activists (ASHA) in rural communities.'
    },
    {
      acronym: 'PMSMA',
      name: 'Pradhan Mantri Surakshit Matritva Abhiyan',
      role: 'Fixed-Day Quality Antenatal Care',
      description:
        'Reminding women to attend monthly 9th-day comprehensive antenatal examinations with qualified obstetricians at government health facilities.'
    }
  ];

  const stats = [
    { value: '5+', label: 'Indian Languages', sub: 'Native voice & text' },
    { value: '24/7', label: 'Continuous Care', sub: 'Instant emergency triage' },
    { value: '100%', label: 'Privacy Respected', sub: 'Confidential consultations' },
    { value: 'WHO/MoHFW', label: 'Clinical Standards', sub: 'Evidence-based guidance' }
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
              <Heart size={16} color="#A84E78" fill="#F9C7DB" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#A84E78' }}>
                Our Mission & Purpose
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
                fontWeight: 800,
                color: '#2D1B2E',
                lineHeight: 1.2,
                marginBottom: '24px'
              }}
            >
              Transforming Maternal Healthcare Across India
            </h1>

            <p
              style={{
                fontSize: '1.2rem',
                color: '#5C4A5C',
                lineHeight: 1.7,
                maxWidth: '820px',
                margin: '0 auto',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              We believe every expectant mother, regardless of her language, geographic location, or economic background, deserves compassionate, medically verified, and culturally respectful healthcare guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section style={{ background: '#FFFFFF', padding: '36px 0', borderBottom: '1px solid #F0D8E8' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', textAlign: 'center' }}>
            {stats.map((s, idx) => (
              <div key={idx}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', fontWeight: 800, color: '#A84E78' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#2D1B2E', marginTop: '4px' }}>
                  {s.label}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#9B8A9B' }}>
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section style={{ padding: '80px 0', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="sakhi-card"
              style={{
                padding: '40px',
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid #F9C7DB',
                boxShadow: '0 8px 32px rgba(168,78,120,0.08)'
              }}
            >
              <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Target size={26} color="#A84E78" />
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', marginBottom: '16px' }}>
                Our Mission
              </h2>
              <p style={{ fontSize: '1rem', color: '#5C4A5C', lineHeight: 1.7 }}>
                To bridge India's maternal health divide by placing a voice-first, medically accurate AI companion in the hands of every mother. We empower women with actionable prenatal education, debunk dangerous myths, and facilitate timely hospital interventions before complications arise.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="sakhi-card"
              style={{
                padding: '40px',
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid #F9C7DB',
                boxShadow: '0 8px 32px rgba(168,78,120,0.08)'
              }}
            >
              <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: '#F0F6F0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Eye size={26} color="#88A989" />
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', marginBottom: '16px' }}>
                Our Vision
              </h2>
              <p style={{ fontSize: '1rem', color: '#5C4A5C', lineHeight: 1.7 }}>
                An India with zero preventable maternal deaths, where rural and urban mothers alike experience their pregnancy with dignity, joy, and psychological security. We envision technology as an equalizer that elevates community health workers and builds confident families.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Why Sakhi: 3 Pillars */}
      <section style={{ padding: '80px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 56px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#A84E78', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Core Philosophy
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.7rem)', color: '#2D1B2E', marginTop: '8px', marginBottom: '16px' }}>
              The Three Pillars of Sakhi Care AI
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#5C4A5C' }}>
              Every feature of our platform is anchored upon three non-negotiable principles.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="sakhi-card"
                  style={{
                    padding: '36px 30px',
                    borderRadius: '24px',
                    background: '#FFF8F0',
                    border: '1px solid #F0D8E8',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                    <Icon size={26} color={p.color} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: p.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {p.subtitle}
                  </span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#2D1B2E', margin: '6px 0 14px' }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: '#5C4A5C', lineHeight: 1.7, margin: 0 }}>
                    {p.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alignment with Government Health Programs */}
      <section style={{ padding: '80px 0', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 56px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#88A989', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Public Health Synergies
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.7rem)', color: '#2D1B2E', marginTop: '8px', marginBottom: '16px' }}>
              Aligned with National Maternal Health Programs
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#5C4A5C' }}>
              Sakhi is engineered to support and reinforce India's flagship government healthcare schemes, amplifying institutional care and grassroot outreach.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {govPrograms.map((prog, i) => (
              <div
                key={prog.acronym}
                className="sakhi-card"
                style={{
                  padding: '28px',
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1px solid #F9C7DB',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#A84E78', fontFamily: "'Playfair Display', serif" }}>
                    {prog.acronym}
                  </span>
                  <Building2 size={18} color="#C77BA7" />
                </div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#2D1B2E', marginBottom: '4px' }}>
                  {prog.name}
                </h4>
                <div style={{ fontSize: '0.78rem', color: '#88A989', fontWeight: 600, marginBottom: '12px' }}>
                  {prog.role}
                </div>
                <p style={{ fontSize: '0.86rem', color: '#5C4A5C', lineHeight: 1.6, margin: 0 }}>
                  {prog.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Medical Advisory Disclaimer Box */}
      <section style={{ padding: '60px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px' }}>
          <div
            style={{
              background: '#FFF8F0',
              border: '2px solid #F9C7DB',
              borderRadius: '24px',
              padding: '36px',
              boxShadow: '0 8px 30px rgba(168,78,120,0.06)',
              display: 'flex',
              gap: '24px',
              alignItems: 'flex-start'
            }}
          >
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <AlertTriangle size={24} color="#A84E78" />
            </div>

            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: '#2D1B2E', marginBottom: '10px' }}>
                Medical & Clinical Advisory Disclaimer
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#5C4A5C', lineHeight: 1.7, marginBottom: '12px' }}>
                Sakhi Care AI is an AI-powered conversational support, triage, and educational platform. It provides information based on international and national obstetrics protocols, but <strong>is not a licensed medical practitioner</strong>.
              </p>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.88rem', color: '#5C4A5C', lineHeight: 1.6 }}>
                <li>Do not delay seeking clinical attention or disregard professional medical advice based on information received from Sakhi.</li>
                <li>In case of active vaginal bleeding, severe abdominal pain, persistent high fever, leaking fluid, or convulsions, immediately call <strong>108 (Emergency)</strong> or proceed to the nearest hospital.</li>
                <li>Prescription dosages and individual medical conditions must always be monitored by an obstetrician or gynecologist.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ padding: '60px 0 80px', background: '#FFF8F0', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#2D1B2E', marginBottom: '16px' }}>
            Join Us in Reimagining Maternal Care
          </h2>
          <p style={{ fontSize: '1rem', color: '#5C4A5C', lineHeight: 1.6, marginBottom: '28px' }}>
            Experience our voice AI assistant and discover how Sakhi can provide reassurance throughout pregnancy.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>
              <span>Get Started Free</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
