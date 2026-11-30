import { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({ siteName: 'Sakhi Care AI', supportEmail: 'support@sakhicare.ai', registrations: true, aiAssistant: true, notifications: true });
  const [saved, setSaved] = useState(false);

  const toggle = key => setSettings(previous => ({ ...previous, [key]: !previous[key] }));
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0' }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Settings</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Configure platform preferences.</p>
        </div>
        <div style={{ padding: '24px 32px', maxWidth: 760 }}>
          {saved && <div style={{ marginBottom: 16, borderRadius: 10, background: '#D1FAE5', color: '#059669', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}><CheckCircle2 size={16} /> Settings saved</div>}
          <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 20px rgba(167,78,120,0.08)' }}>
            <h2 style={{ marginTop: 0, fontFamily: "'Playfair Display', serif", color: '#2D1B2E', fontSize: '1.1rem' }}>General</h2>
            {[{ key: 'siteName', label: 'Platform name', type: 'text' }, { key: 'supportEmail', label: 'Support email', type: 'email' }].map(field => (
              <label key={field.key} style={{ display: 'block', marginBottom: 16 }}>
                <span style={{ display: 'block', fontSize: '0.78rem', color: '#5C4A5C', fontWeight: 600, marginBottom: 6 }}>{field.label}</span>
                <input type={field.type} value={settings[field.key]} onChange={event => setSettings(previous => ({ ...previous, [field.key]: event.target.value }))} style={{ width: '100%', boxSizing: 'border-box', border: '2px solid #F0D8E8', borderRadius: 10, padding: '10px 12px', fontFamily: "'Inter', sans-serif", color: '#2D1B2E', outline: 'none' }} />
              </label>
            ))}
            <h2 style={{ marginTop: 28, fontFamily: "'Playfair Display', serif',", color: '#2D1B2E', fontSize: '1.1rem' }}>Features</h2>
            {[{ key: 'registrations', label: 'Allow new registrations', description: 'Let new users create accounts.' }, { key: 'aiAssistant', label: 'Enable AI assistant', description: 'Make the multilingual assistant available.' }, { key: 'notifications', label: 'Email notifications', description: 'Send administrative status emails.' }].map(item => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderTop: '1px solid #FDE8F0' }}>
                <div><div style={{ color: '#2D1B2E', fontWeight: 600, fontSize: '0.88rem' }}>{item.label}</div><div style={{ color: '#9B8A9B', fontSize: '0.75rem', marginTop: 2 }}>{item.description}</div></div>
                <button onClick={() => toggle(item.key)} aria-label={item.label} style={{ width: 52, height: 28, borderRadius: 999, border: 'none', background: settings[item.key] ? '#A84E78' : '#E5E7EB', cursor: 'pointer', position: 'relative' }}><div style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: settings[item.key] ? 27 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.25)' }} /></button>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}><button className="btn-primary" onClick={save}><Save size={15} /> Save settings</button></div>
          </div>
        </div>
      </main>
    </div>
  );
}
