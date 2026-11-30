import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Camera, Send, Share2 } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer style={{ background: '#2D1B2E', color: '#D4B8D4', paddingTop: '48px', paddingBottom: '24px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' }}>
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F9C7DB, #A84E78)' }}>
                <Heart size={16} fill="white" color="white" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#F9C7DB', fontSize: '1.1rem' }}>Sakhi Care AI</span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: '#B8A0B8', marginBottom: '16px' }}>
              AI-powered multilingual maternal healthcare for every mother, in her own language.
            </p>
            <div className="flex gap-3">
              {[Camera, Send, Share2].map((Icon, i) => (
                <button key={i} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(249,199,219,0.15)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F9C7DB', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(249,199,219,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(249,199,219,0.15)'}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: '#F9C7DB', fontWeight: 600, marginBottom: '12px', fontSize: '0.9rem' }}>Platform</h4>
            {['Home', 'About', 'Features', 'How It Works', 'Resources', 'Contact'].map(item => (
              <Link key={item} to={`/${item.toLowerCase().replace(/ /g, '-')}`}
                style={{ display: 'block', color: '#B8A0B8', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#F9C7DB'}
                onMouseLeave={e => e.target.style.color = '#B8A0B8'}>
                {item}
              </Link>
            ))}
          </div>

          {/* Languages */}
          <div>
            <h4 style={{ color: '#F9C7DB', fontWeight: 600, marginBottom: '12px', fontSize: '0.9rem' }}>Languages</h4>
            {['🇮🇳 ಕನ್ನಡ', '🇮🇳 हिन्दी', '🇮🇳 தமிழ்', '🇮🇳 తెలుగు', '🇬🇧 English'].map(lang => (
              <div key={lang} style={{ color: '#B8A0B8', fontSize: '0.85rem', marginBottom: '8px' }}>{lang}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#F9C7DB', fontWeight: 600, marginBottom: '12px', fontSize: '0.9rem' }}>Contact</h4>
            {[
              { Icon: Phone, text: '108 (Emergency)' },
              { Icon: Mail, text: 'support@sakhicare.ai' },
              { Icon: MapPin, text: 'Bangalore, Karnataka, India' },
            ].map(({ Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#B8A0B8', fontSize: '0.85rem', marginBottom: '10px' }}>
                <Icon size={14} style={{ color: '#C77BA7', flexShrink: 0 }} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(249,199,219,0.1)', paddingTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '0.8rem', color: '#8A748A' }}>
            © 2024 Sakhi Care AI. For educational purposes only — not a substitute for medical care.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Privacy Policy', 'Terms of Use', 'Medical Disclaimer'].map(item => (
              <Link key={item} to="#" style={{ fontSize: '0.8rem', color: '#8A748A', textDecoration: 'none' }}>{item}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
