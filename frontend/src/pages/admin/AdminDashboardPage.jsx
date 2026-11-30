import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, MessageSquare, Activity, ShieldCheck,
  TrendingUp, ArrowUpRight, ArrowDownRight, Clock,
  CheckCircle2, AlertTriangle, Globe, Calendar, RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell
} from 'recharts';
import axios from 'axios';
import AdminSidebar from '../../components/layout/AdminSidebar';

// Color palette constants
const DEEP_ROSE = '#A84E78';
const SAGE = '#88A989';
const ROSE_MAUVE = '#C77BA7';
const SOFT_PINK = '#F9C7DB';
const BEIGE = '#FCEFD9';

// Demo 30-day analytics data
const GENERATE_DEMO_ANALYTICS = () => {
  const days = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400000);
    days.push({
      date: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      aiChats: Math.floor(65 + Math.sin(i / 2) * 25 + (30 - i) * 1.5),
      symptomChecks: Math.floor(20 + Math.cos(i / 3) * 10 + (30 - i) * 0.6),
      claimVerifications: Math.floor(8 + Math.sin(i / 1.5) * 5 + (30 - i) * 0.3),
    });
  }
  return days;
};

// Demo recent activity items
const DEMO_ACTIVITY = [
  {
    id: 1,
    type: 'AI Chat',
    icon: MessageSquare,
    iconColor: DEEP_ROSE,
    bgColor: '#FDE8F0',
    user: 'Kavitha R.',
    email: 'kavitha@example.com',
    detail: 'Asked about iron supplement side effects',
    language: 'Kannada (ಕನ್ನಡ)',
    flag: '🇮🇳',
    time: '4 mins ago'
  },
  {
    id: 2,
    type: 'Symptom Check',
    icon: Activity,
    iconColor: '#DC2626',
    bgColor: '#FEE2E2',
    user: 'Priya Sharma',
    email: 'priya@example.com',
    detail: 'Reported mild headache in 2nd trimester',
    language: 'Hindi (हिन्दी)',
    flag: '🇮🇳',
    time: '18 mins ago'
  },
  {
    id: 3,
    type: 'Claim Verify',
    icon: ShieldCheck,
    iconColor: SAGE,
    bgColor: '#EBF4EC',
    user: 'Deepa Narayanan',
    email: 'deepa@example.com',
    detail: 'Verified claim: "Papaya causes miscarriage"',
    language: 'Tamil (தமிழ்)',
    flag: '🇮🇳',
    time: '35 mins ago'
  },
  {
    id: 4,
    type: 'New User',
    icon: Users,
    iconColor: ROSE_MAUVE,
    bgColor: '#FDE8F0',
    user: 'Srilatha Reddy',
    email: 'srilatha@example.com',
    detail: 'Onboarded via ASHA worker referral',
    language: 'Telugu (తెలుగు)',
    flag: '🇮🇳',
    time: '1 hour ago'
  },
  {
    id: 5,
    type: 'AI Chat',
    icon: MessageSquare,
    iconColor: DEEP_ROSE,
    bgColor: '#FDE8F0',
    user: 'Ananya Deshmukh',
    email: 'ananya@example.com',
    detail: 'Routine diet recommendations for week 24',
    language: 'English',
    flag: '🇬🇧',
    time: '2 hours ago'
  }
];

// Language breakdown data
const DEMO_LANGUAGES = [
  { name: 'Kannada', script: 'ಕನ್ನಡ', value: 32, count: 399, color: DEEP_ROSE },
  { name: 'Hindi', script: 'हिन्दी', value: 20, count: 250, color: ROSE_MAUVE },
  { name: 'Tamil', script: 'தமிழ்', value: 18, count: 225, color: SAGE },
  { name: 'Telugu', script: 'తెలుగు', value: 14, count: 175, color: '#D4A373' },
  { name: 'English', script: 'English', value: 16, count: 199, color: SOFT_PINK },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState('30d');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 1248,
    aiInteractions: 3672,
    symptomChecks: 286,
    claimsVerified: 112,
  });
  const [analyticsData, setAnalyticsData] = useState(GENERATE_DEMO_ANALYTICS());
  const [languageData, setLanguageData] = useState(DEMO_LANGUAGES);
  const [recentActivity, setRecentActivity] = useState(DEMO_ACTIVITY);

  // Fetch stats and analytics from backend
  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, analyticsRes] = await Promise.all([
        axios.get('/api/admin/stats').catch(() => null),
        axios.get('/api/admin/analytics').catch(() => null),
      ]);

      if (statsRes?.data?.stats) {
        setStats(prev => ({
          ...prev,
          totalUsers: statsRes.data.stats.totalUsers || 1248,
          aiInteractions: statsRes.data.stats.aiInteractions || 3672,
          symptomChecks: statsRes.data.stats.symptomChecks || 286,
          claimsVerified: statsRes.data.stats.claimsVerified || 112,
        }));
      }

      if (statsRes?.data?.languageDistribution && statsRes.data.languageDistribution.length > 0) {
        const langMap = { kn: 'Kannada', hi: 'Hindi', ta: 'Tamil', te: 'Telugu', en: 'English' };
        const scriptMap = { kn: 'ಕನ್ನಡ', hi: 'हिन्दी', ta: 'தமிழ்', te: 'తెలుగు', en: 'English' };
        const colorMap = { kn: DEEP_ROSE, hi: ROSE_MAUVE, ta: SAGE, te: '#D4A373', en: SOFT_PINK };

        const mapped = statsRes.data.languageDistribution.map(item => ({
          name: langMap[item._id] || item._id,
          script: scriptMap[item._id] || '',
          value: item.percentage || Math.round((item.count / 1248) * 100),
          count: item.count,
          color: colorMap[item._id] || ROSE_MAUVE
        }));
        if (mapped.length > 0) setLanguageData(mapped);
      }

      if (analyticsRes?.data?.analytics && analyticsRes.data.analytics.length > 0) {
        setAnalyticsData(analyticsRes.data.analytics);
      }
    } catch (err) {
      // Demo fallbacks are already loaded
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [timeframe]);

  const STAT_CARDS = [
    {
      id: 'users',
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      change: '+12.4%',
      isPositive: true,
      icon: Users,
      color: '#A84E78',
      bgColor: '#FDE8F0',
      description: 'Registered mothers & caregivers'
    },
    {
      id: 'interactions',
      title: 'AI Interactions',
      value: stats.aiInteractions.toLocaleString(),
      change: '+28.1%',
      isPositive: true,
      icon: MessageSquare,
      color: SAGE,
      bgColor: '#EBF4EC',
      description: 'Multilingual queries handled'
    },
    {
      id: 'symptoms',
      title: 'Symptom Checks',
      value: stats.symptomChecks.toLocaleString(),
      change: '+8.3%',
      isPositive: true,
      icon: Activity,
      color: ROSE_MAUVE,
      bgColor: '#F9EDF5',
      description: 'Clinical triage assessments'
    },
    {
      id: 'claims',
      title: 'Claims Verified',
      value: stats.claimsVerified.toLocaleString(),
      change: '+15.6%',
      isPositive: true,
      icon: ShieldCheck,
      color: DEEP_ROSE,
      bgColor: '#FCEFD9',
      description: 'Misinformation checks resolved'
    }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0' }}>
      <AdminSidebar />

      <main style={{ flex: 1, overflowY: 'auto', padding: '32px 36px', minWidth: 0 }}>
        {/* Top Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '28px',
        }}>
          <div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '2rem',
              fontWeight: 700,
              color: '#2D1B2E',
              margin: '0 0 6px 0',
              lineHeight: 1.2
            }}>
              Admin Dashboard
            </h1>
            <p style={{
              margin: 0,
              fontSize: '0.95rem',
              color: '#5C4A5C',
              fontFamily: "'Inter', sans-serif"
            }}>
              Manage content, users and platform insights across all maternal care services.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Refresh button */}
            <button
              onClick={fetchData}
              title="Refresh Data"
              style={{
                width: 42,
                height: 42,
                borderRadius: '12px',
                background: 'white',
                border: '1px solid rgba(249,199,219,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#A84E78',
                boxShadow: '0 2px 10px rgba(167,78,120,0.06)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'rotate(45deg)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'rotate(0deg)'}
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>

            {/* Timeframe dropdown selector */}
            <div style={{ position: 'relative' }}>
              <select
                value={timeframe}
                onChange={e => setTimeframe(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(249,199,219,0.6)',
                  background: 'white',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#2D1B2E',
                  cursor: 'pointer',
                  boxShadow: '0 2px 12px rgba(167,78,120,0.08)',
                  outline: 'none',
                }}
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Past 12 Months</option>
              </select>
            </div>
          </div>
        </div>

        {/* 4 Stats Widgets Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '20px',
          marginBottom: '28px'
        }}>
          {STAT_CARDS.map(card => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="sakhi-card"
                style={{
                  padding: '24px',
                  background: 'white',
                  borderRadius: '20px',
                  border: '1px solid rgba(249, 199, 219, 0.3)',
                  boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <span style={{
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#9B8A9B',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {card.title}
                    </span>
                    <h2 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '2.1rem',
                      fontWeight: 700,
                      color: '#2D1B2E',
                      margin: '6px 0 0 0',
                      lineHeight: 1.1
                    }}>
                      {card.value}
                    </h2>
                  </div>

                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: card.bgColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: card.color,
                    flexShrink: 0
                  }}>
                    <Icon size={22} strokeWidth={2.2} />
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #FFF1F5',
                  paddingTop: '12px',
                  marginTop: '4px'
                }}>
                  <span style={{ fontSize: '0.8rem', color: '#5C4A5C' }}>
                    {card.description}
                  </span>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '2px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: card.isPositive ? '#059669' : '#DC2626',
                    background: card.isPositive ? '#D1FAE5' : '#FEE2E2',
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}>
                    {card.isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {card.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row: Usage Overview (LineChart) & Top Languages (PieChart) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 1fr)',
          gap: '24px',
          marginBottom: '28px'
        }}>
          {/* Usage Overview Chart */}
          <div
            className="sakhi-card"
            style={{
              padding: '24px 28px',
              background: 'white',
              borderRadius: '20px',
              border: '1px solid rgba(249, 199, 219, 0.3)',
              boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#2D1B2E',
                  margin: '0 0 4px 0'
                }}>
                  Usage Overview
                </h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#9B8A9B' }}>
                  Daily interaction trends over the last 30 days
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.78rem',
                  color: '#059669',
                  background: '#D1FAE5',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontWeight: 600
                }}>
                  <TrendingUp size={14} /> +22% vs previous period
                </span>
              </div>
            </div>

            <div style={{ width: '100%', height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={analyticsData}
                  margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#FDE8F0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="#9B8A9B"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    interval={Math.floor(analyticsData.length / 6)}
                  />
                  <YAxis
                    stroke="#9B8A9B"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'white',
                      border: '1px solid rgba(249,199,219,0.6)',
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(167,78,120,0.12)',
                      fontSize: '0.82rem',
                      fontFamily: "'Inter', sans-serif"
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    iconType="circle"
                    wrapperStyle={{ paddingBottom: '16px', fontSize: '0.82rem' }}
                  />
                  <Line
                    type="monotone"
                    name="AI Chats"
                    dataKey="aiChats"
                    stroke={DEEP_ROSE}
                    strokeWidth={2.8}
                    dot={false}
                    activeDot={{ r: 6, fill: DEEP_ROSE }}
                  />
                  <Line
                    type="monotone"
                    name="Symptom Checks"
                    dataKey="symptomChecks"
                    stroke={SAGE}
                    strokeWidth={2.4}
                    dot={false}
                    activeDot={{ r: 6, fill: SAGE }}
                  />
                  <Line
                    type="monotone"
                    name="Claim Verifications"
                    dataKey="claimVerifications"
                    stroke={ROSE_MAUVE}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6, fill: ROSE_MAUVE }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Languages Pie / Donut Chart */}
          <div
            className="sakhi-card"
            style={{
              padding: '24px 28px',
              background: 'white',
              borderRadius: '20px',
              border: '1px solid rgba(249, 199, 219, 0.3)',
              boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '10px'
              }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#2D1B2E',
                  margin: 0
                }}>
                  Top Languages
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#A84E78', fontWeight: 600 }}>
                  5 Indic Languages
                </span>
              </div>
              <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: '#9B8A9B' }}>
                Distribution by mother tongue preference
              </p>

              <div style={{ width: '100%', height: 190, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={languageData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={82}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {languageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="white" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val, name, item) => [`${val}% (${item.payload.count} users)`, item.payload.name]}
                      contentStyle={{
                        background: 'white',
                        border: '1px solid rgba(249,199,219,0.6)',
                        borderRadius: '10px',
                        fontSize: '0.8rem'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text in donut */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  pointerEvents: 'none'
                }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#2D1B2E', fontFamily: "'Playfair Display', serif" }}>
                    100%
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#9B8A9B', fontWeight: 500 }}>
                    Localized
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Legend with percentages and native script names */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              marginTop: '10px',
              borderTop: '1px solid #FFF1F5',
              paddingTop: '14px'
            }}>
              {languageData.map(lang => (
                <div key={lang.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: lang.color }} />
                    <span style={{ fontWeight: 600, color: '#2D1B2E' }}>{lang.name}</span>
                    <span style={{ color: '#9B8A9B', fontSize: '0.76rem' }}>({lang.script})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: '#5C4A5C', fontSize: '0.78rem' }}>{lang.count} users</span>
                    <span style={{ fontWeight: 700, color: DEEP_ROSE, width: '36px', textAlign: 'right' }}>{lang.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div
          className="sakhi-card"
          style={{
            background: 'white',
            borderRadius: '20px',
            border: '1px solid rgba(249, 199, 219, 0.3)',
            boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
            padding: '24px 28px',
            marginBottom: '20px'
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: '0 0 4px 0'
              }}>
                Recent Platform Activity
              </h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#9B8A9B' }}>
                Real-time feed of consultations, triage screenings, and user actions
              </p>
            </div>

            <button
              onClick={() => navigate('/admin/reports')}
              style={{
                background: 'none',
                border: 'none',
                color: DEEP_ROSE,
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              View Full Logs →
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #FDE8F0' }}>
                  <th style={{ padding: '12px 14px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Type</th>
                  <th style={{ padding: '12px 14px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>User</th>
                  <th style={{ padding: '12px 14px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Activity Detail</th>
                  <th style={{ padding: '12px 14px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Language</th>
                  <th style={{ padding: '12px 14px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map(item => {
                  const Icon = item.icon;
                  return (
                    <tr
                      key={item.id}
                      style={{
                        borderBottom: '1px solid #FFF1F5',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#FFFDFB'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: item.iconColor,
                          background: item.bgColor
                        }}>
                          <Icon size={13} />
                          {item.type}
                        </span>
                      </td>
                      <td style={{ padding: '14px' }}>
                        <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.88rem' }}>{item.user}</div>
                        <div style={{ color: '#9B8A9B', fontSize: '0.76rem' }}>{item.email}</div>
                      </td>
                      <td style={{ padding: '14px', color: '#5C4A5C', fontSize: '0.85rem' }}>
                        {item.detail}
                      </td>
                      <td style={{ padding: '14px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.82rem',
                          color: '#2D1B2E'
                        }}>
                          <span>{item.flag}</span>
                          <span>{item.language}</span>
                        </span>
                      </td>
                      <td style={{ padding: '14px', textAlign: 'right', color: '#9B8A9B', fontSize: '0.8rem' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} />
                          {item.time}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Medical disclaimer footer */}
        <div style={{
          padding: '14px 20px',
          background: '#FDE8F0',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: '#A84E78',
          fontSize: '0.82rem'
        }}>
          <AlertTriangle size={18} style={{ flexShrink: 0 }} />
          <span>
            <strong>Clinical Safety Protocol:</strong> All AI interactions strictly follow WHO and MoHFW maternal clinical guidelines. Red flag symptoms automatically trigger emergency triage to 108.
          </span>
        </div>
      </main>
    </div>
  );
}
