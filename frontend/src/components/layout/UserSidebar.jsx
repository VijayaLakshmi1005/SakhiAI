import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard, Mic, Activity, ShieldCheck, BookOpen,
  Baby, MessageSquare, User, LogOut, Heart, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: Mic, label: 'AI Assistant', to: '/dashboard/ai-assistant' },
  { icon: Activity, label: 'Symptom Checker', to: '/dashboard/symptoms' },
  { icon: ShieldCheck, label: 'Misinformation Check', to: '/dashboard/misinfo' },
  { icon: BookOpen, label: 'Health Resources', to: '/dashboard/resources' },
  { icon: Baby, label: 'My Pregnancy', to: '/dashboard/my-pregnancy' },
  { icon: MessageSquare, label: 'Chat History', to: '/dashboard/chat-history' },
  { icon: User, label: 'Profile', to: '/dashboard/profile' },
];

export default function UserSidebar() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside style={{
      width: collapsed ? '72px' : '240px',
      minHeight: '100vh',
      background: 'white',
      borderRight: '1px solid rgba(249,199,219,0.3)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s ease',
      position: 'sticky',
      top: 0,
      boxShadow: '2px 0 20px rgba(167,78,120,0.06)',
      flexShrink: 0,
      overflowX: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid #FDE8F0', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #F9C7DB, #A84E78)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Heart size={18} fill="white" color="white" />
        </div>
        {!collapsed && (
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#A84E78', fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
            Sakhi Care AI
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {NAV_ITEMS.map(({ icon: Icon, label, to }) => (
          <NavLink key={to} to={to} end={to === '/dashboard'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 12px',
              borderRadius: '12px',
              textDecoration: 'none',
              marginBottom: '4px',
              color: isActive ? '#A84E78' : '#5C4A5C',
              background: isActive ? 'linear-gradient(135deg, #FDE8F0, #F9C7DB)' : 'transparent',
              fontWeight: isActive ? 600 : 500,
              fontSize: '0.875rem',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              boxShadow: isActive ? '0 2px 12px rgba(168,78,120,0.15)' : 'none',
            })}>
            <Icon size={18} style={{ flexShrink: 0 }} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info + logout */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid #FDE8F0' }}>
        {!collapsed && user && (
          <div style={{ background: '#FFF8F0', borderRadius: '12px', padding: '10px 12px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #C77BA7, #A84E78)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#2D1B2E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#9B8A9B' }}>{user.pregnancyWeek ? `Week ${user.pregnancyWeek}` : 'User'}</div>
            </div>
          </div>
        )}
        <button onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '12px', border: 'none', background: 'none', cursor: 'pointer', color: '#9B8A9B', fontSize: '0.875rem', fontWeight: 500, width: '100%', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#FEE2E2'; e.currentTarget.style.color = '#DC2626'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#9B8A9B'; }}>
          <LogOut size={18} style={{ flexShrink: 0 }} />
          {!collapsed && <span>Logout</span>}
        </button>

        {/* Collapse toggle */}
        <button onClick={() => setCollapsed(!collapsed)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '8px', border: 'none', background: 'none', cursor: 'pointer', color: '#C77BA7', borderRadius: '8px', marginTop: '4px' }}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  );
}
