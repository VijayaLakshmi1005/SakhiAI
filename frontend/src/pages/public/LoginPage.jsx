import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Heart, Sparkles, Shield, AlertCircle, ArrowRight, UserCheck, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');

    // Validation
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const data = await login(email.trim(), password);
      if (data?.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials and try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setLoading(true);
    try {
      const data = await login(demoEmail, demoPassword);
      if (data?.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Demo login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail || !forgotEmail.includes('@')) {
      return;
    }
    setForgotSent(true);
    setTimeout(() => {
      setForgotSent(false);
      setForgotModalOpen(false);
      setForgotEmail('');
    }, 2500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: '#FFF8F0',
      alignItems: 'stretch',
    }}>
      {/* LEFT HALF: Decorative Botanical Panel */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(145deg, #A84E78 0%, #C77BA7 60%, #88A989 100%)',
        padding: '48px 40px',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="hidden lg:flex"
      >
        {/* Background glow effects */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249,199,219,0.3) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(206,230,207,0.25) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
        }} />

        {/* Brand Header */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            }}>
              <Heart size={22} fill="#A84E78" color="#A84E78" />
            </div>
            <div>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: '1.4rem',
                color: '#FFF8F0',
                letterSpacing: '0.5px',
              }}>
                Sakhi Care AI
              </span>
              <div style={{ fontSize: '0.75rem', color: '#FDE8F0', opacity: 0.9, letterSpacing: '1px', textTransform: 'uppercase' }}>
                Maternal Health Companion
              </div>
            </div>
          </Link>
        </div>

        {/* Center Botanical Illustration & Tagline */}
        <div style={{ position: 'relative', zIndex: 2, margin: '32px 0', textAlign: 'center' }}>
          {/* Pregnancy Botanical Flowers SVG */}
          <div style={{ display: 'inline-block', marginBottom: '24px' }}>
            <svg width="240" height="200" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="petalg1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF8F0" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#F9C7DB" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="leafg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4E8D4" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#88A989" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="centerg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCEFD9" />
                  <stop offset="100%" stopColor="#F9C7DB" />
                </linearGradient>
              </defs>

              {/* Gentle curved maternal stems */}
              <path d="M120 180 C110 130 90 90 60 70" stroke="url(#leafg)" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M120 180 C130 130 150 90 180 70" stroke="url(#leafg)" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M120 185 C120 120 120 70 120 40" stroke="url(#leafg)" strokeWidth="4" strokeLinecap="round" />

              {/* Botanical leaves */}
              <path d="M90 140 C70 135 60 115 70 105 C85 110 95 125 90 140 Z" fill="url(#leafg)" />
              <path d="M150 140 C170 135 180 115 170 105 C155 110 145 125 150 140 Z" fill="url(#leafg)" />
              <path d="M100 100 C80 90 80 70 95 70 C110 75 110 90 100 100 Z" fill="url(#leafg)" />
              <path d="M140 100 C160 90 160 70 145 70 C130 75 130 90 140 100 Z" fill="url(#leafg)" />

              {/* Side Flower Left */}
              <circle cx="55" cy="65" r="10" fill="url(#centerg)" />
              <path d="M55 55 C50 45 40 45 45 55 Z" fill="url(#petalg1)" />
              <path d="M65 60 C75 55 75 45 65 52 Z" fill="url(#petalg1)" />
              <path d="M45 68 C35 70 35 80 47 75 Z" fill="url(#petalg1)" />
              <path d="M60 75 C65 85 75 80 67 72 Z" fill="url(#petalg1)" />

              {/* Side Flower Right */}
              <circle cx="185" cy="65" r="10" fill="url(#centerg)" />
              <path d="M185 55 C190 45 200 45 195 55 Z" fill="url(#petalg1)" />
              <path d="M175 60 C165 55 165 45 175 52 Z" fill="url(#petalg1)" />
              <path d="M195 68 C205 70 205 80 193 75 Z" fill="url(#petalg1)" />
              <path d="M180 75 C175 85 165 80 173 72 Z" fill="url(#petalg1)" />

              {/* Main Central Lotus Flower representing Motherhood and Care */}
              <g transform="translate(120, 45)">
                {/* Back petals */}
                <path d="M0 -30 C-20 -20 -30 0 0 10 C30 0 20 -20 0 -30 Z" fill="url(#petalg1)" opacity="0.9" />
                <path d="M-22 -15 C-42 -5 -40 15 -15 20 C-5 12 -12 -5 -22 -15 Z" fill="url(#petalg1)" opacity="0.85" />
                <path d="M22 -15 C42 -5 40 15 15 20 C5 12 12 -5 22 -15 Z" fill="url(#petalg1)" opacity="0.85" />
                {/* Front inner petals */}
                <path d="M-12 -5 C-25 5 -18 22 0 25 C18 22 25 5 12 -5 C0 10 -12 -5 -12 -5 Z" fill="#FFF8F0" />
                {/* Center bud warm glow */}
                <ellipse cx="0" cy="12" rx="10" ry="7" fill="#FCEFD9" />
                <circle cx="0" cy="11" r="4" fill="#A84E78" />
              </g>

              {/* Sparkles */}
              <circle cx="35" cy="40" r="2.5" fill="#FFF8F0" opacity="0.8" />
              <circle cx="205" cy="40" r="3" fill="#FFF8F0" opacity="0.8" />
              <circle cx="120" cy="10" r="2.5" fill="#FFF8F0" opacity="0.9" />
              <circle cx="70" cy="165" r="2" fill="#FFF8F0" opacity="0.6" />
              <circle cx="170" cy="165" r="2" fill="#FFF8F0" opacity="0.6" />
            </svg>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2rem',
            fontWeight: 700,
            lineHeight: 1.25,
            color: '#FFFFFF',
            marginBottom: '12px',
            textShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}>
            Your Companion for a Healthier Pregnancy
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1rem',
            color: '#FDE8F0',
            maxWidth: '440px',
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Trusted, bilingual maternal guidance powered by medically-vetted AI.
            Available 24/7 for you and your baby.
          </p>

          {/* Quick value badges */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '24px',
            flexWrap: 'wrap',
          }}>
            <span style={{
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 500,
              color: '#FFF8F0',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <Sparkles size={14} /> Evidence-Based AI
            </span>
            <span style={{
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 500,
              color: '#FFF8F0',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <Shield size={14} /> 5 Indian Languages
            </span>
          </div>
        </div>

        {/* Testimonial Quote */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          background: 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          borderRadius: '16px',
          padding: '18px 22px',
        }}>
          <p style={{
            fontStyle: 'italic',
            fontSize: '0.9rem',
            color: '#FFF8F0',
            lineHeight: 1.5,
            marginBottom: '8px',
          }}>
            &ldquo;Sakhi gave me the reassurance I needed at 2 AM when no doctor was awake.
            It feels like having a wise, caring elder sister always by your side.&rdquo;
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#FCEFD9' }}>
              — Priya S., 28 (Bangalore, 32nd Week)
            </span>
            <span style={{ fontSize: '0.75rem', color: '#FDE8F0' }}>Verified Mother 🌸</span>
          </div>
        </div>
      </div>

      {/* RIGHT HALF: Login Form Card */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        maxWidth: '100%',
      }}>
        <div style={{
          width: '100%',
          maxWidth: '480px',
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 8px 36px rgba(167, 78, 120, 0.12)',
          border: '1px solid rgba(249, 199, 219, 0.4)',
          padding: '36px 32px',
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
            }}>
              <Heart size={26} color="#A84E78" fill="#A84E78" />
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.85rem',
              fontWeight: 700,
              color: '#2D1B2E',
              marginBottom: '6px',
            }}>
              Welcome back, Mama 🌸
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem',
              color: '#9B8A9B',
            }}>
              Sign in to continue your personalized pregnancy journey
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div style={{
              background: '#FEE2E2',
              border: '1px solid #FCA5A5',
              borderRadius: '12px',
              padding: '12px 16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#DC2626',
              fontSize: '0.875rem',
            }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            {/* Email Field */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{
                display: 'block',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#2D1B2E',
                marginBottom: '6px',
              }}>
                Email Address
              </label>
              <input
                type="email"
                className="sakhi-input"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#A84E78',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    textDecoration: 'none',
                    padding: 0,
                  }}
                >
                  Forgot password?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="sakhi-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  style={{ paddingRight: '44px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#9B8A9B',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px',
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '22px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontSize: '0.85rem',
                color: '#5C4A5C',
                userSelect: 'none',
              }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{
                    accentColor: '#A84E78',
                    width: '16px',
                    height: '16px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                />
                Remember me for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '13px 20px',
                fontSize: '1rem',
                opacity: loading ? 0.75 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: 18,
                    height: 18,
                    border: '2px solid white',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }} />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Sakhi</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            margin: '24px 0 18px',
            color: '#9B8A9B',
            fontSize: '0.78rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            <div style={{ flex: 1, height: '1px', background: '#F0D8E8' }} />
            <span style={{ padding: '0 12px' }}>Quick Demo Login</span>
            <div style={{ flex: 1, height: '1px', background: '#F0D8E8' }} />
          </div>

          {/* Demo Login Buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => handleDemoLogin('vijaya@example.com', 'User@123')}
              disabled={loading}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 14px',
                background: '#FFF8F0',
                border: '1.5px solid #F9C7DB',
                borderRadius: '12px',
                color: '#A84E78',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FDE8F0';
                e.currentTarget.style.borderColor = '#A84E78';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#FFF8F0';
                e.currentTarget.style.borderColor = '#F9C7DB';
              }}
            >
              <UserCheck size={16} />
              <span>Try as Demo User</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('admin@sakhicare.ai', 'Admin@123')}
              disabled={loading}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 14px',
                background: '#FCEFD9',
                border: '1.5px solid #E9D0B4',
                borderRadius: '12px',
                color: '#5C4A5C',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F9E2C6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#FCEFD9';
              }}
            >
              <ShieldAlert size={16} />
              <span>Try as Admin</span>
            </button>
          </div>

          {/* Register Link */}
          <div style={{
            textAlign: 'center',
            marginTop: '24px',
            paddingTop: '18px',
            borderTop: '1px solid #FDE8F0',
            fontSize: '0.88rem',
            color: '#5C4A5C',
          }}>
            New to Sakhi Care?{' '}
            <Link
              to="/register"
              style={{
                color: '#A84E78',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Register here 🌸
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(45, 27, 46, 0.5)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '16px',
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '28px',
            maxWidth: '400px',
            width: '100%',
            boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
          }}>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.3rem',
              fontWeight: 700,
              color: '#2D1B2E',
              marginBottom: '8px',
            }}>
              Reset Your Password
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#5C4A5C', marginBottom: '16px', lineHeight: 1.5 }}>
              Enter your registered email address and we will send you a password recovery link.
            </p>

            {forgotSent ? (
              <div style={{
                background: '#D1FAE5',
                color: '#059669',
                padding: '14px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                textAlign: 'center',
                fontWeight: 500,
              }}>
                ✓ Reset instructions sent! Please check your inbox.
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit}>
                <input
                  type="email"
                  className="sakhi-input"
                  placeholder="your.email@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  style={{ marginBottom: '16px' }}
                  required
                />
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(false)}
                    className="btn-secondary"
                    style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                  >
                    Send Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
