import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import {
  Mic, MicOff, Send, Volume2, VolumeX, Sparkles, AlertCircle,
  RefreshCw, Bot, User, Heart, Info, Globe
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';

const LANG_SPEECH_MAP = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN'
};

const WELCOME_MESSAGES = {
  en: 'Hello! I am Sakhi, your maternal health companion. How can I help you today?',
  kn: 'ನಮಸ್ಕಾರ! ನಾನು ಸಾಖಿ, ನಿಮ್ಮ ಮಾತೃ ಆರೋಗ್ಯ ಸಹಾಯಕ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
  hi: 'नमस्ते! मैं साखी हूँ, आपकी मातृत्व स्वास्थ्य साथी। आज मैं आपकी क्या मदद कर सकती हूँ?',
  ta: 'வணக்கம்! நான் சாக்கி, உங்கள் தாய்மை நல உதவியாளர். இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?',
  te: 'నమస్కారం! నేను సాఖి, మీ మాతృ ఆరోగ్య సహచరిని. ఈ రోజు మీకు ఎలా సహాయపడగలను?'
};

const SUGGESTED_QUESTIONS = {
  en: [
    'What should I eat during the second trimester?',
    'Is mild lower back pain normal at 24 weeks?',
    'What are the warning signs of preeclampsia?',
    'How do I register for the Pradhan Mantri Matru Vandana Yojana?'
  ],
  kn: [
    'ಎರಡನೇ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ಯಾವ ಆಹಾರ ಒಳ್ಳೆಯದು?',
    'ಸಾಮಾನ್ಯ ಗರ್ಭಾವಸ್ಥೆಯ ಬೆನ್ನುನೋವಿಗೆ ಮನೆಮದ್ದುಗಳೇನು?',
    'ಯಾವ ರೋಗಲಕ್ಷಣಗಳು ತುರ್ತು ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆಯನ್ನು ಬಯಸುತ್ತವೆ?',
    'ಮಾತೃ ವಂದನಾ ಯೋಜನೆಯ ಪ್ರಯೋಜನಗಳನ್ನು ಹೇಗೆ ಪಡೆಯುವುದು?'
  ],
  hi: [
    'दूसरी तिमाही में क्या खाना चाहिए?',
    'क्या गर्भावस्था में कमर दर्द सामान्य है?',
    'प्री-एक्लेमप्सिया के चेतावनी लक्षण क्या हैं?',
    'जननी सुरक्षा योजना के क्या लाभ हैं?'
  ],
  ta: [
    'இரண்டாவது மூன்று மாதங்களில் என்ன சாப்பிட வேண்டும்?',
    'கர்ப்ப காலத்தில் முதுகுவலி இயல்பானதா?',
    'எப்போது உடனடியாக மருத்துவரை அணுக வேண்டும்?'
  ],
  te: [
    'రెండవ త్రైమాసికంలో ఎలాంటి ఆహారం తీసుకోవాలి?',
    'గర్భధారణ సమయంలో నడుము నొప్పి సాధారణమేనా?',
    'ఎప్పుడు వెంటనే వైద్యుడిని సంప్రదించాలి?'
  ]
};

export default function AIAssistantPage() {
  const { user } = useAuth();
  const { lang, changeLang, languages } = useLanguage();

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [conversationId, setConversationId] = useState(() => 'conv-' + Date.now());
  const [speechError, setSpeechError] = useState('');

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis || null);

  // Initialize speech recognition
  const isSpeechSupported = typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  // Initialize conversation with welcome message in selected language
  useEffect(() => {
    const welcomeText = WELCOME_MESSAGES[lang] || WELCOME_MESSAGES.en;
    setMessages([
      {
        id: 'welcome-' + lang,
        role: 'assistant',
        content: welcomeText,
        language: lang,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [lang]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Clean up speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (synthRef.current) synthRef.current.cancel();
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  // Handle Voice Recognition Toggle
  const toggleListening = () => {
    if (!isSpeechSupported) {
      setSpeechError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      setTimeout(() => setSpeechError(''), 4000);
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.lang = LANG_SPEECH_MAP[lang] || 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError('');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript.trim()) {
          setInputText(transcript);
          handleSendMessage(transcript);
        }
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error !== 'no-speech') {
          setSpeechError(`Voice error: ${event.error}. Please try typing.`);
          setTimeout(() => setSpeechError(''), 4000);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      setIsListening(false);
      setSpeechError('Could not start microphone. Check browser permissions.');
      setTimeout(() => setSpeechError(''), 4000);
    }
  };

  // Text-to-Speech Playback
  const handleToggleSpeak = (msgId, text) => {
    if (!synthRef.current) return;

    if (speakingMsgId === msgId) {
      synthRef.current.cancel();
      setSpeakingMsgId(null);
      return;
    }

    synthRef.current.cancel();
    // Clean text of markdown asterisks and icons for cleaner speech
    const cleanText = text.replace(/[*_#•]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = LANG_SPEECH_MAP[lang] || 'en-IN';
    utterance.rate = 0.95;

    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(msgId);
    synthRef.current.speak(utterance);
  };

  // Send message to API
  const handleSendMessage = useCallback(async (textToSend) => {
    const text = (typeof textToSend === 'string' ? textToSend : inputText).trim();
    if (!text || loading) return;

    const userMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: text,
      language: lang,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await axios.post('/api/ai/chat', {
        message: text,
        language: lang,
        conversationId
      });

      if (response.data && response.data.success) {
        const aiMessage = {
          id: 'ai-' + Date.now(),
          role: 'assistant',
          content: response.data.response,
          language: response.data.language || lang,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMessage]);
        if (response.data.conversationId) {
          setConversationId(response.data.conversationId);
        }
      } else {
        throw new Error('Unsuccessful API response');
      }
    } catch (error) {
      // Local fallback guidance if offline or API is starting
      const fallbackResponses = {
        en: "Thank you for asking. During pregnancy, always ensure you stay hydrated, eat small nutrient-dense meals, and consult your doctor before taking any medication. If you experience sudden bleeding or severe pain, please call emergency services immediately.",
        kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಧನ್ಯವಾದಗಳು. ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ, ಪೌಷ್ಟಿಕ ಆಹಾರ ಸೇವಿಸಿ ಮತ್ತು ಯಾವುದೇ ಔಷಧ ತೆಗೆದುಕೊಳ್ಳುವ ಮುನ್ನ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        hi: "आपके प्रश्न के लिए धन्यवाद। गर्भावस्था के दौरान हाइड्रेटेड रहें, पौष्टिक आहार लें और डॉक्टर की सलाह के बिना कोई दवा न लें।",
        ta: "உங்கள் கேள்விக்கு நன்றி. கர்ப்ப காலத்தில் போதுமான தண்ணீர் குடிக்கவும், சத்தான உணவுகளை உட்கொள்ளவும், மருத்துவரை அணுகவும்.",
        te: "మీ ప్రశ్నకు ధన్యవాదాలు. గర్భధారణ సమయంలో నీరు ఎక్కువగా తాగండి, పోషకాహారం తీసుకోండి మరియు వైద్యుని సంప్రదించండి."
      };

      const fallbackMsg = {
        id: 'ai-fallback-' + Date.now(),
        role: 'assistant',
        content: fallbackResponses[lang] || fallbackResponses.en,
        language: lang,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  }, [inputText, loading, lang, conversationId]);

  const handleClearChat = () => {
    if (synthRef.current) synthRef.current.cancel();
    setSpeakingMsgId(null);
    setConversationId('conv-' + Date.now());
    const welcomeText = WELCOME_MESSAGES[lang] || WELCOME_MESSAGES.en;
    setMessages([
      {
        id: 'welcome-' + Date.now(),
        role: 'assistant',
        content: welcomeText,
        language: lang,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const activeQuestions = SUGGESTED_QUESTIONS[lang] || SUGGESTED_QUESTIONS.en;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 20px)',
      maxHeight: '100vh',
      background: '#FFF8F0',
      padding: '16px',
      boxSizing: 'border-box'
    }}>
      {/* ── Top Bar ── */}
      <header style={{
        background: 'white',
        borderRadius: '20px',
        padding: '14px 20px',
        boxShadow: '0 4px 24px rgba(167,78,120,0.08)',
        border: '1px solid rgba(249,199,219,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '14px',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #F9C7DB, #A84E78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 12px rgba(168,78,120,0.25)'
          }}>
            <Bot size={24} />
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#2D1B2E',
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.2
            }}>
              Sakhi Assistant
            </h1>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              color: '#5C4A5C',
              marginTop: '2px',
              fontFamily: "'Inter', sans-serif"
            }}>
              <span style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#10B981',
                boxShadow: '0 0 8px #10B981',
                display: 'inline-block'
              }} />
              <span>Online • Multilingual • Voice Enabled</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Language Selector Dropdown */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: '#FDE8F0',
            padding: '6px 12px',
            borderRadius: '9999px',
            border: '1px solid #F9C7DB'
          }}>
            <Globe size={16} color="#A84E78" />
            <select
              value={lang}
              onChange={(e) => changeLang(e.target.value)}
              aria-label="Language selection"
              style={{
                border: 'none',
                background: 'transparent',
                color: '#A84E78',
                fontWeight: 600,
                fontSize: '0.85rem',
                outline: 'none',
                cursor: 'pointer',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flag} {l.name} ({l.nativeName})
                </option>
              ))}
            </select>
          </div>

          {/* Reset / New Chat Button */}
          <button
            onClick={handleClearChat}
            title="Start new conversation"
            className="btn-secondary"
            style={{
              padding: '6px 14px',
              fontSize: '0.8rem',
              gap: '6px'
            }}
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </header>

      {/* ── Emergency Disclaimer Strip ── */}
      <div style={{
        background: '#FEF3C7',
        borderLeft: '4px solid #D97706',
        padding: '8px 14px',
        borderRadius: '10px',
        fontSize: '0.78rem',
        color: '#92400E',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '10px',
        flexShrink: 0
      }}>
        <Info size={16} color="#D97706" style={{ flexShrink: 0 }} />
        <span>
          <strong>Medical Note:</strong> Sakhi offers educational guidance based on WHO & MoHFW standards. In an urgent medical emergency, call <strong>108</strong> immediately.
        </span>
      </div>

      {/* ── Speech Error Notification ── */}
      {speechError && (
        <div style={{
          background: '#FEE2E2',
          borderLeft: '4px solid #DC2626',
          padding: '8px 14px',
          borderRadius: '10px',
          fontSize: '0.8rem',
          color: '#DC2626',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
          flexShrink: 0
        }}>
          <AlertCircle size={16} />
          <span>{speechError}</span>
        </div>
      )}

      {/* ── Chat Messages Scroll Area ── */}
      <main style={{
        flex: 1,
        overflowY: 'auto',
        padding: '8px 4px 16px 4px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}>
        {messages.length === 1 && (
          <div style={{
            textAlign: 'center',
            padding: '24px 16px',
            background: 'white',
            borderRadius: '20px',
            border: '1px dashed #F9C7DB',
            marginBottom: '8px'
          }}>
            <div style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FDE8F0, #FCEFD9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
              color: '#A84E78'
            }}>
              <Sparkles size={28} />
            </div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              margin: '0 0 6px 0',
              color: '#2D1B2E',
              fontSize: '1.1rem'
            }}>
              Ask Sakhi Anything About Your Pregnancy
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: '#5C4A5C',
              maxWidth: 480,
              margin: '0 auto 16px',
              lineHeight: 1.4
            }}>
              Speak in Kannada, Hindi, English, Tamil, or Telugu. Tap the microphone or select one of these common questions:
            </p>

            {/* Quick questions chips */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              justifyContent: 'center'
            }}>
              {activeQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  style={{
                    background: '#FFF8F0',
                    border: '1px solid #F9C7DB',
                    borderRadius: '9999px',
                    padding: '7px 14px',
                    fontSize: '0.8rem',
                    color: '#A84E78',
                    cursor: 'pointer',
                    fontWeight: 500,
                    transition: 'all 0.2s',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#FDE8F0';
                    e.currentTarget.style.borderColor = '#C77BA7';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#FFF8F0';
                    e.currentTarget.style.borderColor = '#F9C7DB';
                  }}
                >
                  💬 {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message List */}
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: isUser ? 'flex-end' : 'flex-start',
                width: '100%'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: '8px',
                maxWidth: '85%',
                flexDirection: isUser ? 'row-reverse' : 'row'
              }}>
                {/* Avatar */}
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: isUser
                    ? 'linear-gradient(135deg, #C77BA7, #A84E78)'
                    : 'linear-gradient(135deg, #88A989, #5C8A60)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  flexShrink: 0,
                  fontSize: '0.8rem'
                }}>
                  {isUser ? <User size={16} /> : <Heart size={16} fill="white" />}
                </div>

                {/* Bubble */}
                <div
                  className={isUser ? 'chat-bubble-user' : 'chat-bubble-ai'}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.92rem',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {msg.content}

                  {/* Actions for AI Message (TTS) */}
                  {!isUser && (
                    <div style={{
                      marginTop: '8px',
                      paddingTop: '6px',
                      borderTop: '1px solid #FDE8F0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px'
                    }}>
                      <button
                        onClick={() => handleToggleSpeak(msg.id, msg.content)}
                        style={{
                          background: speakingMsgId === msg.id ? '#FDE8F0' : 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: speakingMsgId === msg.id ? '#A84E78' : '#9B8A9B',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          padding: '4px 8px',
                          borderRadius: '8px'
                        }}
                        title={speakingMsgId === msg.id ? 'Stop voice reading' : 'Listen with Voice'}
                      >
                        {speakingMsgId === msg.id ? (
                          <>
                            <VolumeX size={15} color="#A84E78" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 size={15} />
                            <span>Listen</span>
                          </>
                        )}
                      </button>

                      <span style={{ fontSize: '0.7rem', color: '#9B8A9B' }}>
                        {msg.timestamp}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {isUser && (
                <span style={{
                  fontSize: '0.7rem',
                  color: '#9B8A9B',
                  marginTop: '3px',
                  marginRight: '40px'
                }}>
                  {msg.timestamp}
                </span>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            maxWidth: '75%'
          }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#88A989',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              flexShrink: 0
            }}>
              <Heart size={16} fill="white" />
            </div>
            <div className="chat-bubble-ai" style={{ padding: '12px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '0.85rem', color: '#A84E78', fontWeight: 500 }}>Sakhi is thinking</span>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%', background: '#A84E78',
                  animation: 'pulse-soft 1s infinite'
                }} />
                <span style={{
                  width: 6, height: 6, borderRadius: '50%', background: '#C77BA7',
                  animation: 'pulse-soft 1s infinite 0.2s'
                }} />
                <span style={{
                  width: 6, height: 6, borderRadius: '50%', background: '#F9C7DB',
                  animation: 'pulse-soft 1s infinite 0.4s'
                }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* ── Active Listening Waveform Overlay / Strip ── */}
      {isListening && (
        <div style={{
          background: 'linear-gradient(135deg, #FDE8F0, #F9C7DB)',
          borderRadius: '16px',
          padding: '10px 16px',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          border: '1px solid #A84E78',
          boxShadow: '0 4px 16px rgba(168,78,120,0.15)',
          flexShrink: 0
        }}>
          <span style={{
            fontSize: '0.88rem',
            fontWeight: 600,
            color: '#A84E78',
            fontFamily: "'Inter', sans-serif"
          }}>
            Listening in {LANGUAGES.find(l => l.code === lang)?.name || 'your language'}...
          </span>

          {/* Animated Waveform Bars (5 bars) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', height: 24 }}>
            {[0.1, 0.3, 0.2, 0.4, 0.15].map((delay, i) => (
              <div
                key={i}
                style={{
                  width: 4,
                  height: 18,
                  backgroundColor: '#A84E78',
                  borderRadius: 2,
                  animation: 'mic-wave 0.8s ease-in-out infinite',
                  animationDelay: `${delay}s`
                }}
              />
            ))}
          </div>

          <button
            onClick={toggleListening}
            style={{
              background: '#DC2626',
              color: 'white',
              border: 'none',
              borderRadius: '9999px',
              padding: '4px 12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </div>
      )}

      {/* ── Bottom Input Bar ── */}
      <footer style={{
        background: 'white',
        borderRadius: '24px',
        padding: '10px 14px',
        boxShadow: '0 -2px 24px rgba(167,78,120,0.08)',
        border: '1px solid rgba(249,199,219,0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        flexShrink: 0
      }}>
        {/* Large Voice Microphone Button */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={toggleListening}
            className={`mic-button ${isListening ? 'listening' : ''}`}
            style={{
              width: 48,
              height: 48,
              boxShadow: isListening ? '0 0 16px rgba(168,78,120,0.6)' : undefined
            }}
            title={isListening ? 'Stop listening' : 'Speak to Sakhi'}
          >
            {isListening && <div className="mic-ring" />}
            {isListening ? (
              <MicOff size={22} color="white" />
            ) : (
              <Mic size={22} color="white" />
            )}
          </button>
        </div>

        {/* Text Input */}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            lang === 'kn' ? 'ಸಾಖಿಯನ್ನು ಇಲ್ಲಿ ಪ್ರಶ್ನಿಸಿ...' :
            lang === 'hi' ? 'साखी से यहाँ पूछें...' :
            lang === 'ta' ? 'சாக்கியிடம் இங்கே கேளுங்கள்...' :
            lang === 'te' ? 'సాఖిని ఇక్కడ అడగండి...' :
            'Ask Sakhi about pregnancy, diet, baby care...'
          }
          className="sakhi-input"
          style={{
            flex: 1,
            padding: '12px 18px',
            fontSize: '0.92rem',
            border: '1.5px solid #F0D8E8'
          }}
          disabled={loading}
        />

        {/* Send Button */}
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputText.trim() || loading}
          className="btn-primary"
          style={{
            padding: '12px 20px',
            opacity: !inputText.trim() || loading ? 0.6 : 1,
            cursor: !inputText.trim() || loading ? 'not-allowed' : 'pointer',
            flexShrink: 0
          }}
          title="Send message"
        >
          <Send size={18} />
          <span className="hidden sm:inline">Send</span>
        </button>
      </footer>
    </div>
  );
}
