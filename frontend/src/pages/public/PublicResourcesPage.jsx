import { useState, useEffect } from 'react';
import { Search, BookOpen, ChevronRight, Filter } from 'lucide-react';
import axios from 'axios';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const DEMO_RESOURCES = [
  { _id: 'r1', title: 'Nutrition in Pregnancy', summary: 'Complete guide to eating well during all trimesters — iron, folic acid, calcium and more.', category: 'Nutrition', language: 'en', trimester: 'All', tags: ['diet', 'vitamins'] },
  { _id: 'r2', title: 'Antenatal Care & Checkups', summary: 'Your full schedule of prenatal visits, blood tests, ultrasounds and what to expect at each stage.', category: 'Checkups', language: 'en', trimester: 'All', tags: ['checkup', 'ultrasound'] },
  { _id: 'r3', title: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು', summary: 'ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಬೇಕಾದ ಸಂದರ್ಭಗಳು ಮತ್ತು ತುರ್ತು ನಿರ್ದೇಶನಗಳು.', category: 'Safety', language: 'kn', trimester: 'All', tags: ['emergency', 'warning'] },
  { _id: 'r4', title: 'Safe Exercise & Prenatal Yoga', summary: 'Evidence-based safe exercise routines and yoga poses for each trimester of pregnancy.', category: 'Wellness', language: 'en', trimester: 'All', tags: ['yoga', 'exercise'] },
  { _id: 'r5', title: 'सरकारी स्वास्थ्य योजनाएं', summary: 'जननी सुरक्षा योजना और प्रधानमंत्री मातृ वंदना योजना के बारे में पूरी जानकारी।', category: 'Safety', language: 'hi', trimester: 'All', tags: ['government', 'schemes'] },
  { _id: 'r6', title: 'Mental Health During Pregnancy', summary: 'Managing anxiety, depression and emotional wellbeing during pregnancy — you are not alone.', category: 'Mental Health', language: 'en', trimester: 'All', tags: ['mental health', 'anxiety'] },
  { _id: 'r7', title: 'Signs of Labour', summary: 'Know the signs of real labour vs Braxton Hicks, and when to go to the hospital.', category: 'Labor & Delivery', language: 'en', trimester: 'Third', tags: ['labor', 'delivery'] },
  { _id: 'r8', title: 'Common Pregnancy Discomforts', summary: 'Managing nausea, heartburn, back pain, swelling and other common pregnancy symptoms safely.', category: 'Wellness', language: 'en', trimester: 'All', tags: ['symptoms', 'comfort'] },
];

const CATEGORY_COLORS = {
  Nutrition: '#059669', Checkups: '#2563EB', Safety: '#DC2626',
  Wellness: '#7C3AED', Emergency: '#EA580C', 'Mental Health': '#0891B2',
  'Labor & Delivery': '#C77BA7',
};
const LANG_LABELS = { en: 'English', kn: 'ಕನ್ನಡ', hi: 'हिन्दी', ta: 'தமிழ்', te: 'తెలుగు' };

export default function PublicResourcesPage() {
  const [resources, setResources] = useState(DEMO_RESOURCES);
  const [category, setCategory] = useState('All');
  const [language, setLanguage] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const params = {};
        if (category !== 'All') params.category = category;
        if (language !== 'All') params.language = language;
        const { data } = await axios.get('/api/resources', { params });
        if (data.success && data.resources.length) setResources(data.resources);
      } catch { /* use demo data */ }
      setLoading(false);
    };
    fetchResources();
  }, [category, language]);

  const filtered = resources.filter(r => {
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.summary?.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || r.category === category;
    const matchLang = language === 'All' || r.language === language;
    return matchSearch && matchCat && matchLang;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <PublicNavbar />

      {/* Hero */}
      <section style={{ padding: '72px 24px 48px', textAlign: 'center', background: 'linear-gradient(135deg, #FFF8F0, #FDE8F0)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', borderRadius: 20, padding: '6px 16px', marginBottom: 16, border: '1px solid #F9C7DB' }}>
          <BookOpen size={16} style={{ color: '#A84E78' }} />
          <span style={{ fontSize: '0.8rem', color: '#A84E78', fontWeight: 600 }}>Maternal Health Library</span>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#2D1B2E', marginBottom: 16 }}>
          Health Resources for <span style={{ color: '#A84E78' }}>Every Mother</span>
        </h1>
        <p style={{ color: '#5C4A5C', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
          Evidence-based, medically reviewed articles in 5 languages — covering nutrition, checkups, safety, and wellbeing.
        </p>
      </section>

      {/* Filters */}
      <section style={{ padding: '32px 24px 0', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(167,78,120,0.08)' }}>
          <Filter size={18} style={{ color: '#C77BA7' }} />
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9B8A9B' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search resources..."
              style={{ width: '100%', paddingLeft: 36, paddingRight: 12, paddingTop: 10, paddingBottom: 10, border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', outline: 'none', color: '#2D1B2E' }} />
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)}
            style={{ padding: '10px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#5C4A5C', background: 'white', cursor: 'pointer', outline: 'none' }}>
            {['All', 'Nutrition', 'Checkups', 'Safety', 'Wellness', 'Mental Health', 'Labor & Delivery'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={language} onChange={e => setLanguage(e.target.value)}
            style={{ padding: '10px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#5C4A5C', background: 'white', cursor: 'pointer', outline: 'none' }}>
            <option value="All">All Languages</option>
            {Object.entries(LANG_LABELS).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
          </select>
        </div>
      </section>

      {/* Resources Grid */}
      <section style={{ padding: '32px 24px 64px', maxWidth: 1100, margin: '0 auto' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#9B8A9B' }}>Loading resources...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <BookOpen size={48} style={{ color: '#F9C7DB', marginBottom: 16 }} />
            <p style={{ color: '#9B8A9B' }}>No resources match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {filtered.map(resource => (
              <div key={resource._id} className="sakhi-card" style={{ padding: 24, background: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, gap: 8 }}>
                  <span style={{ background: (CATEGORY_COLORS[resource.category] || '#9B8A9B') + '20', color: CATEGORY_COLORS[resource.category] || '#9B8A9B', borderRadius: 999, padding: '4px 12px', fontSize: '0.75rem', fontWeight: 600 }}>
                    {resource.category}
                  </span>
                  <span style={{ background: '#FDE8F0', color: '#C77BA7', borderRadius: 999, padding: '4px 10px', fontSize: '0.72rem', fontWeight: 600 }}>
                    {LANG_LABELS[resource.language] || resource.language}
                  </span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#2D1B2E', marginBottom: 10, lineHeight: 1.4 }}>{resource.title}</h3>
                <p style={{ color: '#5C4A5C', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{resource.summary}</p>
                <button style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#A84E78', fontWeight: 600, fontSize: '0.85rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: "'Inter', sans-serif" }}>
                  Read More <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <PublicFooter />
    </div>
  );
}
