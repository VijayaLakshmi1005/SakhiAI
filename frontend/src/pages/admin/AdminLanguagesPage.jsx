import { useState } from 'react';
import { Globe } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar';

const LANGUAGES_DATA = [
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', users: 412, coverage: 92, enabled: true, regions: ['Karnataka'] },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', users: 356, coverage: 95, enabled: true, regions: ['Uttar Pradesh', 'Bihar', 'Rajasthan', 'MP', 'Delhi'] },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', users: 228, coverage: 88, enabled: true, regions: ['Tamil Nadu', 'Puducherry'] },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', users: 174, coverage: 85, enabled: true, regions: ['Andhra Pradesh', 'Telangana'] },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', users: 78, coverage: 99, enabled: true, regions: ['All India', 'Urban'] },
];

const LANG_COLORS = { kn: '#A84E78', hi: '#C77BA7', ta: '#88A989', te: '#D97706', en: '#2563EB' };

export default function AdminLanguagesPage() {
  const [langs, setLangs] = useState(LANGUAGES_DATA);

  const toggleLang = (code) => {
    setLangs(p => p.map(l => l.code === code ? { ...l, enabled: !l.enabled } : l));
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Language Management</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Manage supported languages and AI coverage across the platform.</p>
        </div>

        <div style={{ padding: '24px 32px' }}>
          {/* Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 32 }}>
            {[
              { label: 'Total Languages', value: langs.length, color: '#A84E78', bg: '#FDE8F0' },
              { label: 'Active Languages', value: langs.filter(l => l.enabled).length, color: '#059669', bg: '#D1FAE5' },
              { label: 'Total Language Users', value: langs.reduce((s, l) => s + l.users, 0).toLocaleString(), color: '#2563EB', bg: '#DBEAFE' },
              { label: 'Avg AI Coverage', value: `${Math.round(langs.reduce((s, l) => s + l.coverage, 0) / langs.length)}%`, color: '#7C3AED', bg: '#EDE9FE' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} style={{ background: bg, borderRadius: 14, padding: '18px 20px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color, fontWeight: 700 }}>{value}</div>
                <div style={{ fontSize: '0.75rem', color, fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Language Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {langs.map(lang => {
              const color = LANG_COLORS[lang.code] || '#5C4A5C';
              return (
                <div key={lang.code} style={{ background: 'white', borderRadius: 20, padding: 24, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', border: `2px solid ${lang.enabled ? color + '33' : '#E5E7EB'}`, opacity: lang.enabled ? 1 : 0.65, transition: 'all 0.3s' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: '2.5rem' }}>{lang.flag}</span>
                      <div>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#2D1B2E', fontWeight: 700 }}>{lang.nativeName}</div>
                        <div style={{ color: '#9B8A9B', fontSize: '0.8rem' }}>{lang.name}</div>
                      </div>
                    </div>
                    {/* Toggle */}
                    <button onClick={() => toggleLang(lang.code)}
                      style={{ width: 52, height: 28, borderRadius: 999, background: lang.enabled ? color : '#E5E7EB', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
                      <div style={{ width: 22, height: 22, background: 'white', borderRadius: '50%', position: 'absolute', top: 3, left: lang.enabled ? 27 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.25)' }} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                    <div style={{ background: '#FFF8F0', borderRadius: 10, padding: '10px 14px', flex: 1, textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, color, fontSize: '1.3rem' }}>{lang.users}</div>
                      <div style={{ color: '#9B8A9B', fontSize: '0.72rem' }}>Active Users</div>
                    </div>
                    <div style={{ background: '#FFF8F0', borderRadius: 10, padding: '10px 14px', flex: 1, textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, color, fontSize: '1.3rem' }}>{lang.coverage}%</div>
                      <div style={{ color: '#9B8A9B', fontSize: '0.72rem' }}>AI Coverage</div>
                    </div>
                  </div>

                  {/* Coverage Bar */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#9B8A9B', marginBottom: 4 }}>
                      <span>AI Coverage</span><span>{lang.coverage}%</span>
                    </div>
                    <div style={{ background: '#F0D8E8', borderRadius: 999, height: 6 }}>
                      <div style={{ width: `${lang.coverage}%`, background: `linear-gradient(90deg, ${color}, #F9C7DB)`, height: '100%', borderRadius: 999, transition: 'width 0.5s' }} />
                    </div>
                  </div>

                  <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {lang.regions.slice(0, 3).map(r => (
                      <span key={r} style={{ background: '#FFF8F0', border: '1px solid #F0D8E8', borderRadius: 999, padding: '2px 10px', fontSize: '0.68rem', color: '#5C4A5C' }}>{r}</span>
                    ))}
                    {lang.regions.length > 3 && <span style={{ background: '#FFF8F0', border: '1px solid #F0D8E8', borderRadius: 999, padding: '2px 10px', fontSize: '0.68rem', color: '#9B8A9B' }}>+{lang.regions.length - 3} more</span>}
                  </div>

                  <div style={{ marginTop: 12, padding: '8px 12px', background: lang.enabled ? '#D1FAE5' : '#FEE2E2', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Globe size={12} style={{ color: lang.enabled ? '#059669' : '#DC2626' }} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: lang.enabled ? '#059669' : '#DC2626' }}>
                      {lang.enabled ? 'Active — Available to users' : 'Disabled — Hidden from users'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
