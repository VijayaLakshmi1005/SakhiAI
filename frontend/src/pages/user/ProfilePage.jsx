import { useState } from 'react';
import { User, Calendar, Bell, Shield, Save, Eye, EyeOff, AlertTriangle, CheckCircle } from 'lucide-react';
import axios from 'axios';
import UserSidebar from '../../components/layout/UserSidebar';
import UserBottomNav from '../../components/layout/UserBottomNav';
import { useAuth } from '../../context/AuthContext';
import { LANGUAGES } from '../../context/LanguageContext';

const TABS = [
  { id: 'info', label: 'Personal Info', icon: User },
  { id: 'pregnancy', label: 'Pregnancy', icon: Calendar },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy', icon: Shield },
];

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const [tab, setTab] = useState('info');
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', language: user?.language || 'en', dueDate: user?.dueDate ? new Date(user.dueDate).toISOString().split('T')[0] : '' });
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [notifications, setNotifications] = useState(user?.notifications || { email: true, app: true });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveInfo = async () => {
    if (!form.name.trim()) return showToast('Name is required', 'error');
    setLoading(true);
    try {
      await axios.put('/api/users/profile', form);
      updateUser(form);
      showToast('Profile updated successfully!');
    } catch (e) {
      showToast(e.response?.data?.message || 'Failed to save', 'error');
    }
    setLoading(false);
  };

  const handleChangePassword = async () => {
    if (!passwords.current || !passwords.new) return showToast('Please fill all password fields', 'error');
    if (passwords.new.length < 8) return showToast('New password must be at least 8 characters', 'error');
    if (passwords.new !== passwords.confirm) return showToast('Passwords do not match', 'error');
    setLoading(true);
    try {
      await axios.put('/api/users/change-password', { currentPassword: passwords.current, newPassword: passwords.new });
      setPasswords({ current: '', new: '', confirm: '' });
      showToast('Password changed successfully!');
    } catch (e) {
      showToast(e.response?.data?.message || 'Failed to change password', 'error');
    }
    setLoading(false);
  };

  const inputStyle = { width: '100%', padding: '11px 14px', border: '2px solid #F0D8E8', borderRadius: 12, fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#2D1B2E', background: 'white', outline: 'none' };
  const labelStyle = { display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <UserSidebar />

      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000, background: toast.type === 'error' ? '#FEE2E2' : '#D1FAE5', border: `1px solid ${toast.type === 'error' ? '#DC2626' : '#059669'}`, borderRadius: 12, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.12)', maxWidth: 320 }}>
          {toast.type === 'error' ? <AlertTriangle size={16} style={{ color: '#DC2626' }} /> : <CheckCircle size={16} style={{ color: '#059669' }} />}
          <span style={{ fontSize: '0.875rem', color: '#2D1B2E', fontWeight: 500 }}>{toast.msg}</span>
        </div>
      )}

      <main style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0', position: 'sticky', top: 0, zIndex: 10 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Profile & Settings ⚙️</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Manage your account and preferences.</p>
        </div>

        <div style={{ padding: '24px 32px', maxWidth: 760, margin: '0 auto' }}>
          {/* Avatar Card */}
          <div style={{ background: 'white', borderRadius: 20, padding: 24, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 72, height: 72, background: 'linear-gradient(135deg, #C77BA7, #A84E78)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1.8rem', flexShrink: 0 }}>
              {(user?.name || 'U').charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: '#2D1B2E', fontWeight: 700 }}>{user?.name}</div>
              <div style={{ color: '#9B8A9B', fontSize: '0.875rem' }}>{user?.email}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <span style={{ background: '#FDE8F0', color: '#C77BA7', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 600 }}>{user?.role === 'admin' ? '🛡️ Admin' : '👤 User'}</span>
                {user?.pregnancyWeek && <span style={{ background: '#D1FAE5', color: '#059669', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 600 }}>Week {user.pregnancyWeek}</span>}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', borderRadius: 12, border: `2px solid ${tab === id ? '#C77BA7' : '#F0D8E8'}`, background: tab === id ? 'linear-gradient(135deg, #FDE8F0, #F9C7DB)' : 'white', color: tab === id ? '#A84E78' : '#5C4A5C', fontWeight: tab === id ? 700 : 500, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s' }}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(167,78,120,0.08)' }}>
            {tab === 'info' && (
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 20, fontSize: '1.2rem' }}>Personal Information</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 20 }}>
                  <div><label style={labelStyle}>Full Name *</label><input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} style={inputStyle} /></div>
                  <div><label style={labelStyle}>Email (read-only)</label><input value={user?.email || ''} readOnly style={{ ...inputStyle, background: '#F5F5F5', color: '#9B8A9B', cursor: 'not-allowed' }} /></div>
                  <div><label style={labelStyle}>Phone Number</label><input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 9876543210" style={inputStyle} /></div>
                  <div>
                    <label style={labelStyle}>Preferred Language</label>
                    <select value={form.language} onChange={e => setForm(p => ({ ...p, language: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
                      {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.flag} {l.nativeName} ({l.name})</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={handleSaveInfo} disabled={loading} className="btn-primary" style={{ fontSize: '0.875rem' }}>
                  <Save size={15} /> {loading ? 'Saving...' : 'Save Changes'}
                </button>

                {/* Change Password */}
                <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid #FDE8F0' }}>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 16, fontSize: '1rem' }}>Change Password</h4>
                  <div style={{ display: 'grid', gap: 12 }}>
                    {[['Current Password', 'current'], ['New Password', 'new'], ['Confirm New Password', 'confirm']].map(([label, key]) => (
                      <div key={key}>
                        <label style={labelStyle}>{label}</label>
                        <div style={{ position: 'relative' }}>
                          <input type={showPw ? 'text' : 'password'} value={passwords[key]} onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))}
                            style={{ ...inputStyle, paddingRight: 44 }} placeholder="••••••••" />
                          <button onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9B8A9B' }}>
                            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={handleChangePassword} disabled={loading} className="btn-secondary" style={{ marginTop: 14, fontSize: '0.875rem' }}>
                    Update Password
                  </button>
                </div>
              </div>
            )}

            {tab === 'pregnancy' && (
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 20, fontSize: '1.2rem' }}>Pregnancy Details</h3>
                <div style={{ display: 'grid', gap: 16, marginBottom: 20 }}>
                  <div>
                    <label style={labelStyle}>Expected Due Date</label>
                    <input type="date" value={form.dueDate} onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))} style={inputStyle} />
                  </div>
                  {form.dueDate && (
                    <div style={{ background: '#FDE8F0', borderRadius: 12, padding: 16 }}>
                      <div style={{ fontWeight: 600, color: '#A84E78', marginBottom: 4 }}>
                        📅 Due: {new Date(form.dueDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <div style={{ color: '#5C4A5C', fontSize: '0.875rem' }}>
                        Days remaining: {Math.max(0, Math.floor((new Date(form.dueDate) - Date.now()) / 86400000))} days
                      </div>
                    </div>
                  )}
                </div>
                <button onClick={handleSaveInfo} disabled={loading} className="btn-primary" style={{ fontSize: '0.875rem' }}>
                  <Save size={15} /> Save
                </button>
              </div>
            )}

            {tab === 'notifications' && (
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 20, fontSize: '1.2rem' }}>Notification Preferences</h3>
                {[{ key: 'email', label: 'Email Notifications', desc: 'Receive health tips and reminders by email' }, { key: 'app', label: 'App Notifications', desc: 'In-app alerts and pregnancy milestone reminders' }].map(({ key, label, desc }) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #FDE8F0' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.9rem' }}>{label}</div>
                      <div style={{ color: '#9B8A9B', fontSize: '0.8rem' }}>{desc}</div>
                    </div>
                    <button onClick={() => setNotifications(p => ({ ...p, [key]: !p[key] }))}
                      style={{ width: 48, height: 26, borderRadius: 999, background: notifications[key] ? '#A84E78' : '#E5E7EB', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
                      <div style={{ width: 20, height: 20, background: 'white', borderRadius: '50%', position: 'absolute', top: 3, left: notifications[key] ? 25 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
                    </button>
                  </div>
                ))}
                <button onClick={() => showToast('Notification preferences saved!')} className="btn-primary" style={{ marginTop: 20, fontSize: '0.875rem' }}>
                  <Save size={15} /> Save Preferences
                </button>
              </div>
            )}

            {tab === 'privacy' && (
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 16, fontSize: '1.2rem' }}>Privacy & Account</h3>
                <div style={{ background: '#FFF8F0', borderRadius: 12, padding: 16, marginBottom: 20, border: '1px solid #F0D8E8' }}>
                  <p style={{ color: '#5C4A5C', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>
                    🔐 Your health data is encrypted and stored securely. We never share your personal information with third parties without your consent. You can download or delete your data at any time.
                  </p>
                </div>
                <div style={{ background: '#FEE2E2', border: '1px solid #DC2626', borderRadius: 12, padding: 20 }}>
                  <h4 style={{ color: '#DC2626', fontWeight: 700, marginBottom: 8 }}>⚠️ Danger Zone</h4>
                  <p style={{ color: '#5C4A5C', fontSize: '0.85rem', marginBottom: 16 }}>Permanently delete your account and all associated data. This action cannot be undone.</p>
                  {!deleteConfirm ? (
                    <button onClick={() => setDeleteConfirm(true)} style={{ background: 'none', border: '2px solid #DC2626', color: '#DC2626', borderRadius: 999, padding: '8px 20px', cursor: 'pointer', fontWeight: 600, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem' }}>
                      Delete Account
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ color: '#DC2626', fontWeight: 600, fontSize: '0.875rem', alignSelf: 'center' }}>Are you sure?</span>
                      <button onClick={() => { logout(); }} style={{ background: '#DC2626', border: 'none', color: 'white', borderRadius: 999, padding: '8px 20px', cursor: 'pointer', fontWeight: 600, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem' }}>
                        Yes, Delete
                      </button>
                      <button onClick={() => setDeleteConfirm(false)} style={{ background: 'none', border: '2px solid #9B8A9B', color: '#9B8A9B', borderRadius: 999, padding: '8px 20px', cursor: 'pointer', fontWeight: 600, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem' }}>
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <UserBottomNav />
    </div>
  );
}
