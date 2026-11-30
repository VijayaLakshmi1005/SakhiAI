import { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Plus, Search, Filter, Edit2, Trash2,
  ExternalLink, Eye, AlertTriangle, Check, X, Globe,
  Calendar, Tag, FileText, CheckCircle2, Clock
} from 'lucide-react';
import axios from 'axios';
import AdminSidebar from '../../components/layout/AdminSidebar';

// Color constants
const DEEP_ROSE = '#A84E78';
const SAGE = '#88A989';
const ROSE_MAUVE = '#C77BA7';
const SOFT_PINK = '#F9C7DB';

// 7 Realistic demo resources matching backend model
const DEMO_RESOURCES = [
  {
    _id: 'res-1',
    title: 'Nutrition in Pregnancy: Complete Guide',
    summary: 'Essential dietary guidance covering micronutrients, iron and folic acid across all three trimesters.',
    category: 'Nutrition',
    trimester: 'All',
    language: 'en',
    status: 'Published',
    viewCount: 342,
    sourceUrl: 'https://www.who.int/publications/i/item/9789241549912',
    tags: ['diet', 'iron', 'folic acid', 'vitamins'],
    body: 'During pregnancy, your nutritional needs change significantly to support fetal development and maternal tissues. A balanced diet rich in leafy greens, dairy or fortified alternatives, lentils, and citrus fruits supplies necessary folate, calcium, and vitamin C. Daily iron supplements prevent gestational anemia.',
    createdAt: '2024-01-15T10:00:00.000Z'
  },
  {
    _id: 'res-2',
    title: 'Antenatal Care & Checkup Schedule',
    summary: 'Complete timeline of essential clinical appointments, ultrasound scans, and diagnostic screenings.',
    category: 'Checkups',
    trimester: 'All',
    language: 'en',
    status: 'Published',
    viewCount: 289,
    sourceUrl: 'https://mohfw.gov.in',
    tags: ['ultrasound', 'blood tests', 'anc', 'bp'],
    body: 'The Ministry of Health & Family Welfare recommends at least 4 comprehensive ANC visits. Early registration in the first trimester allows baseline blood pressure, hemoglobin, and blood group screenings. Scans at 11-14 weeks (NT scan) and 18-20 weeks (anomaly scan) ensure healthy fetal growth.',
    createdAt: '2024-01-20T14:30:00.000Z'
  },
  {
    _id: 'res-3',
    title: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (Danger Signs in Pregnancy)',
    summary: 'ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಬೇಕಾದ ತುರ್ತು ರೋಗಲಕ್ಷಣಗಳ ಸಮಗ್ರ ಮಾಹಿತಿ.',
    category: 'Safety',
    trimester: 'All',
    language: 'kn',
    status: 'Published',
    viewCount: 198,
    sourceUrl: 'https://hfw.karnataka.gov.in',
    tags: ['ತುರ್ತು', 'ರಕ್ತಸ್ರಾವ', '108', 'ಎಚ್ಚರಿಕೆ'],
    body: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ತೀವ್ರ ರಕ್ತಸ್ರಾವ, ತೀವ್ರ ತಲೆನೋವು, ಕಣ್ಣು ಮಸುಕಾಗುವುದು, ಮುಖ ಅಥವಾ ಕೈಗಳಲ್ಲಿ ಧಿಡೀರ್ ಊತ, ಮತ್ತು ಮಗುವಿನ ಚಲನೆ ಕಡಿಮೆಯಾಗುವುದು ಗಂಭೀರ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು. ಇಂತಹ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದರೆ ತಕ್ಷಣವೇ 108 ಆಂಬುಲೆನ್ಸ್ ಕರೆ ಮಾಡಿ ಅಥವಾ ಸಮೀಪದ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.',
    createdAt: '2024-02-01T09:15:00.000Z'
  },
  {
    _id: 'res-4',
    title: 'Safe Prenatal Exercise & Pranayama',
    summary: 'Evidence-based physical activities to enhance pelvic floor strength and maternal circulation.',
    category: 'Wellness',
    trimester: 'Second',
    language: 'en',
    status: 'Published',
    viewCount: 176,
    sourceUrl: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period',
    tags: ['yoga', 'walking', 'pelvic floor', 'kegel'],
    body: 'Moderate physical activity such as brisk walking, gentle prenatal yoga, and pelvic floor strengthening (Kegel exercises) reduces back pain, eases constipation, and improves labor readiness. Avoid lying flat on your back after 16 weeks or performing high-impact sports.',
    createdAt: '2024-02-10T11:00:00.000Z'
  },
  {
    _id: 'res-5',
    title: 'सरकारी स्वास्थ्य योजनाएं (Government Maternal Schemes)',
    summary: 'जननी सुरक्षा योजना (JSY) और प्रधानमंत्री मातृ वंदना योजना (PMMVY) का लाभ कैसे उठाएं।',
    category: 'Safety',
    trimester: 'All',
    language: 'hi',
    status: 'Published',
    viewCount: 231,
    sourceUrl: 'https://pmmvy.wcd.gov.in',
    tags: ['JSY', 'PMMVY', 'सरकारी योजना', 'मातृत्व लाभ'],
    body: 'भारत सरकार गर्भवती महिलाओं को संस्थागत प्रसव के लिए वित्तीय सहायता और पोषण सहायता प्रदान करती है। निकटतम आंगनवाड़ी केंद्र या आशा कार्यकर्ता से संपर्क करके मातृ एवं शिशु सुरक्षा (MCP) कार्ड बनवाएं और सरकारी अस्पताल में निःशुल्क जांच कराएं।',
    createdAt: '2024-02-15T08:45:00.000Z'
  },
  {
    _id: 'res-6',
    title: 'Postpartum Mental Wellness & Healing',
    summary: 'Understanding the baby blues, postpartum depression symptoms, and emotional support networks.',
    category: 'Postpartum',
    trimester: 'Postpartum',
    language: 'en',
    status: 'Draft',
    viewCount: 45,
    sourceUrl: 'https://www.nimhans.ac.in',
    tags: ['mental health', 'postpartum', 'support'],
    body: 'Hormonal fluctuations following birth can cause the "baby blues" in the first 2 weeks. However, persistent sadness, inability to bond, or extreme anxiety may indicate postpartum depression. Family support and clinical guidance are vital for maternal recovery.',
    createdAt: '2024-02-20T16:20:00.000Z'
  },
  {
    _id: 'res-7',
    title: 'தாய்ப்பால் கொடுப்பதற்கான வழிகாட்டி (Breastfeeding Guide)',
    summary: 'முதல் மணிநேர தாய்ப்பால் மற்றும் சரியான ஊட்டச்சத்து முறைகள்.',
    category: 'Wellness',
    trimester: 'Postpartum',
    language: 'ta',
    status: 'Draft',
    viewCount: 62,
    sourceUrl: 'https://www.who.int/health-topics/breastfeeding',
    tags: ['தாய்ப்பால்', 'சீம்பால்', 'குழந்தை நலம்'],
    body: 'பிரசவம் முடிந்த முதல் மணி நேரத்திற்குள் தாய்ப்பால் (சீம்பால் / Colostrum) கொடுப்பது குழந்தையின் நோய் எதிர்ப்பு சக்தியை அதிகரிக்கிறது. முதல் 6 மாதங்களுக்கு பிரத்யேக தாய்ப்பால் மட்டுமே போதுமானது.',
    createdAt: '2024-02-22T13:10:00.000Z'
  }
];

const CATEGORIES = ['All', 'Nutrition', 'Checkups', 'Safety', 'Wellness', 'Postpartum'];
const TRIMESTERS = ['All', 'First', 'Second', 'Third', 'Postpartum'];
const STATUSES = ['All', 'Published', 'Draft', 'Archived'];
const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)', flag: '🇮🇳' },
  { code: 'hi', name: 'Hindi (हिन्दी)', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil (தமிழ்)', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu (తెలుగు)', flag: '🇮🇳' },
];

export default function AdminResourcesPage() {
  const [resources, setResources] = useState(DEMO_RESOURCES);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState('');

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    body: '',
    category: 'Nutrition',
    trimester: 'All',
    language: 'en',
    status: 'Published',
    sourceUrl: '',
    tags: ''
  });
  const [formErrors, setFormErrors] = useState({});

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Fetch from API
  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/resources');
      if (res.data?.resources && res.data.resources.length > 0) {
        setResources(res.data.resources);
      }
    } catch (err) {
      // Keep demo resources
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // Filtered resources
  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      const matchesSearch =
        res.title.toLowerCase().includes(search.toLowerCase()) ||
        res.summary?.toLowerCase().includes(search.toLowerCase()) ||
        res.body?.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || res.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || res.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [resources, search, categoryFilter, statusFilter]);

  // Open Create Modal
  const handleOpenCreate = () => {
    setEditingResource(null);
    setFormData({
      title: '',
      summary: '',
      body: '',
      category: 'Nutrition',
      trimester: 'All',
      language: 'en',
      status: 'Published',
      sourceUrl: '',
      tags: ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (res) => {
    setEditingResource(res);
    setFormData({
      title: res.title,
      summary: res.summary || '',
      body: res.body || '',
      category: res.category || 'Nutrition',
      trimester: res.trimester || 'All',
      language: res.language || 'en',
      status: res.status || 'Published',
      sourceUrl: res.sourceUrl || '',
      tags: Array.isArray(res.tags) ? res.tags.join(', ') : ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  // Submit Create or Edit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.body.trim()) errors.body = 'Resource body content is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const payload = {
      ...formData,
      tags: formData.tags
        ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        : [],
    };

    if (editingResource) {
      // UPDATE
      try {
        await axios.put(`/api/resources/${editingResource._id}`, payload);
      } catch (err) {
        // Fallback update
      }

      setResources(prev =>
        prev.map(r => (r._id === editingResource._id ? { ...r, ...payload, updatedAt: new Date().toISOString() } : r))
      );
      showToast('Health resource updated successfully.');
    } else {
      // CREATE
      const newId = `res-${Date.now()}`;
      try {
        await axios.post('/api/resources', payload);
      } catch (err) {
        // Fallback create
      }

      const created = {
        _id: newId,
        ...payload,
        viewCount: 0,
        createdAt: new Date().toISOString()
      };
      setResources(prev => [created, ...prev]);
      showToast('New health resource published.');
    }

    setIsModalOpen(false);
  };

  // Delete Resource
  const handleDelete = async () => {
    if (!deleteCandidate) return;
    try {
      await axios.delete(`/api/resources/${deleteCandidate._id}`);
    } catch (err) {
      // Fallback
    }

    setResources(prev => prev.filter(r => r._id !== deleteCandidate._id));
    showToast(`"${deleteCandidate.title}" has been deleted.`);
    setDeleteCandidate(null);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0' }}>
      <AdminSidebar />

      <main style={{ flex: 1, overflowY: 'auto', padding: '32px 36px', minWidth: 0 }}>
        {/* Toast */}
        {toastMessage && (
          <div style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            background: '#2D1B2E',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '9999px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem',
            fontFamily: "'Inter', sans-serif"
          }}>
            <Check size={18} color="#88A989" />
            {toastMessage}
          </div>
        )}

        {/* Top Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '28px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '2rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: 0,
                lineHeight: 1.2
              }}>
                Health Resources
              </h1>
              <span style={{
                background: '#FDE8F0',
                color: DEEP_ROSE,
                fontWeight: 700,
                fontSize: '0.82rem',
                padding: '4px 12px',
                borderRadius: '9999px'
              }}>
                {resources.length} Articles
              </span>
            </div>
            <p style={{
              margin: 0,
              fontSize: '0.95rem',
              color: '#5C4A5C',
              fontFamily: "'Inter', sans-serif"
            }}>
              Curate, edit, and publish verified clinical maternal education and government guides.
            </p>
          </div>

          <button
            onClick={handleOpenCreate}
            className="btn-primary"
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            <Plus size={18} />
            <span>Add Resource</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div
          className="sakhi-card"
          style={{
            padding: '18px 24px',
            background: 'white',
            borderRadius: '16px',
            border: '1px solid rgba(249, 199, 219, 0.3)',
            boxShadow: '0 4px 20px rgba(167, 78, 120, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '24px'
          }}
        >
          {/* Search Input */}
          <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '380px' }}>
            <Search
              size={18}
              color="#9B8A9B"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search guides, tags, keywords..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="sakhi-input"
              style={{
                paddingLeft: '40px',
                paddingTop: '9px',
                paddingBottom: '9px',
                fontSize: '0.88rem',
                borderRadius: '9999px',
                border: '1.5px solid #F0D8E8'
              }}
            />
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={16} color="#9B8A9B" />
              <span style={{ fontSize: '0.82rem', color: '#5C4A5C', fontWeight: 600 }}>Category:</span>
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                style={{
                  padding: '7px 12px',
                  borderRadius: '10px',
                  border: '1px solid #F0D8E8',
                  background: '#FFF8F0',
                  color: '#2D1B2E',
                  fontSize: '0.85rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.82rem', color: '#5C4A5C', fontWeight: 600 }}>Status:</span>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                style={{
                  padding: '7px 12px',
                  borderRadius: '10px',
                  border: '1px solid #F0D8E8',
                  background: '#FFF8F0',
                  color: '#2D1B2E',
                  fontSize: '0.85rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {(search || categoryFilter !== 'All' || statusFilter !== 'All') && (
              <button
                onClick={() => { setSearch(''); setCategoryFilter('All'); setStatusFilter('All'); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: DEEP_ROSE,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Resources Table */}
        <div
          className="sakhi-card"
          style={{
            background: 'white',
            borderRadius: '20px',
            border: '1px solid rgba(249, 199, 219, 0.3)',
            boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
            overflow: 'hidden'
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '820px' }}>
              <thead>
                <tr style={{ background: '#FFF8F0', borderBottom: '1px solid #FDE8F0' }}>
                  <th style={{ padding: '14px 20px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Title & Description</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Trimester</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Language</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredResources.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#9B8A9B' }}>
                      <BookOpen size={36} color="#C77BA7" style={{ marginBottom: '8px' }} />
                      <p style={{ margin: 0, fontSize: '0.95rem' }}>No resources match your filter criteria.</p>
                    </td>
                  </tr>
                ) : (
                  filteredResources.map(resource => {
                    const langObj = LANGUAGES.find(l => l.code === resource.language) || { name: resource.language, flag: '🌐' };

                    // Status badge styles: Published=green, Draft=amber, Archived=gray
                    let statusBg = '#D1FAE5';
                    let statusColor = '#059669';
                    if (resource.status === 'Draft') {
                      statusBg = '#FEF3C7';
                      statusColor = '#D97706';
                    } else if (resource.status === 'Archived') {
                      statusBg = '#F3F4F6';
                      statusColor = '#6B7280';
                    }

                    return (
                      <tr
                        key={resource._id}
                        style={{
                          borderBottom: '1px solid #FFF1F5',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#FFFDFB'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        {/* Title & Summary */}
                        <td style={{ padding: '16px 20px', maxWidth: '300px' }}>
                          <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.92rem', marginBottom: '4px' }}>
                            {resource.title}
                          </div>
                          <div style={{
                            color: '#5C4A5C',
                            fontSize: '0.78rem',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            lineHeight: 1.4
                          }}>
                            {resource.summary || resource.body}
                          </div>
                          {resource.tags && resource.tags.length > 0 && (
                            <div style={{ display: 'flex', gap: '4px', marginTop: '6px', flexWrap: 'wrap' }}>
                              {resource.tags.slice(0, 3).map(tag => (
                                <span key={tag} style={{
                                  fontSize: '0.7rem',
                                  background: '#FFF1F5',
                                  color: DEEP_ROSE,
                                  padding: '1px 6px',
                                  borderRadius: '6px'
                                }}>
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>

                        {/* Category */}
                        <td style={{ padding: '16px 18px' }}>
                          <span style={{
                            display: 'inline-block',
                            padding: '3px 10px',
                            borderRadius: '9999px',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            background: '#FDE8F0',
                            color: DEEP_ROSE
                          }}>
                            {resource.category}
                          </span>
                        </td>

                        {/* Trimester */}
                        <td style={{ padding: '16px 18px', fontSize: '0.82rem', color: '#5C4A5C' }}>
                          {resource.trimester === 'All' ? 'All Trimesters' : `${resource.trimester} Trimester`}
                        </td>

                        {/* Language */}
                        <td style={{ padding: '16px 18px' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.82rem',
                            color: '#2D1B2E'
                          }}>
                            <span>{langObj.flag}</span>
                            <span>{langObj.name.split(' ')[0]}</span>
                          </span>
                        </td>

                        {/* Status Badge */}
                        <td style={{ padding: '16px 18px' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '3px 10px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: statusBg,
                            color: statusColor
                          }}>
                            {resource.status === 'Published' && <CheckCircle2 size={12} />}
                            {resource.status === 'Draft' && <Clock size={12} />}
                            {resource.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td style={{ padding: '16px 18px', textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            {resource.sourceUrl && (
                              <a
                                href={resource.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                title="View Reference Source"
                                style={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: '8px',
                                  background: '#FFF1F5',
                                  color: '#5C4A5C',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  textDecoration: 'none'
                                }}
                              >
                                <ExternalLink size={14} />
                              </a>
                            )}

                            <button
                              onClick={() => handleOpenEdit(resource)}
                              title="Edit Resource"
                              style={{
                                width: 32,
                                height: 32,
                                borderRadius: '8px',
                                background: '#FFF1F5',
                                border: 'none',
                                color: DEEP_ROSE,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={e => e.currentTarget.style.background = '#FDE8F0'}
                              onMouseLeave={e => e.currentTarget.style.background = '#FFF1F5'}
                            >
                              <Edit2 size={14} />
                            </button>

                            <button
                              onClick={() => setDeleteCandidate(resource)}
                              title="Delete Resource"
                              style={{
                                width: 32,
                                height: 32,
                                borderRadius: '8px',
                                background: '#FFF1F5',
                                border: 'none',
                                color: '#DC2626',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
                              onMouseLeave={e => e.currentTarget.style.background = '#FFF1F5'}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create / Edit Resource Modal */}
        {isModalOpen && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(45, 27, 46, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '24px',
              maxWidth: '620px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '28px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
              position: 'relative'
            }}>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#FDE8F0',
                  border: 'none',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: DEEP_ROSE
                }}
              >
                <X size={16} />
              </button>

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: '0 0 6px 0'
              }}>
                {editingResource ? 'Edit Health Resource' : 'Add New Health Resource'}
              </h3>
              <p style={{ margin: '0 0 20px 0', fontSize: '0.85rem', color: '#9B8A9B' }}>
                Ensure all content aligns with WHO and MoHFW clinical guidelines.
              </p>

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '22px' }}>
                  {/* Title */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Article Title *
                    </label>
                    <input
                      type="text"
                      className="sakhi-input"
                      placeholder="e.g. Iron Supplementation in Pregnancy"
                      value={formData.title}
                      onChange={e => setFormData({ ...formData, title: e.target.value })}
                      style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                    />
                    {formErrors.title && (
                      <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>{formErrors.title}</span>
                    )}
                  </div>

                  {/* Summary / Excerpt */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Short Summary / Overview
                    </label>
                    <input
                      type="text"
                      className="sakhi-input"
                      placeholder="Brief 1-2 sentence description for quick previews"
                      value={formData.summary}
                      onChange={e => setFormData({ ...formData, summary: e.target.value })}
                      style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                    />
                  </div>

                  {/* Body Textarea */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Article Body Content *
                    </label>
                    <textarea
                      rows={5}
                      className="sakhi-input"
                      placeholder="Write comprehensive, compassionate, and accurate maternal guidance..."
                      value={formData.body}
                      onChange={e => setFormData({ ...formData, body: e.target.value })}
                      style={{ padding: '12px 14px', fontSize: '0.88rem', resize: 'vertical' }}
                    />
                    {formErrors.body && (
                      <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>{formErrors.body}</span>
                    )}
                  </div>

                  {/* Category, Trimester, Language Row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 10px',
                          borderRadius: '12px',
                          border: '2px solid #F0D8E8',
                          background: 'white',
                          fontSize: '0.88rem'
                        }}
                      >
                        {CATEGORIES.filter(c => c !== 'All').map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Trimester
                      </label>
                      <select
                        value={formData.trimester}
                        onChange={e => setFormData({ ...formData, trimester: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 10px',
                          borderRadius: '12px',
                          border: '2px solid #F0D8E8',
                          background: 'white',
                          fontSize: '0.88rem'
                        }}
                      >
                        {TRIMESTERS.map(t => (
                          <option key={t} value={t}>{t === 'All' ? 'All Trimesters' : `${t} Trimester`}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Language
                      </label>
                      <select
                        value={formData.language}
                        onChange={e => setFormData({ ...formData, language: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 10px',
                          borderRadius: '12px',
                          border: '2px solid #F0D8E8',
                          background: 'white',
                          fontSize: '0.88rem'
                        }}
                      >
                        {LANGUAGES.map(l => (
                          <option key={l.code} value={l.code}>{l.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Status, Source URL Row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Publication Status
                      </label>
                      <select
                        value={formData.status}
                        onChange={e => setFormData({ ...formData, status: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 10px',
                          borderRadius: '12px',
                          border: '2px solid #F0D8E8',
                          background: 'white',
                          fontSize: '0.88rem'
                        }}
                      >
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Clinical Reference URL
                      </label>
                      <input
                        type="url"
                        className="sakhi-input"
                        placeholder="https://www.who.int/... or mohfw.gov.in"
                        value={formData.sourceUrl}
                        onChange={e => setFormData({ ...formData, sourceUrl: e.target.value })}
                        style={{ padding: '9px 12px', fontSize: '0.88rem' }}
                      />
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      className="sakhi-input"
                      placeholder="e.g. nutrition, iron, anemia, supplements"
                      value={formData.tags}
                      onChange={e => setFormData({ ...formData, tags: e.target.value })}
                      style={{ padding: '9px 14px', fontSize: '0.88rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-secondary"
                    style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ padding: '10px 24px', fontSize: '0.85rem' }}
                  >
                    {editingResource ? 'Save Changes' : 'Publish Resource'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteCandidate && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(45, 27, 46, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '24px',
              maxWidth: '440px',
              width: '100%',
              padding: '28px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
              textAlign: 'center'
            }}>
              <div style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: '#FEE2E2',
                color: '#DC2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px'
              }}>
                <AlertTriangle size={24} />
              </div>

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: '0 0 8px 0'
              }}>
                Delete Health Resource?
              </h3>

              <p style={{ margin: '0 0 20px 0', fontSize: '0.88rem', color: '#5C4A5C', lineHeight: 1.5 }}>
                Are you sure you want to delete <strong>"{deleteCandidate.title}"</strong>? This action cannot be undone.
              </p>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button
                  onClick={() => setDeleteCandidate(null)}
                  className="btn-secondary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  style={{
                    padding: '10px 22px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: '#DC2626',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  Delete Resource
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
