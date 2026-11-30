import { useState } from 'react';
import { MessageSquare, CheckCircle2, Clock, Star, Eye, X } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar';

const DEMO_FEEDBACK = [
  { id: 1, name: 'Kavitha R.', email: 'kavitha@example.com', subject: 'Helpful Kannada resources', message: 'The nutrition resources in Kannada are clear and easy to understand.', rating: 5, status: 'New', date: '2024-11-20' },
  { id: 2, name: 'Priya Sharma', email: 'priya@example.com', subject: 'Symptom checker', message: 'Please add an option to save my symptom-check history.', rating: 4, status: 'Reviewed', date: '2024-11-19' },
  { id: 3, name: 'Deepa N.', email: 'deepa@example.com', subject: 'App feedback', message: 'The app is useful, especially for first-time mothers.', rating: 5, status: 'New', date: '2024-11-18' },
];

export default function AdminFeedbackPage() {
  const [feedback, setFeedback] = useState(DEMO_FEEDBACK);
  const [selected, setSelected] = useState(null);

  const markReviewed = (id) => {
    setFeedback(items => items.map(item => item.id === id ? { ...item, status: 'Reviewed' } : item));
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(45,27,46,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={() => setSelected(null)}>
          <div style={{ width: '100%', maxWidth: 520, background: 'white', borderRadius: 20, padding: 28 }} onClick={event => event.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontFamily: "'Playfair Display', serif", color: '#2D1B2E' }}>{selected.subject}</h2>
              <button onClick={() => setSelected(null)} style={{ border: 0, background: 'none', cursor: 'pointer', color: '#9B8A9B' }}><X size={20} /></button>
            </div>
            <p style={{ color: '#9B8A9B', fontSize: '0.85rem' }}>{selected.name} · {selected.email}</p>
            <p style={{ color: '#2D1B2E', lineHeight: 1.7 }}>{selected.message}</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
              <button className="btn-primary" onClick={() => { markReviewed(selected.id); setSelected(null); }}><CheckCircle2 size={15} /> Mark reviewed</button>
            </div>
          </div>
        </div>
      )}
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Feedback</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Review feedback submitted by users.</p>
        </div>
        <div style={{ padding: '24px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
            {[
              { label: 'Total Feedback', value: feedback.length, icon: MessageSquare, bg: '#FDE8F0', color: '#A84E78' },
              { label: 'New', value: feedback.filter(item => item.status === 'New').length, icon: Clock, bg: '#FEF3C7', color: '#D97706' },
              { label: 'Reviewed', value: feedback.filter(item => item.status === 'Reviewed').length, icon: CheckCircle2, bg: '#D1FAE5', color: '#059669' },
            ].map(({ label, value, icon: Icon, bg, color }) => (
              <div key={label} style={{ background: bg, borderRadius: 14, padding: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon size={22} color={color} />
                <div><div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, color }}>{value}</div><div style={{ fontSize: '0.75rem', color, fontWeight: 600 }}>{label}</div></div>
              </div>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', overflow: 'hidden' }}>
            {feedback.map((item, index) => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderBottom: index < feedback.length - 1 ? '1px solid #FDE8F0' : 'none' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <strong style={{ color: '#2D1B2E', fontSize: '0.9rem' }}>{item.subject}</strong>
                    <span style={{ background: item.status === 'New' ? '#FEF3C7' : '#D1FAE5', color: item.status === 'New' ? '#D97706' : '#059669', borderRadius: 999, padding: '2px 8px', fontSize: '0.68rem', fontWeight: 700 }}>{item.status}</span>
                  </div>
                  <div style={{ color: '#9B8A9B', fontSize: '0.78rem' }}>{item.name} · {item.date} · {[1,2,3,4,5].map(star => <Star key={star} size={11} fill={star <= item.rating ? '#D97706' : 'none'} color="#D97706" style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 1 }} />)}</div>
                </div>
                <button onClick={() => setSelected(item)} style={{ border: 'none', borderRadius: 8, background: '#FDE8F0', color: '#A84E78', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: '0.78rem' }}><Eye size={13} /> View</button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
