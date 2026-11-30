import { useState } from 'react';
import { ShieldCheck, Eye, X, Save, AlertCircle, CheckCircle } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar';

const DEMO_CLAIMS = [
  { _id: 'cl1', text: 'Drinking herbal tea is completely safe during pregnancy.', verdict: 'misleading', language: 'en', status: 'reviewed', createdAt: '2024-11-20', explanation: 'Many herbal teas contain compounds that may be harmful in pregnancy. While some (like ginger tea) are generally safe in moderation, others like pennyroyal, sassafras, and licorice root should be avoided.' },
  { _id: 'cl2', text: 'Eating papaya causes miscarriage.', verdict: 'misleading', language: 'en', status: 'reviewed', createdAt: '2024-11-19', explanation: 'Raw or unripe papaya contains latex which can cause uterine contractions, so it should be avoided. However, ripe papaya in moderate amounts is generally safe. This claim is partially true but misleading in its absoluteness.' },
  { _id: 'cl3', text: 'Folic acid supplements are necessary during pregnancy.', verdict: 'supported', language: 'en', status: 'reviewed', createdAt: '2024-11-18', explanation: 'Folic acid (400–800mcg daily) is strongly recommended before conception and during the first trimester to prevent neural tube defects. This is well-supported by extensive medical evidence.' },
  { _id: 'cl4', text: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಮೊಸರು ತಿನ್ನಬೇಕು.', verdict: 'supported', language: 'kn', status: 'reviewed', createdAt: '2024-11-17', explanation: 'Yogurt/curd is an excellent source of calcium, protein, and probiotics — all beneficial during pregnancy. This advice is supported.' },
  { _id: 'cl5', text: 'Having a C-section is always safer than normal delivery.', verdict: 'misleading', language: 'en', status: 'pending', createdAt: '2024-11-16', explanation: '' },
  { _id: 'cl6', text: 'Iron supplements cause constipation in pregnancy.', verdict: 'unverifiable', language: 'en', status: 'pending', createdAt: '2024-11-15', explanation: '' },
];

const VERDICT_STYLES = {
  supported: { bg: '#D1FAE5', color: '#059669', label: 'Supported' },
  misleading: { bg: '#FEE2E2', color: '#DC2626', label: 'Misleading' },
  unverifiable: { bg: '#FEF3C7', color: '#D97706', label: 'Unverifiable' },
  pending: { bg: '#F3F4F6', color: '#6B7280', label: 'Pending' },
};

const LANG_LABELS = { en: 'English', kn: 'ಕನ್ನಡ', hi: 'हिन्दी', ta: 'தமிழ்', te: 'తెలుగు' };

export default function AdminClaimsPage() {
  const [claims, setClaims] = useState(DEMO_CLAIMS);
  const [verdictFilter, setVerdictFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ verdict: '', explanation: '' });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000); };

  const openReview = (claim) => { setModal(claim); setForm({ verdict: claim.verdict, explanation: claim.explanation || '' }); };

  const handleSave = () => {
    setClaims(p => p.map(c => c._id === modal._id ? { ...c, ...form, status: 'reviewed' } : c));
    setModal(null);
    showToast('Claim reviewed and saved!');
  };

  const stats = {
    pending: claims.filter(c => c.status === 'pending').length,
    reviewed: claims.filter(c => c.status === 'reviewed').length,
    supported: claims.filter(c => c.verdict === 'supported').length,
    misleading: claims.filter(c => c.verdict === 'misleading').length,
  };

  const filtered = claims.filter(c => {
    if (verdictFilter !== 'All' && c.verdict !== verdictFilter.toLowerCase()) return false;
    if (statusFilter !== 'All' && c.status !== statusFilter.toLowerCase()) return false;
    return true;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />

      {toast && (
        <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 2000, background: '#D1FAE5', border: '1px solid #059669', borderRadius: 12, padding: '12px 20px', display: 'flex', gap: 8, alignItems: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}>
          <CheckCircle size={15} color="#059669" />
          <span style={{ fontSize: '0.875rem', color: '#2D1B2E' }}>{toast.msg}</span>
        </div>
      )}

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(45,27,46,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
          onClick={() => setModal(null)}>
          <div style={{ background: 'white', borderRadius: 20, padding: 32, maxWidth: 580, width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', fontSize: '1.3rem' }}>Review Claim</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9B8A9B' }}><X size={22} /></button>
            </div>
            <div style={{ background: '#FFF8F0', borderRadius: 12, padding: 16, marginBottom: 20, border: '1px solid #F9C7DB' }}>
              <p style={{ color: '#2D1B2E', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>"{modal.text}"</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <span style={{ background: '#FDE8F0', color: '#C77BA7', borderRadius: 999, padding: '2px 10px', fontSize: '0.72rem', fontWeight: 600 }}>{LANG_LABELS[modal.language]}</span>
                <span style={{ color: '#9B8A9B', fontSize: '0.72rem' }}>{modal.createdAt}</span>
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>Verdict</label>
              <select value={form.verdict} onChange={e => setForm(p => ({ ...p, verdict: e.target.value }))}
                style={{ width: '100%', padding: '10px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', color: '#2D1B2E', background: 'white', cursor: 'pointer', outline: 'none' }}>
                <option value="">Select verdict...</option>
                <option value="supported">✅ Supported</option>
                <option value="misleading">❌ Misleading</option>
                <option value="unverifiable">⚠️ Unverifiable</option>
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>Explanation *</label>
              <textarea value={form.explanation} onChange={e => setForm(p => ({ ...p, explanation: e.target.value }))} rows={5}
                placeholder="Explain the medical reasoning behind this verdict..."
                style={{ width: '100%', padding: '10px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', color: '#2D1B2E', resize: 'vertical', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setModal(null)} className="btn-secondary" style={{ fontSize: '0.875rem' }}>Cancel</button>
              <button onClick={handleSave} disabled={!form.verdict || !form.explanation.trim()} className="btn-primary" style={{ fontSize: '0.875rem' }}><Save size={15} /> Save Review</button>
            </div>
          </div>
        </div>
      )}

      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Misinformation Claims</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Review and classify pregnancy-related health claims.</p>
        </div>

        <div style={{ padding: '24px 32px' }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, marginBottom: 24 }}>
            {[
              { label: 'Pending Review', value: stats.pending, color: '#D97706', bg: '#FEF3C7' },
              { label: 'Reviewed', value: stats.reviewed, color: '#2563EB', bg: '#DBEAFE' },
              { label: 'Supported', value: stats.supported, color: '#059669', bg: '#D1FAE5' },
              { label: 'Misleading', value: stats.misleading, color: '#DC2626', bg: '#FEE2E2' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} style={{ background: bg, borderRadius: 14, padding: '16px 20px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color, fontWeight: 700 }}>{value}</div>
                <div style={{ fontSize: '0.75rem', color, fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
            {[
              { value: verdictFilter, setter: setVerdictFilter, options: ['All', 'Supported', 'Misleading', 'Unverifiable', 'Pending'] },
              { value: statusFilter, setter: setStatusFilter, options: ['All', 'Pending', 'Reviewed'] },
            ].map((sel, i) => (
              <select key={i} value={sel.value} onChange={e => sel.setter(e.target.value)}
                style={{ padding: '9px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', color: '#5C4A5C', background: 'white', cursor: 'pointer', outline: 'none' }}>
                {sel.options.map(o => <option key={o}>{o}</option>)}
              </select>
            ))}
          </div>

          {/* Table */}
          <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FFF8F0' }}>
                  {['Claim', 'Verdict', 'Language', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, color: '#5C4A5C', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #FDE8F0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((claim, i) => {
                  const vs = VERDICT_STYLES[claim.verdict] || VERDICT_STYLES.pending;
                  return (
                    <tr key={claim._id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #FDE8F0' : 'none' }}>
                      <td style={{ padding: '14px 16px', maxWidth: 260 }}>
                        <div style={{ color: '#2D1B2E', fontSize: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{claim.text}</div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ background: vs.bg, color: vs.color, borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 700 }}>{vs.label}</span>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '0.82rem', color: '#5C4A5C' }}>{LANG_LABELS[claim.language]}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ background: claim.status === 'reviewed' ? '#D1FAE5' : '#FEF3C7', color: claim.status === 'reviewed' ? '#059669' : '#D97706', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 700 }}>
                          {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '0.8rem', color: '#9B8A9B' }}>{claim.createdAt}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <button onClick={() => openReview(claim)} style={{ background: '#FDE8F0', border: 'none', borderRadius: 8, padding: '7px 14px', cursor: 'pointer', color: '#A84E78', fontWeight: 600, fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Inter', sans-serif" }}>
                          <Eye size={13} /> Review
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
