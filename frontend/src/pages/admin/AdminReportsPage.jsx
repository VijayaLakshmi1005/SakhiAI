import { Download, Users, MessageSquare, Activity, ShieldCheck } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar';

const MONTHLY = [
  { month: 'Jun', users: 720, interactions: 2100 },
  { month: 'Jul', users: 810, interactions: 2440 },
  { month: 'Aug', users: 940, interactions: 2810 },
  { month: 'Sep', users: 1080, interactions: 3220 },
  { month: 'Oct', users: 1170, interactions: 3490 },
  { month: 'Nov', users: 1248, interactions: 3672 },
];

export default function AdminReportsPage() {
  const downloadReport = () => {
    const csv = 'Metric,Value\nTotal users,1248\nAI interactions,3672\nSymptom checks,286\nClaims verified,112\n';
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sakhi-admin-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div><h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Reports</h1><p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Platform usage and program impact summary.</p></div>
          <button className="btn-primary" onClick={downloadReport}><Download size={15} /> Export CSV</button>
        </div>
        <div style={{ padding: '24px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 16, marginBottom: 24 }}>
            {[{ label: 'Total Users', value: '1,248', icon: Users, color: '#A84E78', bg: '#FDE8F0' }, { label: 'AI Interactions', value: '3,672', icon: MessageSquare, color: '#88A989', bg: '#EBF4EC' }, { label: 'Symptom Checks', value: '286', icon: Activity, color: '#C77BA7', bg: '#F9EDF5' }, { label: 'Claims Verified', value: '112', icon: ShieldCheck, color: '#D97706', bg: '#FEF3C7' }].map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} style={{ background: bg, borderRadius: 14, padding: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon size={24} color={color} /><div><div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, color }}>{value}</div><div style={{ fontSize: '0.72rem', color, fontWeight: 600 }}>{label}</div></div>
              </div>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 20px rgba(167,78,120,0.08)' }}>
            <h2 style={{ marginTop: 0, color: '#2D1B2E', fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}>Six-month growth</h2>
            {MONTHLY.map(item => (
              <div key={item.month} style={{ display: 'grid', gridTemplateColumns: '44px 1fr 70px', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ color: '#5C4A5C', fontSize: '0.78rem', fontWeight: 600 }}>{item.month}</span>
                <div style={{ background: '#FDE8F0', borderRadius: 999, height: 12, overflow: 'hidden' }}><div style={{ width: `${item.interactions / 3672 * 100}%`, height: '100%', background: 'linear-gradient(90deg, #A84E78, #F9C7DB)', borderRadius: 999 }} /></div>
                <span style={{ color: '#9B8A9B', fontSize: '0.75rem', textAlign: 'right' }}>{item.users} users</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
