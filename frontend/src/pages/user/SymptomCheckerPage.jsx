import { useState } from 'react';
import axios from 'axios';
import {
  Activity, Search, AlertTriangle, PhoneCall, ShieldAlert,
  CheckCircle2, Clock, Info, RotateCcw, ChevronRight, Stethoscope, Heart
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const DEFAULT_SYMPTOMS = [
  { id: 'headache', name: 'Headache', severity: 'moderate' },
  { id: 'bleeding', name: 'Bleeding', severity: 'critical' },
  { id: 'severe-stomach-pain', name: 'Severe Stomach Pain', severity: 'critical' },
  { id: 'swelling', name: 'Swelling (Hands/Feet)', severity: 'moderate' },
  { id: 'reduced-movement', name: 'Reduced Baby Movement', severity: 'critical' },
  { id: 'fever', name: 'Fever', severity: 'moderate' },
  { id: 'breathing-difficulty', name: 'Breathing Difficulty', severity: 'critical' },
  { id: 'nausea-vomiting', name: 'Nausea & Vomiting', severity: 'mild' },
  { id: 'back-pain', name: 'Back Pain', severity: 'mild' },
  { id: 'vision-changes', name: 'Vision Changes', severity: 'critical' },
  { id: 'fatigue', name: 'Fatigue', severity: 'mild' },
  { id: 'heartburn', name: 'Heartburn', severity: 'mild' },
];

const LOCAL_FALLBACK_RULES = {
  'bleeding': {
    urgency: 'emergency',
    title: 'Heavy Vaginal Bleeding',
    guidance: 'Heavy vaginal bleeding during pregnancy is a critical emergency requiring immediate attention.',
    emergencyInstruction: 'Call 108 or go to the nearest maternity hospital IMMEDIATELY. Do not wait or drive yourself.',
    emergencyFlag: true
  },
  'severe-stomach-pain': {
    urgency: 'emergency',
    title: 'Severe Abdominal Pain',
    guidance: 'Severe or sharp stomach pain may indicate placental abruption, ectopic pregnancy, or other complications.',
    emergencyInstruction: 'Seek emergency care immediately. Call 108.',
    emergencyFlag: true
  },
  'reduced-movement': {
    urgency: 'emergency',
    title: 'Reduced Baby Movement',
    guidance: 'A noticeable decrease or sudden stop in fetal kicks in the 3rd trimester needs immediate clinical evaluation.',
    emergencyInstruction: 'Contact your obstetrician or visit the maternity emergency room for a Non-Stress Test (NST).',
    emergencyFlag: true
  },
  'breathing-difficulty': {
    urgency: 'emergency',
    title: 'Breathing Difficulty',
    guidance: 'Sudden shortness of breath can be a sign of a pulmonary embolism, heart issue, or acute respiratory distress.',
    emergencyInstruction: 'Call 108 immediately or have someone bring you to the nearest emergency department.',
    emergencyFlag: true
  },
  'vision-changes': {
    urgency: 'emergency',
    title: 'Vision Changes',
    guidance: 'Blurry vision, seeing spots, or sensitivity to light are key warning signs of preeclampsia.',
    emergencyInstruction: 'Seek urgent clinical evaluation. Check your blood pressure immediately.',
    emergencyFlag: true
  },
  'headache': {
    urgency: 'seek_care',
    title: 'Severe Headache',
    guidance: 'A persistent, severe headache that does not respond to rest or paracetamol can signal gestational hypertension or preeclampsia.',
    emergencyInstruction: 'Contact your healthcare provider today. Do not ignore severe headaches.',
    emergencyFlag: false
  },
  'swelling': {
    urgency: 'seek_care',
    title: 'Sudden Swelling (Hands/Feet/Face)',
    guidance: 'Rapid swelling, especially around the face and hands, warrants prompt blood pressure and urine protein checks.',
    emergencyInstruction: 'Schedule a visit with your doctor today.',
    emergencyFlag: false
  },
  'fever': {
    urgency: 'seek_care',
    title: 'High Fever',
    guidance: 'Fever above 100.4°F (38°C) should be evaluated promptly to diagnose any maternal infection safely.',
    emergencyInstruction: 'Contact your healthcare provider. Drink plenty of fluids.',
    emergencyFlag: false
  },
  'nausea-vomiting': {
    urgency: 'monitor',
    title: 'Nausea & Vomiting',
    guidance: 'Common in early pregnancy. Eat small, frequent bland meals, ginger tea, and maintain hydration.',
    emergencyInstruction: 'Seek care if unable to hold liquids down for over 24 hours (Hyperemesis Gravidarum).',
    emergencyFlag: false
  },
  'back-pain': {
    urgency: 'monitor',
    title: 'Back Pain',
    guidance: 'Common due to shifting center of gravity and relaxed ligaments. Use pelvic support, warm compress, and gentle stretches.',
    emergencyInstruction: 'Contact doctor if pain is sudden, rhythmic like contractions, or accompanied by fever.',
    emergencyFlag: false
  },
  'fatigue': {
    urgency: 'safe',
    title: 'Fatigue',
    guidance: 'Fatigue is a normal physiological response to pregnancy hormones and increased metabolic demands. Rest frequently and check iron levels.',
    emergencyInstruction: null,
    emergencyFlag: false
  },
  'heartburn': {
    urgency: 'safe',
    title: 'Heartburn / Acid Reflux',
    guidance: 'Very common due to progesterone relaxing the esophageal sphincter. Avoid spicy foods and avoid lying flat right after meals.',
    emergencyInstruction: null,
    emergencyFlag: false
  }
};

export default function SymptomCheckerPage() {
  const { lang, t } = useLanguage();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [results, setResults] = useState(null);

  // Filter symptoms based on search input
  const filteredSymptoms = DEFAULT_SYMPTOMS.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSymptom = (symptomName) => {
    setValidationError('');
    setSelectedSymptoms(prev =>
      prev.includes(symptomName)
        ? prev.filter(s => s !== symptomName)
        : [...prev, symptomName]
    );
  };

  const handleReset = () => {
    setSelectedSymptoms([]);
    setAdditionalNotes('');
    setSearchTerm('');
    setResults(null);
    setValidationError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedSymptoms.length === 0 && !additionalNotes.trim()) {
      setValidationError('Please select at least one symptom or describe your symptoms below.');
      return;
    }

    setLoading(true);
    setValidationError('');

    try {
      const response = await axios.post('/api/symptoms/check', {
        symptoms: selectedSymptoms,
        additionalNotes
      });

      if (response.data && response.data.success && response.data.results) {
        setResults(response.data.results);
      } else {
        throw new Error('API format mismatch');
      }
    } catch (err) {
      // Robust client-side fallback rule engine
      const matched = [];
      let highestUrgency = 'safe';
      const order = { emergency: 4, seek_care: 3, monitor: 2, safe: 1 };

      selectedSymptoms.forEach(name => {
        const foundItem = DEFAULT_SYMPTOMS.find(s => s.name === name);
        const ruleKey = foundItem?.id;
        const rule = LOCAL_FALLBACK_RULES[ruleKey] || {
          urgency: 'monitor',
          title: name,
          guidance: `Symptom reported: ${name}. Monitor closely and mention to your doctor at your next appointment.`,
          emergencyInstruction: null
        };
        matched.push({
          symptom: rule.title || name,
          urgency: rule.urgency,
          guidance: rule.guidance,
          emergencyInstruction: rule.emergencyInstruction,
          emergencyFlag: rule.emergencyFlag
        });

        if ((order[rule.urgency] || 0) > (order[highestUrgency] || 0)) {
          highestUrgency = rule.urgency;
        }
      });

      // Check text notes for emergency keywords
      const notesLower = additionalNotes.toLowerCase();
      if (notesLower.includes('bleed') || notesLower.includes('severe pain') || notesLower.includes('no movement')) {
        highestUrgency = 'emergency';
      }

      const summaries = {
        emergency: 'One or more of your symptoms require IMMEDIATE medical attention. Please seek emergency care now.',
        seek_care: 'Some of your symptoms need prompt medical attention. Please contact your healthcare provider today.',
        monitor: 'Your symptoms are common during pregnancy but should be monitored. Contact your doctor if they worsen.',
        safe: 'Your symptoms appear to be common pregnancy experiences. Continue with your regular antenatal care schedule.'
      };

      setResults({
        urgency: highestUrgency,
        hasEmergency: highestUrgency === 'emergency',
        matchedSymptoms: matched,
        summary: summaries[highestUrgency],
        generalAdvice: 'This assessment is for educational guidance only. Always consult your healthcare provider.',
        emergencyNumber: '108',
        checkedAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '24px 16px 60px 16px',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* ── Page Header ── */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#FDE8F0',
          padding: '6px 16px',
          borderRadius: '9999px',
          color: '#A84E78',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '10px'
        }}>
          <Activity size={18} />
          <span>Clinical Triage Assistant</span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2.2rem',
          fontWeight: 700,
          color: '#2D1B2E',
          margin: '0 0 8px 0'
        }}>
          Symptom Checker
        </h1>
        <p style={{
          fontSize: '1rem',
          color: '#5C4A5C',
          maxWidth: '540px',
          margin: '0 auto',
          lineHeight: 1.5
        }}>
          Tell us what you are experiencing. Select any symptoms below for instant triage guidance based on maternal healthcare protocols.
        </p>
      </div>

      {/* ── Main Interactive Card ── */}
      <div className="sakhi-card" style={{ padding: '32px 28px', marginBottom: '32px' }}>
        {!results ? (
          <form onSubmit={handleSubmit}>
            {/* Search filter input */}
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <Search
                size={20}
                color="#A84E78"
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search or filter symptoms (e.g. Headache, Bleeding, Fever)..."
                className="sakhi-input"
                style={{
                  paddingLeft: '48px',
                  borderRadius: '16px',
                  border: '2px solid #F0D8E8'
                }}
              />
            </div>

            {/* Symptom Tag Grid */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px'
              }}>
                <span style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#2D1B2E'
                }}>
                  Common Pregnancy Symptoms
                </span>
                <span style={{
                  fontSize: '0.8rem',
                  color: '#A84E78',
                  fontWeight: 600
                }}>
                  {selectedSymptoms.length} selected
                </span>
              </div>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                {filteredSymptoms.map((symptom) => {
                  const isSelected = selectedSymptoms.includes(symptom.name);
                  return (
                    <button
                      type="button"
                      key={symptom.id}
                      onClick={() => toggleSymptom(symptom.name)}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '9999px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: isSelected ? '2px solid #A84E78' : '2px solid #F0D8E8',
                        background: isSelected ? '#A84E78' : '#FFF8F0',
                        color: isSelected ? '#FFFFFF' : '#2D1B2E',
                        boxShadow: isSelected ? '0 4px 14px rgba(168,78,120,0.3)' : 'none',
                        transform: isSelected ? 'scale(1.03)' : 'scale(1)'
                      }}
                      onMouseEnter={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.borderColor = '#C77BA7';
                          e.currentTarget.style.background = '#FDE8F0';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.borderColor = '#F0D8E8';
                          e.currentTarget.style.background = '#FFF8F0';
                        }
                      }}
                    >
                      {isSelected ? '✓ ' : '+ '}
                      {symptom.name}
                    </button>
                  );
                })}
              </div>

              {filteredSymptoms.length === 0 && (
                <p style={{ fontSize: '0.88rem', color: '#9B8A9B', marginTop: '12px', fontStyle: 'italic' }}>
                  No symptoms match your search. You can still describe your symptoms in the notes box below.
                </p>
              )}
            </div>

            {/* Additional Notes Textarea */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#2D1B2E',
                marginBottom: '8px'
              }}>
                Any other details?
              </label>
              <textarea
                rows={3}
                value={additionalNotes}
                onChange={(e) => {
                  setAdditionalNotes(e.target.value);
                  setValidationError('');
                }}
                placeholder="Describe when symptoms started, their severity, or any other sensations (e.g. Started 2 hours ago, accompanied by nausea)..."
                className="sakhi-input"
                style={{
                  resize: 'vertical',
                  borderRadius: '16px'
                }}
              />
            </div>

            {/* Validation Message */}
            {validationError && (
              <div style={{
                background: '#FEE2E2',
                borderLeft: '4px solid #DC2626',
                padding: '10px 16px',
                borderRadius: '8px',
                color: '#DC2626',
                fontSize: '0.85rem',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <AlertTriangle size={18} />
                <span>{validationError}</span>
              </div>
            )}

            {/* Submit Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' }}>
              {selectedSymptoms.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary"
                  style={{ padding: '12px 20px', fontSize: '0.9rem' }}
                >
                  Clear All
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{
                  padding: '14px 32px',
                  fontSize: '1rem',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'wait' : 'pointer'
                }}
              >
                {loading ? (
                  <span>Checking Symptoms...</span>
                ) : (
                  <>
                    <span>Check My Symptoms</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* ── Results View ── */
          <div>
            {/* Urgency Alert Banner */}
            {results.urgency === 'emergency' && (
              <div style={{
                background: '#FEE2E2',
                border: '2px solid #DC2626',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px',
                boxShadow: '0 8px 24px rgba(220,38,38,0.15)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: '#DC2626',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    flexShrink: 0
                  }}>
                    <ShieldAlert size={28} />
                  </div>
                  <div>
                    <h2 style={{
                      margin: 0,
                      color: '#991B1B',
                      fontSize: '1.4rem',
                      fontFamily: "'Playfair Display', serif"
                    }}>
                      🚨 EMERGENCY: Call 108 Immediately
                    </h2>
                    <p style={{
                      margin: '4px 0 0 0',
                      color: '#B91C1C',
                      fontWeight: 700,
                      fontSize: '1rem'
                    }}>
                      Go to nearest maternity hospital NOW. Do not drive yourself.
                    </p>
                  </div>
                </div>

                <p style={{ color: '#7F1D1D', fontSize: '0.95rem', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                  {results.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <a
                    href="tel:108"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: '#DC2626',
                      color: 'white',
                      padding: '12px 24px',
                      borderRadius: '9999px',
                      fontWeight: 700,
                      fontSize: '1rem',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(220,38,38,0.4)'
                    }}
                  >
                    <PhoneCall size={18} />
                    <span>Call 108 Emergency</span>
                  </a>
                  <a
                    href="tel:102"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: '#7F1D1D',
                      color: 'white',
                      padding: '12px 20px',
                      borderRadius: '9999px',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      textDecoration: 'none'
                    }}
                  >
                    <PhoneCall size={16} />
                    <span>Call 102 (Janani Shishu Ambulance)</span>
                  </a>
                </div>
              </div>
            )}

            {results.urgency === 'seek_care' && (
              <div style={{
                background: '#FEF3C7',
                border: '2px solid #D97706',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px',
                boxShadow: '0 8px 24px rgba(217,119,6,0.12)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <AlertTriangle size={28} color="#D97706" />
                  <h2 style={{
                    margin: 0,
                    color: '#92400E',
                    fontSize: '1.35rem',
                    fontFamily: "'Playfair Display', serif"
                  }}>
                    Contact your healthcare provider TODAY
                  </h2>
                </div>
                <p style={{ color: '#78350F', fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>
                  {results.summary} These symptoms need prompt medical assessment to keep both you and your baby safe.
                </p>
              </div>
            )}

            {results.urgency === 'monitor' && (
              <div style={{
                background: '#DBEAFE',
                border: '2px solid #2563EB',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <Clock size={28} color="#2563EB" />
                  <h2 style={{
                    margin: 0,
                    color: '#1E40AF',
                    fontSize: '1.35rem',
                    fontFamily: "'Playfair Display', serif"
                  }}>
                    Monitor these symptoms
                  </h2>
                </div>
                <p style={{ color: '#1E3A8A', fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>
                  {results.summary} Rest, stay well hydrated, and track how you feel over the next few hours.
                </p>
              </div>
            )}

            {results.urgency === 'safe' && (
              <div style={{
                background: '#D1FAE5',
                border: '2px solid #059669',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <CheckCircle2 size={28} color="#059669" />
                  <h2 style={{
                    margin: 0,
                    color: '#065F46',
                    fontSize: '1.35rem',
                    fontFamily: "'Playfair Display', serif"
                  }}>
                    Common pregnancy experience
                  </h2>
                </div>
                <p style={{ color: '#047857', fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>
                  {results.summary} Maintain your balanced diet, gentle routine, and regular prenatal appointments.
                </p>
              </div>
            )}

            {/* Matched Symptoms Guidance Breakdown */}
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.2rem',
              color: '#2D1B2E',
              marginBottom: '16px'
            }}>
              Clinical Guidance for Checked Symptoms:
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
              {results.matchedSymptoms && results.matchedSymptoms.length > 0 ? (
                results.matchedSymptoms.map((rule, idx) => {
                  const urgencyClass = `urgency-${rule.urgency || 'monitor'}`;
                  return (
                    <div
                      key={idx}
                      style={{
                        background: '#FFF8F0',
                        border: '1px solid #F9C7DB',
                        borderRadius: '16px',
                        padding: '16px 20px'
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '8px',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}>
                        <span style={{ fontWeight: 700, color: '#2D1B2E', fontSize: '1rem' }}>
                          {rule.symptom || rule.name}
                        </span>
                        <span className={`badge ${urgencyClass}`} style={{ textTransform: 'capitalize' }}>
                          {rule.urgency?.replace('_', ' ')}
                        </span>
                      </div>
                      <p style={{ margin: '0 0 6px 0', fontSize: '0.9rem', color: '#5C4A5C', lineHeight: 1.5 }}>
                        {rule.guidance}
                      </p>
                      {rule.emergencyInstruction && (
                        <p style={{
                          margin: 0,
                          fontSize: '0.85rem',
                          color: '#B91C1C',
                          fontWeight: 600,
                          background: '#FEE2E2',
                          padding: '6px 12px',
                          borderRadius: '8px'
                        }}>
                          ⚡ Action: {rule.emergencyInstruction}
                        </p>
                      )}
                    </div>
                  );
                })
              ) : (
                <p style={{ fontSize: '0.9rem', color: '#5C4A5C' }}>
                  No high-risk specific triggers identified. Please monitor how you feel.
                </p>
              )}
            </div>

            {/* Action buttons at bottom of results */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              paddingTop: '16px',
              borderTop: '1px solid #FDE8F0'
            }}>
              <span style={{ fontSize: '0.8rem', color: '#9B8A9B' }}>
                Assessment completed on {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>

              <button
                type="button"
                onClick={handleReset}
                className="btn-primary"
                style={{ padding: '10px 24px', fontSize: '0.9rem' }}
              >
                <RotateCcw size={16} />
                <span>Check Another Symptom</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Medical Disclaimer ── */}
      <footer style={{
        background: 'white',
        borderRadius: '16px',
        padding: '16px 20px',
        border: '1px solid #F9C7DB',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        boxShadow: '0 2px 16px rgba(167,78,120,0.05)'
      }}>
        <Info size={20} color="#A84E78" style={{ flexShrink: 0, marginTop: '2px' }} />
        <p style={{
          margin: 0,
          fontSize: '0.82rem',
          color: '#7A687A',
          lineHeight: 1.5
        }}>
          <strong>Medical Disclaimer:</strong> Sakhi Care AI Symptom Checker is an automated educational tool designed in alignment with maternal health guidelines from the Ministry of Health & Family Welfare (MoHFW) and WHO. It does not constitute a definitive medical diagnosis, prescription, or clinical assessment. In any situation where you experience pain, unexpected bleeding, decreased fetal movement, or feel unsafe, seek immediate in-person medical care or dial <strong>108</strong>.
        </p>
      </footer>
    </div>
  );
}
