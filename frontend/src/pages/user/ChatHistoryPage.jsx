import { useState, useEffect } from 'react';
import { MessageSquare, Search, ChevronDown, ChevronUp, Clock, Globe } from 'lucide-react';
import axios from 'axios';
import UserSidebar from '../../components/layout/UserSidebar';
import UserBottomNav from '../../components/layout/UserBottomNav';

const LANG_LABELS = { en: 'English', kn: 'ಕನ್ನಡ', hi: 'हिन्दी', ta: 'தமிழ்', te: 'తెలుగు' };

const DEMO_CONVERSATIONS = [
  {
    _id: 'c1', title: 'Nutrition during second trimester', language: 'en',
    updatedAt: new Date(Date.now() - 2 * 3600000), messages: [
      { role: 'user', content: 'What foods should I eat in my second trimester?' },
      { role: 'assistant', content: 'During your second trimester, focus on iron-rich foods like leafy greens, lentils, and lean meats. Include calcium sources such as dairy, sesame seeds, and fortified foods. Folic acid remains important — continue your supplements and eat fortified cereals and legumes. Stay well hydrated and aim for 5 small meals a day rather than 3 large ones.\n\n⚕️ Always consult your doctor about specific dietary needs.' },
      { role: 'user', content: 'Can I eat fish?' },
      { role: 'assistant', content: 'Yes, fish is generally safe and beneficial during pregnancy! Fatty fish like salmon, sardines, and mackerel provide DHA which supports your baby\'s brain development. Avoid high-mercury fish like shark, swordfish, and king mackerel. Limit tuna to 2 servings per week. Always eat well-cooked fish and avoid raw seafood.\n\n⚕️ Consult your healthcare provider for personalised advice.' },
    ]
  },
  {
    _id: 'c2', title: 'ಎರಡನೇ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ವ್ಯಾಯಾಮ', language: 'kn',
    updatedAt: new Date(Date.now() - 25 * 3600000), messages: [
      { role: 'user', content: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಯಾವ ವ್ಯಾಯಾಮಗಳು ಸುರಕ್ಷಿತ?' },
      { role: 'assistant', content: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಸುರಕ್ಷಿತ ವ್ಯಾಯಾಮಗಳು:\n• ನಿಧಾನ ನಡಿಗೆ (20-30 ನಿಮಿಷ)\n• ಪ್ರಸವ ಪೂರ್ವ ಯೋಗ\n• ಈಜು\n• ಹಗುರ ಸ್ಟ್ರೆಚಿಂಗ್\n\n⚕️ ಯಾವುದೇ ವ್ಯಾಯಾಮ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.' },
    ]
  },
  {
    _id: 'c3', title: 'Iron supplement timing', language: 'en',
    updatedAt: new Date(Date.now() - 2 * 86400000), messages: [
      { role: 'user', content: 'When is the best time to take iron supplements?' },
      { role: 'assistant', content: 'The best time to take iron supplements is on an empty stomach, about 1 hour before meals or 2 hours after. Take them with vitamin C (orange juice) to enhance absorption. Avoid taking iron with tea, coffee, dairy, or antacids as these reduce absorption. If you experience nausea on an empty stomach, take it with a small light snack.\n\n⚕️ Follow the dosage prescribed by your doctor.' },
    ]
  }
];

export default function ChatHistoryPage() {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await axios.get('/api/ai/conversations');
        setConversations(data.conversations?.length ? data.conversations : DEMO_CONVERSATIONS);
      } catch {
        setConversations(DEMO_CONVERSATIONS);
      }
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered = conversations.filter(c =>
    !search || c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.messages?.some(m => m.content?.toLowerCase().includes(search.toLowerCase()))
  );

  const formatDate = (d) => {
    const date = new Date(d);
    const now = new Date();
    const diff = (now - date) / 3600000;
    if (diff < 1) return 'Just now';
    if (diff < 24) return `${Math.floor(diff)}h ago`;
    if (diff < 48) return 'Yesterday';
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0', fontFamily: "'Inter', sans-serif" }}>
      <UserSidebar />
      <main style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        <div style={{ background: 'white', padding: '20px 32px', borderBottom: '1px solid #FDE8F0', position: 'sticky', top: 0, zIndex: 10 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: '#2D1B2E', margin: 0 }}>Chat History 💬</h1>
          <p style={{ color: '#9B8A9B', fontSize: '0.875rem', margin: 0 }}>All your past conversations with Sakhi.</p>
        </div>

        <div style={{ padding: '24px 32px', maxWidth: 800, margin: '0 auto' }}>
          {/* Search */}
          <div style={{ position: 'relative', marginBottom: 24 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9B8A9B' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search conversations..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 12, paddingBottom: 12, border: '2px solid #F0D8E8', borderRadius: 12, fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#2D1B2E', background: 'white', outline: 'none' }} />
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 60, color: '#9B8A9B' }}>Loading conversations...</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 80 }}>
              <MessageSquare size={56} style={{ color: '#F9C7DB', marginBottom: 16 }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2D1B2E', marginBottom: 8 }}>No conversations yet</h3>
              <p style={{ color: '#9B8A9B' }}>Start a conversation with Sakhi to see your history here.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filtered.map(conv => (
                <div key={conv._id} style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 20px rgba(167,78,120,0.08)', border: '1px solid rgba(249,199,219,0.2)', overflow: 'hidden' }}>
                  {/* Header */}
                  <button onClick={() => setExpanded(expanded === conv._id ? null : conv._id)}
                    style={{ width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: "'Inter', sans-serif" }}>
                    <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <MessageSquare size={18} style={{ color: '#A84E78' }} />
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{conv.title}</div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 3 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.72rem', color: '#9B8A9B' }}><Clock size={11} />{formatDate(conv.updatedAt)}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.72rem', color: '#C77BA7', background: '#FDE8F0', borderRadius: 999, padding: '1px 7px' }}>
                          <Globe size={10} />{LANG_LABELS[conv.language] || conv.language}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#9B8A9B' }}>{conv.messages?.length || 0} messages</span>
                      </div>
                    </div>
                    {expanded === conv._id ? <ChevronUp size={18} style={{ color: '#C77BA7' }} /> : <ChevronDown size={18} style={{ color: '#C77BA7' }} />}
                  </button>

                  {/* Expanded Messages */}
                  {expanded === conv._id && conv.messages && (
                    <div style={{ padding: '0 20px 16px', borderTop: '1px solid #FDE8F0' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 14 }}>
                        {conv.messages.map((msg, i) => (
                          <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                            <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}
                              style={{ fontSize: '0.85rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                              {msg.content}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <UserBottomNav />
    </div>
  );
}
