import { useState } from 'react';
import { Activity, Edit2, X, Save, AlertTriangle } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar';

const URGENCY_STYLES = {
  emergency: { bg: '#FEE2E2', color: '#DC2626', label: '🚨 Emergency' },
  seek_care: { bg: '#FEF3C7', color: '#D97706', label: '⚠️ Seek Care' },
  monitor: { bg: '#DBEAFE', color: '#2563EB', label: '👁️ Monitor' },
  safe: { bg: '#D1FAE5', color: '#059669', label: '✅ Safe' },
};

const SYMPTOM_RULES = [
  { _id: 's1', name: 'Heavy Vaginal Bleeding', urgency: 'emergency', isEmergency: true, trimester: 'All', guidance: 'Heavy bleeding during pregnancy requires immediate medical attention. Call 108 or go to the nearest hospital NOW.' },
  { _id: 's2', name: 'Severe Abdominal Pain', urgency: 'emergency', isEmergency: true, trimester: 'All', guidance: 'Severe stomach pain may indicate placental abruption, ectopic pregnancy, or preeclampsia. Emergency care required.' },
  { _id: 's3', name: 'Reduced Fetal Movement', urgency: 'emergency', isEmergency: true, trimester: 'Third', guidance: 'If you notice significantly reduced or absent baby movements after 28 weeks, seek immediate medical care.' },
  { _id: 's4', name: 'Severe Headache with Vision Changes', urgency: 'emergency', isEmergency: true, trimester: 'All', guidance: 'May indicate preeclampsia. Seek immediate emergency care.' },
  { _id: 's5', name: 'Difficulty Breathing', urgency: 'emergency', isEmergency: true, trimester: 'All', guidance: 'Sudden shortness of breath may indicate pulmonary embolism. Emergency care required.' },
  { _id: 's6', name: 'High Fever (>38°C)', urgency: 'seek_care', isEmergency: false, trimester: 'All', guidance: 'Fever above 38°C during pregnancy can be harmful to the baby. Contact your doctor within the same day.' },
  { _id: 's7', name: 'Severe Swelling (Face/Hands)', urgency: 'seek_care', isEmergency: false, trimester: 'Second', guidance: 'Sudden severe swelling especially of the face may indicate preeclampsia. Contact your doctor today.' },
  { _id: 's8', name: 'Persistent Vomiting', urgency: 'seek_care', isEmergency: false, trimester: 'First', guidance: 'Hyperemesis gravidarum (severe morning sickness) can cause dehydration. Seek medical care if unable to keep fluids down.' },
  { _id: 's9', name: 'Moderate Back Pain', urgency: 'monitor', isEmergency: false, trimester: 'All', guidance: 'Back pain is common in pregnancy. Use a supportive pillow, do gentle stretches, and monitor. Contact doctor if severe or persistent.' },
  { _id: 's10', name: 'Mild Swelling (Ankles/Feet)', urgency: 'monitor', isEmergency: false, trimester: 'Third', guidance: 'Mild ankle swelling is normal in late pregnancy. Elevate feet when resting. Monitor for sudden worsening.' },
  { _id: 's11', name: 'Nausea & Vomiting (Mild)', urgency: 'safe', isEmergency: false, trimester: 'First', guidance: 'Mild morning sickness is very common and normal. Try small frequent meals, ginger tea, and rest. Usually resolves by week 12.' },
  { _id: 's12', name: 'Heartburn', urgency: 'safe', isEmergency: false, trimester: 'All', guidance: 'Heartburn is common in pregnancy due to hormones and uterine pressure. Avoid spicy/acidic foods, eat small meals, and sit upright after eating.' },
];

export default function AdminSymptomsPage() {
  const [rules, setRules] = useState(SYMPTOM_RULES);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const openEdit = (rule) => { setModal(rule); setForm({ urgency: rule.urgency, guidance: rule.guidance, isEmergency: rule.isEmergency }); };

  const handleSave = () => {
    setRules(p => p.map(r => r._id === modal._id ? { ...r, ...form } : r));
    setModal(null);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(45,27,46,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
          onClick={() => setModal(null)}>
          <div style={{ background: 'white', borderRadius: 20, padding: 32, maxWidth: 540, width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', fontSize: '1.3rem' }}>Edit: {modal.name}</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9B8A9B' }}><X size={22} /></button>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>Urgency Level</label>
              <select value={form.urgency} onChange={e => setForm(p => ({ ...p, urgency: e.target.value }))}
                style={{ width: '100%', padding: '10px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', color: '#2D1B2E', background: 'white', cursor: 'pointer', outline: 'none' }}>
                <option value="emergency">🚨 Emergency</option>
                <option value="seek_care">⚠️ Seek Care</option>
                <option value="monitor">👁️ Monitor</option>
                <option value="safe">✅ Safe</option>
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.875rem', color: '#5C4A5C' }}>
                <input type="checkbox" checked={form.isEmergency} onChange={e => setForm(p => ({ ...p, isEmergency: e.target.checked }))} style={{ width: 16, height: 16 }} />
                <span style={{ fontWeight: 600 }}>Mark as Emergency (triggers Call 108 alert)</span>
              </label>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>Guidance Text</label>
              <textarea value={form.guidance} onChange={e => setForm(p => ({ ...p, guidance: e.target.value }))} rows={5}
                style={{ width: '100%', padding: '10px 14px', border: '2px solid #F0D8E8', borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', color: '#2D1B2E', resize: 'vertical', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setModal(null)} className="btn-secondary" style={{ fontSize: '0.875rem' }}>Cancel</button>
              <button onClick={handleSave} className="btn-primary" style={{ fontSize: '0.875rem' }}><Save size={15} /> Save</button>
            </div>
          </div>
        </div>
      )}

      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Symptoms & Guidance</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Manage urgency levels and guidance for pregnancy symptoms.</p>
        </div>

        <div style={{ padding: '24px 32px' }}>
          {/* Summary stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 14, marginBottom: 24 }}>
            {Object.entries(URGENCY_STYLES).map(([key, { bg, color, label }]) => (
              <div key={key} style={{ background: bg, borderRadius: 12, padding: '14px 16px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color, fontWeight: 700 }}>{SYMPTOM_RULES.filter(r => r.urgency === key).length}</div>
                <div style={{ fontSize: '0.72rem', color, fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FFF8F0' }}>
                  {['Symptom Name', 'Urgency', 'Emergency Flag', 'Trimester', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, color: '#5C4A5C', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #FDE8F0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rules.map((rule, i) => {
                  const us = URGENCY_STYLES[rule.urgency] || URGENCY_STYLES.safe;
                  return (
                    <tr key={rule._id} style={{ borderBottom: i < rules.length - 1 ? '1px solid #FDE8F0' : 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#FFFBFC'}
                      onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                      <td style={{ padding: '14px 16px', fontWeight: 600, color: '#2D1B2E', fontSize: '0.875rem' }}>{rule.name}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ background: us.bg, color: us.color, borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 700 }}>{us.label}</span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {rule.isEmergency ? (
                          <span style={{ background: '#FEE2E2', color: '#DC2626', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 700 }}>🚨 Yes</span>
                        ) : (
                          <span style={{ color: '#9B8A9B', fontSize: '0.78rem' }}>—</span>
                        )}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '0.82rem', color: '#5C4A5C' }}>{rule.trimester}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <button onClick={() => openEdit(rule)} style={{ background: '#FDE8F0', border: 'none', borderRadius: 8, padding: '7px 12px', cursor: 'pointer', color: '#A84E78', display: 'flex', alignItems: 'center', gap: 5, fontWeight: 600, fontSize: '0.78rem', fontFamily: "'Inter', sans-serif" }}>
                          <Edit2 size={13} /> Edit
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
