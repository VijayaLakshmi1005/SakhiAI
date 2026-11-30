import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LANGUAGES } from '../../context/LanguageContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export default function PublicNavbar() {
  const { isAuthenticated, user } = useAuth();
  const { lang, changeLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav style={{ background: 'rgba(255,248,240,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(249,199,219,0.3)' }}
      className="sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" style={{ textDecoration: 'none' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F9C7DB, #A84E78)' }}>
              <Heart size={16} fill="white" color="white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#A84E78', fontSize: '1.15rem' }}>
              Sakhi Care AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to}
                style={{
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: location.pathname === link.to ? 600 : 500,
                  color: location.pathname === link.to ? '#A84E78' : '#5C4A5C',
                  transition: 'color 0.2s',
                }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <select
              value={lang}
              onChange={e => changeLang(e.target.value)}
              style={{ border: '1px solid #F0D8E8', borderRadius: '20px', padding: '4px 10px', fontSize: '0.8rem', background: 'white', color: '#5C4A5C', cursor: 'pointer', outline: 'none' }}>
              {LANGUAGES.map(l => (
                <option key={l.code} value={l.code}>{l.flag} {l.nativeName}</option>
              ))}
            </select>

            {isAuthenticated ? (
              <button onClick={() => navigate(user?.role === 'admin' ? '/admin' : '/dashboard')}
                className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                Dashboard
              </button>
            ) : (
              <>
                <Link to="/login" style={{ textDecoration: 'none', color: '#A84E78', fontWeight: 600, fontSize: '0.9rem' }}>
                  Login
                </Link>
                <Link to="/register" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem', textDecoration: 'none' }}>
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#A84E78' }}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'white', borderTop: '1px solid #F0D8E8', padding: '16px' }}>
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
              style={{ display: 'block', padding: '10px 0', textDecoration: 'none', color: '#5C4A5C', fontWeight: 500, borderBottom: '1px solid #FDE8F0' }}>
              {link.label}
            </Link>
          ))}
          <div style={{ marginTop: '12px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
            {isAuthenticated ? (
              <button onClick={() => { navigate(user?.role === 'admin' ? '/admin' : '/dashboard'); setMenuOpen(false); }} className="btn-primary">
                Dashboard
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary" style={{ textAlign: 'center', textDecoration: 'none' }}>Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none' }}>Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
