import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, BookOpen, ShieldCheck, Activity,
  Globe, MessageSquare, BarChart3, Settings, LogOut, Heart
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/admin' },
  { icon: Users, label: 'Users', to: '/admin/users' },
  { icon: BookOpen, label: 'Health Resources', to: '/admin/resources' },
  { icon: ShieldCheck, label: 'Misinformation Claims', to: '/admin/claims' },
  { icon: Activity, label: 'Symptoms & Guidance', to: '/admin/symptoms' },
  { icon: Globe, label: 'Languages', to: '/admin/languages' },
  { icon: MessageSquare, label: 'Feedback', to: '/admin/feedback' },
  { icon: BarChart3, label: 'Reports', to: '/admin/reports' },
  { icon: Settings, label: 'Settings', to: '/admin/settings' },
];

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      background: 'white',
      borderRight: '1px solid rgba(249,199,219,0.3)',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      boxShadow: '2px 0 20px rgba(167,78,120,0.06)',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid #FDE8F0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #F9C7DB, #A84E78)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={16} fill="white" color="white" />
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#A84E78', fontSize: '0.9rem' }}>Sakhi Care AI</span>
        </div>
        <span style={{ fontSize: '0.7rem', color: '#C77BA7', fontWeight: 600, background: '#FDE8F0', padding: '2px 8px', borderRadius: '20px' }}>
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {NAV_ITEMS.map(({ icon: Icon, label, to }) => (
          <NavLink key={to} to={to} end={to === '/admin'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '9px 12px',
              borderRadius: '10px',
              textDecoration: 'none',
              marginBottom: '3px',
              color: isActive ? '#A84E78' : '#5C4A5C',
              background: isActive ? 'linear-gradient(135deg, #FDE8F0, #F9C7DB)' : 'transparent',
              fontWeight: isActive ? 600 : 500,
              fontSize: '0.83rem',
              transition: 'all 0.2s',
            })}>
            <Icon size={16} style={{ flexShrink: 0 }} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid #FDE8F0' }}>
        <button onClick={() => { logout(); navigate('/'); }}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', borderRadius: '10px', border: 'none', background: 'none', cursor: 'pointer', color: '#9B8A9B', fontSize: '0.83rem', fontWeight: 500, width: '100%', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#FEE2E2'; e.currentTarget.style.color = '#DC2626'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#9B8A9B'; }}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
