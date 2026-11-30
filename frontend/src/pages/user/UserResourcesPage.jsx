import { useState, useEffect } from 'react';
import { Search, BookOpen, X, ExternalLink, Filter } from 'lucide-react';
import axios from 'axios';
import UserSidebar from '../../components/layout/UserSidebar';
import UserBottomNav from '../../components/layout/UserBottomNav';

const DEMO_RESOURCES = [
  { _id: 'r1', title: 'Nutrition in Pregnancy', summary: 'Complete guide to eating well during all trimesters — iron, folic acid, calcium and more.', category: 'Nutrition', language: 'en', trimester: 'All', body: 'During pregnancy your nutritional needs change significantly. Focus on folate-rich leafy greens, lean proteins, dairy or calcium-fortified alternatives, and whole grains. Iron intake is especially important — many Indian women are deficient. Pair iron-rich foods with vitamin C to enhance absorption. Stay hydrated with 8-10 glasses of water daily. Avoid raw or undercooked foods, unpasteurised dairy, and high-mercury fish.\n\nKey nutrients:\n• Folic Acid: 400-800mcg daily (prevents neural tube defects)\n• Iron: 27mg/day (prevents anaemia)\n• Calcium: 1000mg/day (supports bone development)\n• DHA/Omega-3: Supports brain development\n• Vitamin D: Essential for calcium absorption\n\nFoods to include: dal, rajma, drumstick leaves, sesame seeds, jaggery, oranges, curd, paneer, eggs, fish.' },
  { _id: 'r2', title: 'Antenatal Care Schedule', summary: 'Your complete schedule of prenatal visits, blood tests, ultrasounds and what to expect.', category: 'Checkups', language: 'en', trimester: 'All', body: 'Regular antenatal checkups are essential for a healthy pregnancy. Attend all scheduled visits even if you feel well.\n\nRecommended schedule:\n• 8-10 weeks: First visit — confirm pregnancy, blood tests, BP\n• 11-13 weeks: Nuchal translucency ultrasound\n• 16-18 weeks: Quad screen blood test\n• 18-22 weeks: Anomaly scan (detailed ultrasound)\n• 24-28 weeks: Glucose tolerance test (gestational diabetes screen)\n• 28-32 weeks: Growth scan\n• 36+ weeks: GBS swab, birth planning discussion\n• 38-40 weeks: Weekly checks\n\nBring to every visit: your maternity notes, a list of questions, your partner or support person if possible.' },
  { _id: 'r3', title: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (Warning Signs)', summary: 'ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಬೇಕಾದ ಸಂದರ್ಭಗಳು.', category: 'Safety', language: 'kn', trimester: 'All', body: 'ತಕ್ಷಣ 108 ಕರೆ ಮಾಡಿ ಅಥವಾ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ ಈ ಚಿಹ್ನೆಗಳು ಕಂಡರೆ:\n\n🚨 ತೀವ್ರ ರಕ್ತಸ್ರಾವ\n🚨 ತೀವ್ರ ಹೊಟ್ಟೆ ನೋವು\n🚨 ಮಗುವಿನ ಚಲನೆ ಕಡಿಮೆ ಅಥವಾ ಇಲ್ಲ\n🚨 ತೀವ್ರ ತಲೆನೋವು ಮತ್ತು ದೃಷ್ಟಿ ಬದಲಾವಣೆ\n🚨 ಮುಖ/ಕೈ/ಕಾಲು ಊತ\n🚨 ಉಸಿರಾಟ ಕಷ್ಟ\n🚨 ಜ್ವರ 38°C ಮೇಲೆ' },
  { _id: 'r4', title: 'Safe Exercise & Prenatal Yoga', summary: 'Evidence-based safe exercise routines and yoga poses for each trimester.', category: 'Wellness', language: 'en', trimester: 'All', body: 'Exercise during pregnancy has proven benefits including reduced back pain, better mood, improved sleep, and easier labour. Aim for 150 minutes of moderate exercise per week.\n\nSafe activities:\n• Walking (excellent throughout pregnancy)\n• Swimming (gentle on joints)\n• Prenatal yoga (improves flexibility, reduces stress)\n• Low-impact aerobics\n• Pelvic floor exercises (Kegels — vital!)\n\nAvoid after first trimester: Exercises lying flat on your back, high-impact activities, contact sports, activities with fall risk.\n\nStop immediately and call your doctor if you experience: vaginal bleeding, dizziness, chest pain, or reduced fetal movement during/after exercise.' },
  { _id: 'r5', title: 'Mental Health During Pregnancy', summary: 'Managing anxiety, depression and emotional wellbeing — you are not alone.', category: 'Mental Health', language: 'en', trimester: 'All', body: 'Pregnancy can bring joy but also anxiety, mood changes, and emotional challenges. This is completely normal. Up to 20% of pregnant women experience depression or anxiety.\n\nSigns you may need support:\n• Persistent sadness or emptiness lasting more than 2 weeks\n• Excessive worry or panic attacks\n• Difficulty sleeping (beyond normal pregnancy discomfort)\n• Loss of interest in things you used to enjoy\n• Thoughts of harming yourself\n\nWhat helps:\n• Talk to your doctor or midwife — they can help\n• Connect with other pregnant women\n• Gentle exercise and outdoor time\n• Mindfulness and breathing exercises\n• Adequate rest\n\nRemember: Seeking help is a sign of strength, not weakness. Your mental health is as important as your physical health.' },
  { _id: 'r6', title: 'सरकारी स्वास्थ्य योजनाएं', summary: 'जननी सुरक्षा योजना और प्रधानमंत्री मातृ वंदना योजना की पूरी जानकारी।', category: 'Safety', language: 'hi', trimester: 'All', body: 'भारत सरकार की मातृत्व सहायता योजनाएं:\n\n🏛️ जननी सुरक्षा योजना (JSY)\n• संस्थागत प्रसव के लिए नकद सहायता\n• ग्रामीण: ₹1,400, शहरी: ₹1,000\n• BPL परिवारों के लिए पात्र\n\n🏛️ प्रधानमंत्री मातृ वंदना योजना (PMMVY)\n• पहले जीवित बच्चे के लिए ₹5,000\n• तीन किश्तों में\n• आंगनवाड़ी में पंजीकरण जरूरी\n\n🏥 Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA)\n• हर महीने की 9 तारीख को मुफ्त जांच\n• अल्ट्रासाउंड और रक्त परीक्षण शामिल' },
];

const CATEGORY_COLORS = { Nutrition: '#059669', Checkups: '#2563EB', Safety: '#DC2626', Wellness: '#7C3AED', Emergency: '#EA580C', 'Mental Health': '#0891B2' };
const CATEGORY_BG = { Nutrition: '#D1FAE5', Checkups: '#DBEAFE', Safety: '#FEE2E2', Wellness: '#EDE9FE', Emergency: '#FFEDD5', 'Mental Health': '#CFFAFE' };
const LANG_LABELS = { en: '🇬🇧 English', kn: '🇮🇳 ಕನ್ನಡ', hi: '🇮🇳 हिन्दी', ta: '🇮🇳 தமிழ்', te: '🇮🇳 తెలుగు' };

export default function UserResourcesPage() {
  const [resources, setResources] = useState(DEMO_RESOURCES);
  const [category, setCategory] = useState('All');
  const [language, setLanguage] = useState('All');
  const [trimester, setTrimester] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const params = {};
        if (category !== 'All') params.category = category;
        if (language !== 'All') params.language = language;
        if (trimester !== 'All') params.trimester = trimester;
        const { data } = await axios.get('/api/resources', { params });
        if (data.success && data.resources?.length) setResources(data.resources);
      } catch { /* use demo */ }
      setLoading(false);
    };
    fetchResources();
  }, [category, language, trimester]);

  const filtered = resources.filter(r => {
    if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.summary?.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== 'All' && r.category !== category) return false;
    if (language !== 'All' && r.language !== language) return false;
    if (trimester !== 'All' && r.trimester !== 'All' && r.trimester !== trimester) return false;
    return true;
  });

  const selectStyle = { padding: '9px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', color: '#5C4A5C', background: 'white', cursor: 'pointer', outline: 'none' };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <UserSidebar />

      {/* Resource Modal */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(45,27,46,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
          onClick={() => setModal(null)}>
          <div style={{ background: 'white', borderRadius: 20, padding: 32, maxWidth: 640, width: '100%', maxHeight: '80vh', overflowY: 'auto', position: 'relative' }}
            onClick={e => e.stopPropagation()}>
            <button onClick={() => setModal(null)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: '#9B8A9B' }}><X size={22} /></button>
            <span style={{ background: CATEGORY_BG[modal.category] || '#F0D8E8', color: CATEGORY_COLORS[modal.category] || '#A84E78', borderRadius: 999, padding: '4px 12px', fontSize: '0.75rem', fontWeight: 600 }}>{modal.category}</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#2D1B2E', margin: '12px 0' }}>{modal.title}</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <span style={{ background: '#FDE8F0', color: '#C77BA7', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 600 }}>{LANG_LABELS[modal.language]}</span>
              <span style={{ background: '#FCEFD9', color: '#D97706', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 600 }}>{modal.trimester} Trimester</span>
            </div>
            <div style={{ color: '#5C4A5C', fontSize: '0.9rem', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{modal.body}</div>
            <div style={{ marginTop: 20, padding: 14, background: '#FFF8F0', borderRadius: 12, border: '1px solid #F9C7DB' }}>
              <p style={{ fontSize: '0.78rem', color: '#9B8A9B', margin: 0 }}>⚕️ This information is for educational purposes only. Always consult your healthcare provider for personalised medical advice.</p>
            </div>
          </div>
        </div>
      )}

      <main style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0', position: 'sticky', top: 0, zIndex: 10 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Health Resources 📚</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Reliable, easy-to-understand information for every stage of pregnancy.</p>
        </div>

        <div style={{ padding: '24px 32px', maxWidth: 1100, margin: '0 auto' }}>
          {/* Filters */}
          <div style={{ background: 'white', borderRadius: 14, padding: '16px 20px', boxShadow: '0 4px 16px rgba(167,78,120,0.07)', marginBottom: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Filter size={16} style={{ color: '#C77BA7' }} />
            <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
              <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9B8A9B' }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search resources..." style={{ width: '100%', paddingLeft: 32, paddingRight: 12, paddingTop: 9, paddingBottom: 9, border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', outline: 'none', color: '#2D1B2E' }} />
            </div>
            <select value={category} onChange={e => setCategory(e.target.value)} style={selectStyle}>
              {['All', 'Nutrition', 'Checkups', 'Safety', 'Wellness', 'Mental Health', 'Labor & Delivery'].map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={trimester} onChange={e => setTrimester(e.target.value)} style={selectStyle}>
              {['All', 'First', 'Second', 'Third'].map(t => <option key={t}>{t}</option>)}
            </select>
            <select value={language} onChange={e => setLanguage(e.target.value)} style={selectStyle}>
              <option value="All">All Languages</option>
              {Object.entries(LANG_LABELS).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
            </select>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 60, color: '#9B8A9B' }}>Loading resources...</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 80 }}>
              <BookOpen size={52} style={{ color: '#F9C7DB', marginBottom: 16 }} />
              <p style={{ color: '#9B8A9B' }}>No resources match your filters.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {filtered.map(r => (
                <div key={r._id} style={{ background: 'white', borderRadius: 18, padding: 22, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', border: '1px solid rgba(249,199,219,0.2)', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, gap: 8 }}>
                    <span style={{ background: CATEGORY_BG[r.category] || '#FDE8F0', color: CATEGORY_COLORS[r.category] || '#A84E78', borderRadius: 999, padding: '4px 11px', fontSize: '0.72rem', fontWeight: 700 }}>{r.category}</span>
                    <span style={{ background: '#FDE8F0', color: '#C77BA7', borderRadius: 999, padding: '4px 10px', fontSize: '0.68rem', fontWeight: 600 }}>{LANG_LABELS[r.language]?.split(' ')[1] || r.language}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', color: '#2D1B2E', marginBottom: 10, lineHeight: 1.4 }}>{r.title}</h3>
                  <p style={{ color: '#5C4A5C', fontSize: '0.84rem', lineHeight: 1.6, marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.summary}</p>
                  <button onClick={() => setModal(r)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#A84E78', fontWeight: 700, fontSize: '0.82rem', background: '#FDE8F0', border: 'none', borderRadius: 999, padding: '7px 16px', cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#F9C7DB'}
                    onMouseLeave={e => e.currentTarget.style.background = '#FDE8F0'}>
                    <BookOpen size={14} /> Read More
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <UserBottomNav />
    </div>
  );
}
