import { useState } from 'react';
import { Phone, Mail, MapPin, AlertTriangle, Send, CheckCircle } from 'lucide-react';
import axios from 'axios';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', type: 'general', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) e.email = 'Valid email required';
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await axios.post('/api/feedback', form);
    } catch {}
    setLoading(false);
    setSubmitted(true);
  };

  const field = (label, name, type = 'text', placeholder = '') => (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>{label}</label>
      <input type={type} value={form[name]} onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))}
        placeholder={placeholder} className="sakhi-input"
        style={{ borderColor: errors[name] ? '#DC2626' : undefined }} />
      {errors[name] && <p style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: 4 }}>{errors[name]}</p>}
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <PublicNavbar />

      {/* Emergency Banner */}
      <div style={{ background: 'linear-gradient(135deg, #DC2626, #B91C1C)', color: 'white', padding: '14px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <AlertTriangle size={18} />
          <strong>Obstetric Emergency? Call 108 immediately — do not wait for a reply.</strong>
          <a href="tel:108" style={{ background: 'white', color: '#DC2626', borderRadius: 999, padding: '4px 14px', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none', marginLeft: 8 }}>Call 108</a>
        </div>
      </div>

      {/* Hero */}
      <section style={{ padding: '64px 24px 48px', textAlign: 'center', background: 'linear-gradient(135deg, #FFF8F0, #FDE8F0)' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#2D1B2E', marginBottom: 12 }}>
          Get in <span style={{ color: '#A84E78' }}>Touch</span>
        </h1>
        <p style={{ color: '#5C4A5C', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
          Questions, feedback, or partnership enquiries — we'd love to hear from you.
        </p>
      </section>

      <section style={{ padding: '0 24px 64px', maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
        {/* Contact Info */}
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', marginBottom: 24 }}>Contact Information</h2>
          {[
            { Icon: Phone, label: 'Emergency Helpline', value: '108 (Free, 24/7)', href: 'tel:108' },
            { Icon: Mail, label: 'Email Support', value: 'support@sakhicare.ai', href: 'mailto:support@sakhicare.ai' },
            { Icon: MapPin, label: 'Head Office', value: 'Bangalore, Karnataka, India', href: null },
          ].map(({ Icon, label, value, href }) => (
            <div key={label} style={{ display: 'flex', gap: 16, padding: '16px 0', borderBottom: '1px solid #FDE8F0' }}>
              <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={20} style={{ color: '#A84E78' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: '#9B8A9B', fontWeight: 600 }}>{label}</div>
                {href ? (
                  <a href={href} style={{ color: '#2D1B2E', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}>{value}</a>
                ) : (
                  <div style={{ color: '#2D1B2E', fontWeight: 600, fontSize: '0.95rem' }}>{value}</div>
                )}
              </div>
            </div>
          ))}

          {/* Medical Disclaimer */}
          <div style={{ marginTop: 24, background: '#FCEFD9', borderRadius: 12, padding: 16, border: '1px solid #F9C7DB' }}>
            <p style={{ fontSize: '0.8rem', color: '#5C4A5C', lineHeight: 1.6, margin: 0 }}>
              <strong>⚕️ Medical Disclaimer:</strong> Sakhi Care AI provides educational health information only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical decisions.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: '0 4px 32px rgba(167,78,120,0.10)' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <CheckCircle size={56} style={{ color: '#059669', marginBottom: 16 }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 8 }}>Message Sent!</h3>
              <p style={{ color: '#5C4A5C', marginBottom: 20 }}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ fontSize: '0.9rem' }}>Send Another Message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#2D1B2E', marginBottom: 20 }}>Send a Message</h2>
              {field('Your Name', 'name', 'text', 'Vijaya Lakshmi')}
              {field('Email Address', 'email', 'email', 'you@example.com')}
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>Topic</label>
                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                  style={{ width: '100%', padding: '12px 16px', border: '2px solid #F0D8E8', borderRadius: 12, fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', color: '#2D1B2E', background: 'white', outline: 'none', cursor: 'pointer' }}>
                  <option value="general">General Enquiry</option>
                  <option value="feature">Feature Request</option>
                  <option value="bug">Report an Issue</option>
                  <option value="praise">Share Feedback</option>
                  <option value="complaint">Complaint</option>
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#5C4A5C', marginBottom: 6 }}>Message</label>
                <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  rows={5} placeholder="Tell us how we can help..."
                  style={{ width: '100%', padding: '12px 16px', border: `2px solid ${errors.message ? '#DC2626' : '#F0D8E8'}`, borderRadius: 12, fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', color: '#2D1B2E', resize: 'vertical', outline: 'none' }} />
                {errors.message && <p style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: 4 }}>{errors.message}</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
              </button>
            </form>
          )}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
