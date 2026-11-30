import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Eye, EyeOff, CheckCircle2, AlertCircle, ArrowRight, Sparkles, Shield, Baby, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LANGUAGES } from '../../context/LanguageContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    language: 'en',
    dueDate: '',
    consent: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({});

  // Real-time calculations
  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: '#E5E7EB' };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 1, label: 'Weak', color: '#EF4444' };
    if (score === 2 || score === 3) return { score: 2, label: 'Medium', color: '#F59E0B' };
    return { score: 3, label: 'Strong', color: '#10B981' };
  };

  const passwordStrength = calculatePasswordStrength(formData.password);
  const passwordsMatch = formData.confirmPassword ? formData.password === formData.confirmPassword : true;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Please enter your full name.';
    if (formData.name.trim().length < 2) return 'Full name must be at least 2 characters long.';
    
    if (!formData.email.trim()) return 'Please enter your email address.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) return 'Please enter a valid email address.';

    if (formData.phone && !/^[0-9+\s-]{10,14}$/.test(formData.phone.trim())) {
      return 'Please enter a valid phone number (10 digits).';
    }

    if (!formData.password) return 'Please create a password.';
    if (formData.password.length < 8) return 'Password must be at least 8 characters long.';

    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match.';
    }

    if (!formData.consent) {
      return 'Please accept the consent for health guidance purposes.';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        language: formData.language,
        phone: formData.phone.trim() || undefined,
        dueDate: formData.dueDate || undefined,
      };

      await register(payload);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please check details and try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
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

        {/* Center Content & Feature Highlights */}
        <div style={{ position: 'relative', zIndex: 2, margin: '24px 0' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.2)',
            padding: '6px 14px',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            color: '#FFF8F0',
            marginBottom: '16px',
          }}>
            <Sparkles size={16} /> Free Maternal Care Assistant
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.1rem',
            fontWeight: 700,
            lineHeight: 1.25,
            color: '#FFFFFF',
            marginBottom: '16px',
            textShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}>
            A Safer, Informed Pregnancy Begins Here 🌸
          </h1>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.95rem',
            color: '#FDE8F0',
            lineHeight: 1.6,
            marginBottom: '28px',
          }}>
            Join thousands of mothers across India who rely on Sakhi Care AI for timely medical insights,
            nutrition advice, and compassionate reassurance in their mother tongue.
          </p>

          {/* Benefits list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { icon: '🌸', title: 'Multilingual Voice & Chat', desc: 'Ask naturally in Kannada, Hindi, Tamil, Telugu, or English' },
              { icon: '🩺', title: 'WHO & MOHFW Aligned Triage', desc: 'Instant symptom categorization with safe red-flag alerts' },
              { icon: '🛡️', title: 'Myth-Busting for Folklore', desc: 'Scientific evidence vs traditional pregnancy claims' },
              { icon: '📅', title: 'Weekly Baby Growth Milestones', desc: 'Track week-by-week development and clinical checks' },
            ].map((item, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(10px)',
                borderRadius: '14px',
                padding: '12px 16px',
                border: '1px solid rgba(255,255,255,0.15)',
              }}>
                <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#FFF8F0' }}>{item.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#FDE8F0', opacity: 0.9 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Confidentiality Assurance */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(0,0,0,0.12)',
          borderRadius: '14px',
          padding: '12px 18px',
          fontSize: '0.82rem',
          color: '#FFF8F0',
        }}>
          <Shield size={20} color="#FCEFD9" style={{ flexShrink: 0 }} />
          <span>Your maternal health data is encrypted and kept strictly confidential.</span>
        </div>
      </div>

      {/* RIGHT HALF: Registration Form Card */}
      <div style={{
        flex: 1.1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        overflowY: 'auto',
      }}>
        <div style={{
          width: '100%',
          maxWidth: '540px',
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 8px 36px rgba(167, 78, 120, 0.12)',
          border: '1px solid rgba(249, 199, 219, 0.4)',
          padding: '36px 32px',
          margin: 'auto 0',
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
            }}>
              <Baby size={28} color="#A84E78" />
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.85rem',
              fontWeight: 700,
              color: '#2D1B2E',
              marginBottom: '4px',
            }}>
              Join the Sakhi Family 🌸
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem',
              color: '#9B8A9B',
            }}>
              Create your free maternal care account
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div style={{
              background: '#FEE2E2',
              border: '1px solid #FCA5A5',
              borderRadius: '12px',
              padding: '12px 16px',
              marginBottom: '18px',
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
            {/* Full Name */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#2D1B2E',
                marginBottom: '5px',
              }}>
                Full Name <span style={{ color: '#DC2626' }}>*</span>
              </label>
              <input
                type="text"
                name="name"
                className="sakhi-input"
                placeholder="e.g. Vijaya Lakshmi"
                value={formData.name}
                onChange={handleChange}
                onBlur={() => handleBlur('name')}
                required
              />
              {touched.name && !formData.name.trim() && (
                <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '4px' }}>
                  Name is required
                </div>
              )}
            </div>

            {/* Email & Phone in 2 cols */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '16px' }}>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  marginBottom: '5px',
                }}>
                  Email Address <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className="sakhi-input"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur('email')}
                  required
                />
                {touched.email && !formData.email.trim() && (
                  <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '4px' }}>
                    Email is required
                  </div>
                )}
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  marginBottom: '5px',
                }}>
                  Phone Number <span style={{ color: '#9B8A9B', fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  className="sakhi-input"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password & Confirm Password in 2 cols */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '12px' }}>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  marginBottom: '5px',
                }}>
                  Password <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="sakhi-input"
                    placeholder="Min 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={() => handleBlur('password')}
                    style={{ paddingRight: '40px' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#9B8A9B',
                      cursor: 'pointer',
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  marginBottom: '5px',
                }}>
                  Confirm Password <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    className="sakhi-input"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={() => handleBlur('confirmPassword')}
                    style={{ paddingRight: '40px' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#9B8A9B',
                      cursor: 'pointer',
                    }}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Password strength and match indicator */}
            {formData.password && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#5C4A5C' }}>
                    Strength: <strong style={{ color: passwordStrength.color }}>{passwordStrength.label}</strong>
                  </span>
                  {formData.confirmPassword && (
                    <span style={{
                      fontSize: '0.75rem',
                      color: passwordsMatch ? '#10B981' : '#EF4444',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}>
                      {passwordsMatch ? '✓ Passwords match' : '✕ Passwords do not match'}
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '4px', height: '4px', width: '100%' }}>
                  <div style={{ flex: 1, borderRadius: '2px', background: passwordStrength.score >= 1 ? passwordStrength.color : '#E5E7EB' }} />
                  <div style={{ flex: 1, borderRadius: '2px', background: passwordStrength.score >= 2 ? passwordStrength.color : '#E5E7EB' }} />
                  <div style={{ flex: 1, borderRadius: '2px', background: passwordStrength.score >= 3 ? passwordStrength.color : '#E5E7EB' }} />
                </div>
              </div>
            )}

            {/* Language & Due Date in 2 cols */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '18px' }}>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  marginBottom: '5px',
                }}>
                  Preferred Language
                </label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="sakhi-input"
                  style={{ cursor: 'pointer' }}
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.name} ({l.nativeName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  marginBottom: '5px',
                }}>
                  Estimated Due Date <span style={{ color: '#9B8A9B', fontWeight: 400 }}>(optional)</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="date"
                    name="dueDate"
                    className="sakhi-input"
                    value={formData.dueDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
            </div>

            {/* Consent Checkbox */}
            <div style={{
              background: '#FFF8F0',
              border: '1px solid #F9C7DB',
              borderRadius: '12px',
              padding: '12px 14px',
              marginBottom: '22px',
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                cursor: 'pointer',
                fontSize: '0.82rem',
                color: '#5C4A5C',
                lineHeight: 1.45,
                userSelect: 'none',
              }}>
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  style={{
                    accentColor: '#A84E78',
                    width: '18px',
                    height: '18px',
                    borderRadius: '4px',
                    marginTop: '2px',
                    flexShrink: 0,
                    cursor: 'pointer',
                  }}
                  required
                />
                <span>
                  I consent to the collection and processing of my health-related queries for maternal health
                  guidance in accordance with the{' '}
                  <span style={{ color: '#A84E78', fontWeight: 600 }}>Privacy Policy</span>. Sakhi does not replace a doctor.
                </span>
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
                  <span>Creating your account...</span>
                </>
              ) : (
                <>
                  <span>Complete Registration 🌸</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div style={{
            textAlign: 'center',
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid #FDE8F0',
            fontSize: '0.88rem',
            color: '#5C4A5C',
          }}>
            Already have an account?{' '}
            <Link
              to="/login"
              style={{
                color: '#A84E78',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Sign In here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
