import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Baby, Calendar, FileText, ChevronRight, Lightbulb, Heart, AlertCircle } from 'lucide-react';
import UserSidebar from '../../components/layout/UserSidebar';
import UserBottomNav from '../../components/layout/UserBottomNav';
import { useAuth } from '../../context/AuthContext';

const TRIMESTERS = [
  { name: 'First Trimester', weeks: '1–13', color: '#F9C7DB', desc: 'Your baby\'s major organs are forming. Focus on folic acid, rest, and managing morning sickness.' },
  { name: 'Second Trimester', weeks: '14–27', color: '#C77BA7', desc: 'Often called the "golden trimester". Energy returns, baby begins to move. Iron-rich foods are key.' },
  { name: 'Third Trimester', weeks: '28–40', color: '#A84E78', desc: 'Baby is growing rapidly. Prepare for birth, attend antenatal classes, monitor movements daily.' },
];

const DAILY_TIPS = [
  { title: 'Iron-Rich Foods', text: 'Include iron-rich foods like leafy greens, lentils and dates in your diet. Pair with vitamin C for better absorption.' },
  { title: 'Stay Hydrated', text: 'Drink 8–10 glasses of water daily. Proper hydration prevents UTIs and supports amniotic fluid levels.' },
  { title: 'Gentle Movement', text: 'A 20-minute walk each day improves circulation, mood and can ease back pain. Always consult your doctor first.' },
  { title: 'Rest & Sleep', text: 'Sleep on your left side after 20 weeks to improve blood flow to your baby. Use a pillow between your knees.' },
  { title: 'Antenatal Visits', text: 'Never skip scheduled checkups. Regular monitoring catches complications early. Bring a list of questions each time.' },
  { title: 'Folic Acid', text: 'Continue folic acid supplements throughout pregnancy. It supports your baby\'s brain and spinal cord development.' },
  { title: 'Kick Counts', text: 'From week 28, count fetal movements daily. Contact your doctor if you notice fewer than 10 kicks in 2 hours.' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const week = user?.pregnancyWeek || 24;
  const trimesterIdx = week <= 13 ? 0 : week <= 27 ? 1 : 2;
  const trimester = TRIMESTERS[trimesterIdx];
  const progress = Math.min((week / 40) * 100, 100);
  const todayTip = DAILY_TIPS[new Date().getDay() % DAILY_TIPS.length];

  const quickActions = [
    { icon: '🎙️', label: 'Ask Sakhi', sub: '(Voice / Chat)', to: '/dashboard/ai-assistant', color: '#FDE8F0', iconColor: '#A84E78' },
    { icon: '🩺', label: 'Check Symptoms', sub: '', to: '/dashboard/symptoms', color: '#FFF0F5', iconColor: '#C77BA7' },
    { icon: '🛡️', label: 'Verify a Health Claim', sub: '', to: '/dashboard/misinfo', color: '#F0FFF4', iconColor: '#059669' },
    { icon: '📚', label: 'Explore Resources', sub: '', to: '/dashboard/resources', color: '#FFF8F0', iconColor: '#88A989' },
  ];

  const recentChats = [
    { title: 'Nutrition during second trimester', time: '2h ago', lang: 'English', preview: 'What foods should I eat...' },
    { title: 'ಎರಡನೇ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ವ್ಯಾಯಾಮ', time: '1d ago', lang: 'ಕನ್ನಡ', preview: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಯಾವ ವ್ಯಾಯಾಮ...' },
    { title: 'Iron supplement timing', time: '2d ago', lang: 'English', preview: 'When is the best time to take...' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar - hidden on mobile */}
      <div className="hidden md:flex" style={{ display: 'flex' }}>
        <UserSidebar />
      </div>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '0 0 80px 0' }}>
        {/* Header */}
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10 }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>
              Welcome, {user?.name?.split(' ')[0] || 'Mama'}! 👋
            </h1>
            <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>Your pregnancy companion, always with you.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #C77BA7, #A84E78)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}
              onClick={() => navigate('/dashboard/profile')}>
              {(user?.name || 'U').charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        <div style={{ padding: '24px 32px', maxWidth: 1100, margin: '0 auto' }}>
          {/* Top Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 24 }}>
            {/* Pregnancy Week Card */}
            <div style={{ background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)', borderRadius: 20, padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, background: 'white', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Baby size={24} style={{ color: '#A84E78' }} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#A84E78', fontWeight: 700, lineHeight: 1 }}>Week {week}</div>
                  <div style={{ fontSize: '0.8rem', color: '#C77BA7', fontWeight: 600 }}>{trimester.name.split(' ')[0]} {trimester.name.split(' ')[1]}</div>
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.5)', borderRadius: 999, height: 8, marginBottom: 8 }}>
                <div style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #C77BA7, #A84E78)', height: '100%', borderRadius: 999, transition: 'width 0.5s' }} />
              </div>
              <div style={{ fontSize: '0.75rem', color: '#5C4A5C', marginBottom: 16 }}>{week} of 40 weeks</div>
              <button onClick={() => navigate('/dashboard/my-pregnancy')} className="btn-primary" style={{ fontSize: '0.82rem', padding: '8px 18px' }}>
                View Guidance <ChevronRight size={14} />
              </button>
            </div>

            {/* Current Stage */}
            <div style={{ background: 'white', borderRadius: 20, padding: 24, boxShadow: '0 4px 20px rgba(167,78,120,0.08)' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', fontSize: '1.1rem', marginBottom: 10 }}>Your Current Stage</h3>
              <div style={{ background: trimester.color + '33', borderRadius: 10, padding: '10px 14px', marginBottom: 14 }}>
                <span style={{ fontWeight: 700, color: '#A84E78', fontSize: '0.85rem' }}>{trimester.name} · Weeks {trimester.weeks}</span>
              </div>
              <p style={{ color: '#5C4A5C', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: 16 }}>{trimester.desc}</p>
              <button onClick={() => navigate('/dashboard/my-pregnancy')} style={{ background: 'none', border: 'none', color: '#A84E78', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', padding: 0, fontFamily: "'Inter', sans-serif", display: 'flex', alignItems: 'center', gap: 4 }}>
                View Guidance <ChevronRight size={14} />
              </button>
            </div>

            {/* Daily Tip */}
            <div style={{ background: 'linear-gradient(135deg, #FCEFD9, #FFF8F0)', borderRadius: 20, padding: 24, border: '1px solid rgba(249,199,219,0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Lightbulb size={20} style={{ color: '#D97706' }} />
                <span style={{ fontWeight: 700, color: '#D97706', fontSize: '0.85rem' }}>Daily Tip 💡</span>
              </div>
              <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 8, fontSize: '1rem' }}>{todayTip.title}</h4>
              <p style={{ color: '#5C4A5C', fontSize: '0.85rem', lineHeight: 1.6 }}>{todayTip.text}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', fontSize: '1.3rem', marginBottom: 16 }}>Quick Actions</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
              {quickActions.map(action => (
                <button key={action.to} onClick={() => navigate(action.to)}
                  style={{ background: action.color, borderRadius: 16, padding: 20, border: '1px solid rgba(249,199,219,0.3)', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s', fontFamily: "'Inter', sans-serif' " }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>{action.icon}</div>
                  <div style={{ fontWeight: 700, color: '#2D1B2E', fontSize: '0.9rem' }}>{action.label}</div>
                  {action.sub && <div style={{ color: '#9B8A9B', fontSize: '0.75rem' }}>{action.sub}</div>}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Conversations */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', fontSize: '1.3rem' }}>Recent Conversations</h2>
              <button onClick={() => navigate('/dashboard/chat-history')} style={{ background: 'none', border: 'none', color: '#A84E78', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', fontFamily: "'Inter', sans-serif" }}>
                View All <ChevronRight size={14} style={{ verticalAlign: 'middle' }} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentChats.map((chat, i) => (
                <div key={i} onClick={() => navigate('/dashboard/ai-assistant')} style={{ background: 'white', borderRadius: 14, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', border: '1px solid rgba(249,199,219,0.2)', boxShadow: '0 2px 10px rgba(167,78,120,0.06)', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(167,78,120,0.14)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 10px rgba(167,78,120,0.06)'}>
                  <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Heart size={16} style={{ color: '#A84E78' }} />
                  </div>
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.title}</div>
                    <div style={{ color: '#9B8A9B', fontSize: '0.775rem' }}>{chat.preview}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ background: '#FDE8F0', color: '#C77BA7', borderRadius: 999, padding: '2px 8px', fontSize: '0.68rem', fontWeight: 600, marginBottom: 4 }}>{chat.lang}</div>
                    <div style={{ color: '#9B8A9B', fontSize: '0.72rem' }}>{chat.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div style={{ display: 'none' }} className="md:hidden">
        <UserBottomNav />
      </div>
      <UserBottomNav />
    </div>
  );
}
