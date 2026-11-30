import { useState, useEffect } from 'react';
import {
  Baby, Calendar, Clock, Heart, Sparkles, CheckCircle2,
  AlertCircle, Save, FileText, Award, Info, ChevronLeft,
  ChevronRight, PhoneCall, ShieldCheck, MapPin
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import UserSidebar from '../../components/layout/UserSidebar';
import UserBottomNav from '../../components/layout/UserBottomNav';
import axios from 'axios';

// 40 Weeks Data with Fruit Comparisons & Clinical Milestones
const WEEKLY_FACTS = {
  1: { fruit: 'Poppy seed 🫐', length: '0.1 mm', weight: '< 1 g', baby: 'Fertilization and implantation in uterine lining.', mom: 'Uterine lining prepares. Start daily 400mcg folic acid.' },
  2: { fruit: 'Sesame seed 🌾', length: '0.2 mm', weight: '< 1 g', baby: 'Blastocyst forms amniotic sac and primitive placenta.', mom: 'Ovulation and fertilization occur.' },
  3: { fruit: 'Chia seed 🌱', length: '0.4 mm', weight: '< 1 g', baby: 'Genetic blueprint is fully set (chromosomes combined).', mom: 'First hormonal signals; home pregnancy test may soon be positive.' },
  4: { fruit: 'Poppy seed 🌺', length: '1 mm', weight: '< 1 g', baby: 'Neural tube (brain and spinal cord) starts forming.', mom: 'Missed period, mild cramping or spotting as egg nests.' },
  5: { fruit: 'Apple seed 🍎', length: '2 mm', weight: '< 1 g', baby: 'Tiny heart begins to beat and circulate blood.', mom: 'Morning sickness, fatigue, and breast tenderness begin.' },
  6: { fruit: 'Sweet pea 🫛', length: '4 mm', weight: '< 1 g', baby: 'Facial features, nostrils, and arm buds appear.', mom: 'Frequent urination due to hCG hormones.' },
  7: { fruit: 'Blueberry 🫐', length: '10 mm', weight: '1 g', baby: 'Brain generates 100 new nerve cells per minute.', mom: 'Food cravings and aversions may intensify.' },
  8: { fruit: 'Raspberry 🍓', length: '1.6 cm', weight: '1 g', baby: 'Webbed fingers and toes emerge; eyelids form.', mom: 'Uterus expands from lemon to grapefruit size.' },
  9: { fruit: 'Green olive 🫒', length: '2.3 cm', weight: '2 g', baby: 'Embryo officially becomes a fetus. Heartbeat audible on doppler.', mom: 'Mood swings from surging progesterone.' },
  10: { fruit: 'Prune 🍑', length: '3.1 cm', weight: '4 g', baby: 'Vital organs (kidneys, intestines, liver) functional.', mom: 'Blood volume increases by 10%; mild dizziness.' },
  11: { fruit: 'Lime 🍋', length: '4.1 cm', weight: '7 g', baby: 'Baby starts kicking and swallowing amniotic fluid.', mom: 'Fingernails and hair may grow faster.' },
  12: { fruit: 'Plum 🫐', length: '5.4 cm', weight: '14 g', baby: 'Reflexes develop; fingers curl and toes curl.', mom: 'First trimester ends soon; nausea often subsides.' },
  13: { fruit: 'Lemon 🍋', length: '7.4 cm', weight: '23 g', baby: 'Unique vocal cords and vocal cords form.', mom: 'End of 1st trimester! Energy begins returning.' },
  14: { fruit: 'Nectarine 🍑', length: '8.7 cm', weight: '43 g', baby: 'Baby can make facial expressions and suck thumb.', mom: 'Entering 2nd trimester! "Pregnancy glow" emerges.' },
  15: { fruit: 'Apple 🍏', length: '10.1 cm', weight: '70 g', baby: 'Baby senses light and develops taste buds.', mom: 'Mild nasal congestion due to increased blood supply.' },
  16: { fruit: 'Avocado 🥑', length: '11.6 cm', weight: '100 g', baby: 'Eyes make gentle movements; skeleton hardens.', mom: 'First flutter movements (quickening) may be felt!' },
  17: { fruit: 'Pomegranate 🪴', length: '13 cm', weight: '140 g', baby: 'Adipose fat stores begin to form beneath skin.', mom: 'Appetite surges. Focus on protein and iron.' },
  18: { fruit: 'Bell pepper 🫑', length: '14.2 cm', weight: '190 g', baby: 'Baby can hear your voice and heartbeat!', mom: 'Backaches might begin; try supportive footwear.' },
  19: { fruit: 'Mango 🥭', length: '15.3 cm', weight: '240 g', baby: 'Vernix caseosa protects baby’s skin from fluid.', mom: 'Round ligament pains when standing quickly.' },
  20: { fruit: 'Banana 🍌', length: '16.4 cm', weight: '300 g', baby: 'Halfway milestone! Anomaly ultrasound scan (TIFFA).', mom: 'Belly button may pop out; linea nigra deepens.' },
  21: { fruit: 'Carrot 🥕', length: '26.7 cm', weight: '360 g', baby: 'Bone marrow begins producing blood cells.', mom: 'Leg cramps at night; increase magnesium and water.' },
  22: { fruit: 'Papaya 🍈', length: '27.8 cm', weight: '430 g', baby: 'Grip strengthens; baby touches own face.', mom: 'Stretch marks may appear; keep skin moisturized.' },
  23: { fruit: 'Grapefruit 🍊', length: '28.9 cm', weight: '500 g', baby: 'Lungs prepare for breathing; rapid eye movement (REM).', mom: 'Mild ankle edema in evenings; elevate feet.' },
  24: { fruit: 'Ear of corn 🌽', length: '30 cm', weight: '600 g', baby: 'Auditory responses sharp; baby dances to music.', mom: 'Glucose screening test (GTT) for gestational diabetes.' },
  25: { fruit: 'Acorn squash 🥥', length: '34.6 cm', weight: '660 g', baby: 'Capillaries form blood supply under translucent skin.', mom: 'Hemorrhoid prevention: high fiber and hydration.' },
  26: { fruit: 'Zucchini 🥒', length: '35.6 cm', weight: '760 g', baby: 'Eyes open for the first time and respond to light.', mom: 'Braxton Hicks practice contractions may start.' },
  27: { fruit: 'Cauliflower 🥦', length: '36.6 cm', weight: '875 g', baby: 'Brain waves show sleep cycles; baby hiccups!', mom: 'End of 2nd trimester. Schedule 3rd trimester scans.' },
  28: { fruit: 'Eggplant 🍆', length: '37.6 cm', weight: '1 kg', baby: 'Third trimester begins! Baby blinks eyes regularly.', mom: 'Shortness of breath as uterus presses on diaphragm.' },
  29: { fruit: 'Butternut squash 🥜', length: '38.6 cm', weight: '1.2 kg', baby: 'Muscles and lungs continue rapid maturation.', mom: 'Heartburn relief: eat smaller, frequent meals.' },
  30: { fruit: 'Cabbage 🥬', length: '39.9 cm', weight: '1.3 kg', baby: 'Red blood cells manufactured entirely by bone marrow.', mom: 'Sleep discomfort; sleep on left side with pillows.' },
  31: { fruit: 'Coconut 🥥', length: '41.1 cm', weight: '1.5 kg', baby: 'Baby processes information and tracks rhythmic sounds.', mom: 'Colostrum (first breast milk) may leak slightly.' },
  32: { fruit: 'Jicama 🥔', length: '42.4 cm', weight: '1.7 kg', baby: 'Toenails and fingernails are fully formed.', mom: 'Frequent bathroom visits as baby drops lower.' },
  33: { fruit: 'Pineapple 🍍', length: '43.7 cm', weight: '1.9 kg', baby: 'Bones harden fully (except flexible skull bones).', mom: 'Baby kick counting: aim for 10 kicks in 2 hours.' },
  34: { fruit: 'Cantaloupe 🍈', length: '45 cm', weight: '2.1 kg', baby: 'Central nervous system and immune system mature.', mom: 'Pack hospital bag and review birth preferences.' },
  35: { fruit: 'Honeydew melon 🍈', length: '46.2 cm', weight: '2.4 kg', baby: 'Kidneys fully developed; liver processes waste.', mom: 'Pelvic pressure increases; practice gentle squats.' },
  36: { fruit: 'Papaya 🥭', length: '47.4 cm', weight: '2.6 kg', baby: 'Most babies turn head-down (cephalic presentation).', mom: 'Weekly antenatal clinic appointments begin.' },
  37: { fruit: 'Swiss chard 🌿', length: '48.6 cm', weight: '2.9 kg', baby: 'Early term milestone! Lungs capable of breathing air.', mom: 'Mucus plug may dislodge; look out for contractions.' },
  38: { fruit: 'Winter melon 🍈', length: '49.8 cm', weight: '3.1 kg', baby: 'Baby has a firm grasp; vernix sheds into fluid.', mom: 'Keep emergency hospital contact and 108 ready.' },
  39: { fruit: 'Mini watermelon 🍉', length: '50.7 cm', weight: '3.3 kg', baby: 'Full term! Skin is soft and pink; ready for the world.', mom: 'Watch for waters breaking or regular 5-minute surges.' },
  40: { fruit: 'Watermelon 🍉', length: '51.2 cm', weight: '3.5 kg', baby: 'Happy Due Date! Baby is fully ready to meet you.', mom: 'Trust your body and healthcare team. You got this, Mama!' },
};

export default function MyPregnancyPage() {
  const { user, updateUser } = useAuth();
  const { t } = useLanguage();

  const [dueDate, setDueDate] = useState(() => {
    if (user?.dueDate) return user.dueDate.split('T')[0];
    // Default 16 weeks ahead from now (~24 weeks along)
    const future = new Date(Date.now() + 112 * 24 * 60 * 60 * 1000);
    return future.toISOString().split('T')[0];
  });

  const [selectedWeek, setSelectedWeek] = useState(24);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Personal Notes state
  const [personalNotes, setPersonalNotes] = useState(() => {
    return localStorage.getItem('sakhi_pregnancy_notes') || 'Feeling baby kick frequently in the evening! Doctor recommended continuing iron and calcium supplements. Remember to ask about Tdap booster next week.';
  });
  const [notesSaved, setNotesSaved] = useState(false);

  // Appointment Reminder state
  const [appointment, setAppointment] = useState(() => {
    const saved = localStorage.getItem('sakhi_appointment_reminder');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      doctor: 'Dr. Sunita Rao (Apollo Cradle)',
      date: '2026-12-10',
      time: '10:30',
      purpose: 'Routine 26-week Antenatal Ultrasound & Glucose Test',
    };
  });
  const [appointmentSaved, setAppointmentSaved] = useState(false);

  // Responsive listener
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute stats based on dueDate
  const computeStats = () => {
    const due = new Date(dueDate);
    const now = new Date();
    const conception = new Date(due.getTime() - 280 * 24 * 60 * 60 * 1000);
    const diffDays = Math.ceil((due - now) / (24 * 60 * 60 * 1000));
    const passedWeeks = Math.max(1, Math.min(40, Math.floor((now - conception) / (7 * 24 * 60 * 60 * 1000))));
    const trimester = passedWeeks <= 13 ? '1st Trimester' : passedWeeks <= 27 ? '2nd Trimester' : '3rd Trimester';

    return {
      week: passedWeeks,
      daysRemaining: Math.max(0, diffDays),
      trimester,
      conceptionDate: conception.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
      dueDateFormatted: due.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
  };

  const stats = computeStats();

  useEffect(() => {
    setSelectedWeek(stats.week);
  }, [stats.week]);

  // Handle Due Date Save
  const handleSaveDueDate = async () => {
    try {
      await axios.put('/api/users/profile', { dueDate });
      updateUser({ dueDate, pregnancyWeek: stats.week });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      // Local fallback in demo mode
      updateUser({ dueDate, pregnancyWeek: stats.week });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  // Handle Save Notes
  const handleSaveNotes = () => {
    localStorage.setItem('sakhi_pregnancy_notes', personalNotes);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2500);
  };

  // Handle Save Appointment
  const handleSaveAppointment = (e) => {
    e.preventDefault();
    localStorage.setItem('sakhi_appointment_reminder', JSON.stringify(appointment));
    setAppointmentSaved(true);
    setTimeout(() => setAppointmentSaved(false), 2500);
  };

  const currentFact = WEEKLY_FACTS[selectedWeek] || WEEKLY_FACTS[24];

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#FFF8F0',
      position: 'relative',
    }}>
      {/* Sidebar on desktop */}
      {!isMobile && (
        <div style={{ position: 'sticky', top: 0, height: '100vh', zIndex: 30 }}>
          <UserSidebar />
        </div>
      )}

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        padding: isMobile ? '16px 16px 84px' : '32px 40px 60px',
        overflowY: 'auto',
        maxWidth: '1280px',
        margin: '0 auto',
        width: '100%',
        minWidth: 0,
      }}>
        {/* PAGE HEADER */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F9C7DB, #A84E78)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}>
              <Baby size={20} />
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '1.75rem' : '2.2rem',
              fontWeight: 700,
              color: '#2D1B2E',
              margin: 0,
            }}>
              My Pregnancy Journey 🌸
            </h1>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', color: '#5C4A5C', margin: 0 }}>
            Personalized week-by-week timeline, medical reminders, baby development facts, and government entitlements.
          </p>
        </div>

        {/* TOP DUE DATE SETTER & STATS CARD */}
        <section style={{
          background: 'white',
          borderRadius: '24px',
          padding: isMobile ? '20px' : '28px 32px',
          boxShadow: '0 4px 32px rgba(167, 78, 120, 0.10)',
          border: '1px solid rgba(249, 199, 219, 0.35)',
          marginBottom: '28px',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '24px',
          }}>
            <div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: 0,
              }}>
                Estimated Delivery Date (EDD)
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#5C4A5C', margin: '4px 0 0' }}>
                Conception occurred around {stats.conceptionDate}. Calculated on a 280-day gestational period.
              </p>
            </div>

            {/* Date Input and Save */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="sakhi-input"
                style={{ width: 'auto', padding: '9px 14px', fontSize: '0.9rem' }}
              />
              <button
                onClick={handleSaveDueDate}
                className="btn-primary"
                style={{ padding: '9px 18px', fontSize: '0.85rem' }}
              >
                <Save size={16} />
                <span>Save Date</span>
              </button>
            </div>
          </div>

          {/* Success Banner */}
          {saveSuccess && (
            <div style={{
              background: '#D1FAE5',
              color: '#065F46',
              borderRadius: '12px',
              padding: '10px 16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
            }}>
              <CheckCircle2 size={16} color="#059669" />
              <span>Due date successfully updated! Your timeline has re-synchronized.</span>
            </div>
          )}

          {/* 4 Key Stat Metric Boxes */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: '14px',
          }}>
            <div style={{ background: '#FFF8F0', padding: '16px', borderRadius: '16px', border: '1px solid #FDE8F0' }}>
              <span style={{ fontSize: '0.75rem', color: '#9B8A9B', textTransform: 'uppercase', fontWeight: 600 }}>Current Stage</span>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, color: '#A84E78', marginTop: '2px' }}>
                Week {stats.week}
              </div>
              <span style={{ fontSize: '0.78rem', color: '#5C4A5C' }}>{stats.trimester}</span>
            </div>

            <div style={{ background: '#FDE8F0', padding: '16px', borderRadius: '16px', border: '1px solid #F9C7DB' }}>
              <span style={{ fontSize: '0.75rem', color: '#9B8A9B', textTransform: 'uppercase', fontWeight: 600 }}>Days Remaining</span>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, color: '#A84E78', marginTop: '2px' }}>
                {stats.daysRemaining} Days
              </div>
              <span style={{ fontSize: '0.78rem', color: '#5C4A5C' }}>Until arrival 👶</span>
            </div>

            <div style={{ background: '#FCEFD9', padding: '16px', borderRadius: '16px', border: '1px solid #EBD5BE' }}>
              <span style={{ fontSize: '0.75rem', color: '#9B8A9B', textTransform: 'uppercase', fontWeight: 600 }}>Due Date</span>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 700, color: '#2D1B2E', marginTop: '4px' }}>
                {stats.dueDateFormatted}
              </div>
              <span style={{ fontSize: '0.78rem', color: '#5C4A5C' }}>Mark your calendar</span>
            </div>

            <div style={{ background: '#EBF4EC', padding: '16px', borderRadius: '16px', border: '1px solid #C5E0C6' }}>
              <span style={{ fontSize: '0.75rem', color: '#88A989', textTransform: 'uppercase', fontWeight: 600 }}>Baby Size</span>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', fontWeight: 700, color: '#2D1B2E', marginTop: '4px' }}>
                {currentFact.fruit}
              </div>
              <span style={{ fontSize: '0.78rem', color: '#5C4A5C' }}>{currentFact.length} long</span>
            </div>
          </div>

          {/* 40-Week Progress Bar */}
          <div style={{ marginTop: '26px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#5C4A5C', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600 }}>1st Trimester (1–13)</span>
              <span style={{ fontWeight: 600 }}>2nd Trimester (14–27)</span>
              <span style={{ fontWeight: 600 }}>3rd Trimester (28–40)</span>
            </div>

            <div style={{
              width: '100%',
              height: '14px',
              background: '#F0D8E8',
              borderRadius: '9999px',
              overflow: 'hidden',
              position: 'relative',
            }}>
              <div style={{
                width: `${Math.min(100, (stats.week / 40) * 100)}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #F9C7DB 0%, #C77BA7 50%, #A84E78 100%)',
                borderRadius: '9999px',
                transition: 'width 0.8s ease',
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#9B8A9B', marginTop: '6px' }}>
              <span>W1: Conception</span>
              <span>W13: T1 Ends</span>
              <span>W20: Anomaly Scan</span>
              <span>W27: T2 Ends</span>
              <span>W40: Full Term</span>
            </div>
          </div>
        </section>

        {/* TRIMESTER MILESTONE TIMELINE (3 Milestones) */}
        <section style={{ marginBottom: '28px' }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#2D1B2E',
            marginBottom: '16px',
          }}>
            Trimester Milestones Timeline
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '18px',
          }}>
            {/* Milestone 1 */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '22px',
              boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
              border: stats.week <= 13 ? '2px solid #A84E78' : '1px solid rgba(249, 199, 219, 0.3)',
              position: 'relative',
            }}>
              {stats.week <= 13 && (
                <span style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '16px',
                  background: '#A84E78',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '9999px',
                }}>
                  Current Stage
                </span>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ background: '#FDE8F0', color: '#A84E78', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                  WEEKS 1–13
                </span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#2D1B2E', margin: '0 0 8px' }}>
                1st Trimester: Foundation
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#5C4A5C', lineHeight: 1.5, margin: '0 0 12px' }}>
                Organogenesis begins. Heart starts beating by week 5. Limbs, brain, and neural tube develop.
              </p>
              <div style={{ borderTop: '1px solid #FDE8F0', paddingTop: '10px', fontSize: '0.8rem', color: '#2D1B2E' }}>
                <strong>Key Checklist:</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: '#5C4A5C' }}>
                  <li>Folic acid 400 mcg daily</li>
                  <li>First dating ultrasound (W8–12)</li>
                  <li>Blood type & Hemoglobin check</li>
                </ul>
              </div>
            </div>

            {/* Milestone 2 */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '22px',
              boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
              border: stats.week >= 14 && stats.week <= 27 ? '2px solid #A84E78' : '1px solid rgba(249, 199, 219, 0.3)',
              position: 'relative',
            }}>
              {stats.week >= 14 && stats.week <= 27 && (
                <span style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '16px',
                  background: '#A84E78',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '9999px',
                }}>
                  Current Stage
                </span>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ background: '#FCEFD9', color: '#D97706', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                  WEEKS 14–27
                </span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#2D1B2E', margin: '0 0 8px' }}>
                2nd Trimester: Growth & Quickening
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#5C4A5C', lineHeight: 1.5, margin: '0 0 12px' }}>
                Baby can hear sounds and kicks become palpable! Rapid skeletal growth and vocal cord formation.
              </p>
              <div style={{ borderTop: '1px solid #FDE8F0', paddingTop: '10px', fontSize: '0.8rem', color: '#2D1B2E' }}>
                <strong>Key Checklist:</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: '#5C4A5C' }}>
                  <li>TIFFA / Anomaly scan (W18–20)</li>
                  <li>Gestational diabetes test (GTT)</li>
                  <li>Iron + Calcium supplement continuation</li>
                </ul>
              </div>
            </div>

            {/* Milestone 3 */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '22px',
              boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
              border: stats.week >= 28 ? '2px solid #A84E78' : '1px solid rgba(249, 199, 219, 0.3)',
              position: 'relative',
            }}>
              {stats.week >= 28 && (
                <span style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '16px',
                  background: '#A84E78',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '9999px',
                }}>
                  Current Stage
                </span>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ background: '#EBF4EC', color: '#059669', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                  WEEKS 28–40
                </span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#2D1B2E', margin: '0 0 8px' }}>
                3rd Trimester: Maturation & Birth
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#5C4A5C', lineHeight: 1.5, margin: '0 0 12px' }}>
                Lungs mature, eyes open, fat reserves build. Baby turns head-down in preparation for labor.
              </p>
              <div style={{ borderTop: '1px solid #FDE8F0', paddingTop: '10px', fontSize: '0.8rem', color: '#2D1B2E' }}>
                <strong>Key Checklist:</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: '#5C4A5C' }}>
                  <li>Weekly kick counts (&gt;10 in 2 hrs)</li>
                  <li>Hospital bag & transport (108 / 102)</li>
                  <li>Tdap booster and regular BP checkups</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* WEEKLY MILESTONE EXPLORER (WEEKS 1-40) */}
        <section style={{
          background: 'white',
          borderRadius: '24px',
          padding: isMobile ? '20px' : '28px 32px',
          boxShadow: '0 4px 32px rgba(167, 78, 120, 0.10)',
          border: '1px solid rgba(249, 199, 219, 0.35)',
          marginBottom: '28px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
            <div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: 0,
              }}>
                Week-by-Week Baby Development Explorer
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#5C4A5C', margin: '4px 0 0' }}>
                Browse baby's size comparison and anatomical milestones for every week of pregnancy.
              </p>
            </div>

            {/* Quick week jump buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => setSelectedWeek((w) => Math.max(1, w - 1))}
                disabled={selectedWeek <= 1}
                style={{
                  background: '#FFF8F0',
                  border: '1px solid #F0D8E8',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  cursor: selectedWeek <= 1 ? 'not-allowed' : 'pointer',
                  color: '#5C4A5C',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <span style={{ fontWeight: 700, color: '#A84E78', fontSize: '0.95rem' }}>
                Week {selectedWeek} of 40
              </span>
              <button
                onClick={() => setSelectedWeek((w) => Math.min(40, w + 1))}
                disabled={selectedWeek >= 40}
                style={{
                  background: '#FFF8F0',
                  border: '1px solid #F0D8E8',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  cursor: selectedWeek >= 40 ? 'not-allowed' : 'pointer',
                  color: '#5C4A5C',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Week Selector Slider */}
          <div style={{ marginBottom: '24px' }}>
            <input
              type="range"
              min="1"
              max="40"
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: '#A84E78',
                cursor: 'pointer',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#9B8A9B' }}>
              <span>W1</span>
              <span>W10</span>
              <span>W20 (Halfway)</span>
              <span>W30</span>
              <span>W40 (Full Term)</span>
            </div>
          </div>

          {/* Active Week Fact Card */}
          <div style={{
            background: 'linear-gradient(135deg, #FFF8F0 0%, #FDE8F0 100%)',
            borderRadius: '20px',
            padding: '24px',
            border: '1.5px solid #F9C7DB',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '220px 1fr',
            gap: '24px',
            alignItems: 'center',
          }}>
            {/* Left: Fruit Size Icon & Dimensions */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 4px 16px rgba(167,78,120,0.08)',
              border: '1px solid #FDE8F0',
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '8px' }}>
                {currentFact.fruit.split(' ')[1] || '👶'}
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#2D1B2E', marginBottom: '4px' }}>
                {currentFact.fruit}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#A84E78', fontWeight: 600 }}>
                Length: {currentFact.length}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#9B8A9B' }}>
                Weight: {currentFact.weight}
              </div>
            </div>

            {/* Right: Development & Mom changes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '14px 16px',
                border: '1px solid #F0D8E8',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A84E78', fontWeight: 700, fontSize: '0.85rem', marginBottom: '4px' }}>
                  <Sparkles size={16} /> Baby Development:
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#5C4A5C', lineHeight: 1.5 }}>
                  {currentFact.baby}
                </p>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '14px 16px',
                border: '1px solid #F0D8E8',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#88A989', fontWeight: 700, fontSize: '0.85rem', marginBottom: '4px' }}>
                  <Heart size={16} /> Mama’s Body & Sensations:
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#5C4A5C', lineHeight: 1.5 }}>
                  {currentFact.mom}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2 COLUMNS: PERSONAL NOTES & APPOINTMENT REMINDER */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: '24px',
          marginBottom: '28px',
        }}>
          {/* PERSONAL PREGNANCY NOTES */}
          <section style={{
            background: 'white',
            borderRadius: '24px',
            padding: '24px',
            boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
            border: '1px solid rgba(249, 199, 219, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <FileText size={20} color="#A84E78" />
                <h3 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#2D1B2E' }}>
                  Personal Pregnancy Journal & Notes
                </h3>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#5C4A5C', margin: '0 0 14px' }}>
                Jot down questions for your OB-GYN, kick patterns, food reactions, or cherished moments. Saved securely on your device.
              </p>

              <textarea
                value={personalNotes}
                onChange={(e) => setPersonalNotes(e.target.value)}
                rows={5}
                className="sakhi-input"
                placeholder="Write your notes or doctor questions here..."
                style={{ resize: 'vertical', width: '100%', marginBottom: '12px' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#9B8A9B' }}>
                {notesSaved ? '✓ Saved to your notes!' : 'Auto-backed up locally'}
              </span>
              <button
                type="button"
                onClick={handleSaveNotes}
                className="btn-primary"
                style={{ padding: '8px 18px', fontSize: '0.85rem' }}
              >
                <Save size={16} />
                <span>Save Notes</span>
              </button>
            </div>
          </section>

          {/* NEXT APPOINTMENT REMINDER */}
          <section style={{
            background: 'white',
            borderRadius: '24px',
            padding: '24px',
            boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
            border: '1px solid rgba(249, 199, 219, 0.3)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Clock size={20} color="#88A989" />
              <h3 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#2D1B2E' }}>
                Next Clinical Appointment Reminder
              </h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#5C4A5C', margin: '0 0 14px' }}>
              Keep your upcoming antenatal checkup, ultrasound, or blood tests organized.
            </p>

            <form onSubmit={handleSaveAppointment}>
              <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#2D1B2E', marginBottom: '4px' }}>
                  Doctor / Hospital Name
                </label>
                <input
                  type="text"
                  value={appointment.doctor}
                  onChange={(e) => setAppointment({ ...appointment, doctor: e.target.value })}
                  className="sakhi-input"
                  placeholder="e.g. Dr. Lakshmi, District Hospital"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#2D1B2E', marginBottom: '4px' }}>
                    Date
                  </label>
                  <input
                    type="date"
                    value={appointment.date}
                    onChange={(e) => setAppointment({ ...appointment, date: e.target.value })}
                    className="sakhi-input"
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#2D1B2E', marginBottom: '4px' }}>
                    Time
                  </label>
                  <input
                    type="time"
                    value={appointment.time}
                    onChange={(e) => setAppointment({ ...appointment, time: e.target.value })}
                    className="sakhi-input"
                    required
                  />
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#2D1B2E', marginBottom: '4px' }}>
                  Purpose of Visit
                </label>
                <input
                  type="text"
                  value={appointment.purpose}
                  onChange={(e) => setAppointment({ ...appointment, purpose: e.target.value })}
                  className="sakhi-input"
                  placeholder="e.g. 24-week ultrasound, BP check"
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: 500 }}>
                  {appointmentSaved ? '✓ Reminder updated!' : ''}
                </span>
                <button
                  type="submit"
                  className="btn-secondary"
                  style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                >
                  <Save size={16} />
                  <span>Update Reminder</span>
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* GOVERNMENT HEALTH SCHEMES INFO BOX */}
        <section style={{
          background: 'linear-gradient(135deg, #FFF8F0 0%, #FCEFD9 100%)',
          borderRadius: '24px',
          padding: isMobile ? '20px' : '28px 32px',
          border: '1.5px solid #EBD5BE',
          boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
          marginBottom: '28px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              background: '#88A989',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}>
              <Award size={24} />
            </div>
            <div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: 0,
              }}>
                Government Maternal Health Schemes & Entitlements
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#5C4A5C', margin: '2px 0 0' }}>
                Financial assistance and free medical care under Ministry of Women & Child Development (MoWCD) and MoHFW.
              </p>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '16px',
            marginTop: '20px',
          }}>
            {/* Scheme 1: PMMVY */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '18px',
              border: '1px solid #F0D8E8',
            }}>
              <div style={{
                display: 'inline-block',
                background: '#FDE8F0',
                color: '#A84E78',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '6px',
                marginBottom: '8px',
              }}>
                ₹5,000 Direct Benefit Transfer
              </div>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', margin: '0 0 6px', color: '#2D1B2E' }}>
                Pradhan Mantri Matru Vandana Yojana (PMMVY)
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#5C4A5C', lineHeight: 1.5, margin: '0 0 10px' }}>
                Cash incentive for pregnant women and lactating mothers for first living child to compensate for wage loss and promote adequate nutrition.
              </p>
              <div style={{ fontSize: '0.75rem', color: '#9B8A9B' }}>
                <strong>Eligibility:</strong> Pregnant women (19+ yrs) registered at Anganwadi / ASHA.
              </div>
            </div>

            {/* Scheme 2: JSY */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '18px',
              border: '1px solid #F0D8E8',
            }}>
              <div style={{
                display: 'inline-block',
                background: '#EBF4EC',
                color: '#059669',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '6px',
                marginBottom: '8px',
              }}>
                Institutional Delivery Support
              </div>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', margin: '0 0 6px', color: '#2D1B2E' }}>
                Janani Suraksha Yojana (JSY)
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#5C4A5C', lineHeight: 1.5, margin: '0 0 10px' }}>
                Cash assistance of ₹1,400 (Rural) or ₹1,000 (Urban) for institutional delivery in government or accredited private hospitals to reduce maternal mortality.
              </p>
              <div style={{ fontSize: '0.75rem', color: '#9B8A9B' }}>
                <strong>Free Transport:</strong> Dial 102 / 108 for free hospital transport.
              </div>
            </div>

            {/* Scheme 3: PMSMA */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '18px',
              border: '1px solid #F0D8E8',
            }}>
              <div style={{
                display: 'inline-block',
                background: '#FCEFD9',
                color: '#D97706',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '6px',
                marginBottom: '8px',
              }}>
                9th of Every Month
              </div>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', margin: '0 0 6px', color: '#2D1B2E' }}>
                Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA)
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#5C4A5C', lineHeight: 1.5, margin: '0 0 10px' }}>
                Guaranteed, free, comprehensive antenatal care checkup, hemoglobin, urine tests, and ultrasounds conducted by specialist gynecologists on the 9th.
              </p>
              <div style={{ fontSize: '0.75rem', color: '#9B8A9B' }}>
                <strong>Helpline:</strong> Call 104 (Health Information) or 1075.
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav on mobile */}
      <UserBottomNav />
    </div>
  );
}
