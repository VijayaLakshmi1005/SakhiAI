import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Mic, Activity, BookOpen, User } from 'lucide-react';

const NAV = [
  { icon: LayoutDashboard, to: '/dashboard', label: 'Home' },
  { icon: Mic, to: '/dashboard/ai-assistant', label: 'Sakhi' },
  { icon: Activity, to: '/dashboard/symptoms', label: 'Symptoms' },
  { icon: BookOpen, to: '/dashboard/resources', label: 'Resources' },
  { icon: User, to: '/dashboard/profile', label: 'Profile' },
];

export default function UserBottomNav() {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
      background: 'white',
      borderTop: '1px solid rgba(249,199,219,0.4)',
      display: 'flex',
      boxShadow: '0 -4px 20px rgba(167,78,120,0.1)',
    }} className="md:hidden">
      {NAV.map(({ icon: Icon, to, label }) => (
        <NavLink key={to} to={to} end={to === '/dashboard'}
          style={({ isActive }) => ({
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px 4px',
            textDecoration: 'none',
            color: isActive ? '#A84E78' : '#9B8A9B',
            fontSize: '0.65rem',
            fontWeight: isActive ? 600 : 500,
            gap: '3px',
            background: 'transparent',
            transition: 'all 0.2s',
          })}>
          <Icon size={20} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
