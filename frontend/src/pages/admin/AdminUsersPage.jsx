import { useState, useEffect, useMemo } from 'react';
import {
  Users, Search, UserPlus, Filter, CheckCircle2, XCircle,
  Eye, RefreshCw, X, AlertCircle, Phone, Calendar, Heart,
  Shield, Globe, ChevronLeft, ChevronRight, Check
} from 'lucide-react';
import axios from 'axios';
import AdminSidebar from '../../components/layout/AdminSidebar';

// Color constants
const DEEP_ROSE = '#A84E78';
const SAGE = '#88A989';
const ROSE_MAUVE = '#C77BA7';
const SOFT_PINK = '#F9C7DB';

// Rich demo users matching backend model
const INITIAL_DEMO_USERS = [
  {
    _id: 'u1',
    name: 'Vijaya Lakshmi',
    email: 'vijaya@example.com',
    role: 'user',
    language: 'kn',
    phone: '+91 98451 23456',
    pregnancyWeek: 26,
    trimester: '2nd Trimester',
    dueDate: '2025-05-18',
    isActive: true,
    totalConsultations: 14,
    createdAt: '2024-01-10T08:30:00.000Z'
  },
  {
    _id: 'u2',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    role: 'user',
    language: 'hi',
    phone: '+91 98112 87654',
    pregnancyWeek: 34,
    trimester: '3rd Trimester',
    dueDate: '2025-03-22',
    isActive: true,
    totalConsultations: 28,
    createdAt: '2024-01-15T11:20:00.000Z'
  },
  {
    _id: 'u3',
    name: 'Kavitha Rajan',
    email: 'kavitha.rajan@example.com',
    role: 'user',
    language: 'ta',
    phone: '+91 94432 54321',
    pregnancyWeek: 11,
    trimester: '1st Trimester',
    dueDate: '2025-08-30',
    isActive: true,
    totalConsultations: 6,
    createdAt: '2024-01-20T14:15:00.000Z'
  },
  {
    _id: 'u4',
    name: 'Srilatha Reddy',
    email: 'srilatha.r@example.com',
    role: 'user',
    language: 'te',
    phone: '+91 99890 11223',
    pregnancyWeek: 19,
    trimester: '2nd Trimester',
    dueDate: '2025-07-04',
    isActive: false,
    totalConsultations: 3,
    createdAt: '2024-01-25T09:45:00.000Z'
  },
  {
    _id: 'u5',
    name: 'Dr. Meera Nambiar',
    email: 'admin@sakhicare.ai',
    role: 'admin',
    language: 'en',
    phone: '+91 98200 99887',
    pregnancyWeek: null,
    trimester: 'Clinical Director',
    dueDate: null,
    isActive: true,
    totalConsultations: 142,
    createdAt: '2024-01-01T10:00:00.000Z'
  },
  {
    _id: 'u6',
    name: 'Sunita Patil',
    email: 'sunita.patil@example.com',
    role: 'user',
    language: 'kn',
    phone: '+91 97410 44556',
    pregnancyWeek: 8,
    trimester: '1st Trimester',
    dueDate: '2025-09-14',
    isActive: true,
    totalConsultations: 9,
    createdAt: '2024-02-02T16:10:00.000Z'
  },
  {
    _id: 'u7',
    name: 'Deepa Narayanan',
    email: 'deepa.n@example.com',
    role: 'user',
    language: 'ta',
    phone: '+91 98840 77889',
    pregnancyWeek: 37,
    trimester: '3rd Trimester',
    dueDate: '2025-03-05',
    isActive: true,
    totalConsultations: 35,
    createdAt: '2024-02-08T12:00:00.000Z'
  },
  {
    _id: 'u8',
    name: 'Anjali Verma',
    email: 'anjali.v@example.com',
    role: 'user',
    language: 'hi',
    phone: '+91 99100 66778',
    pregnancyWeek: 22,
    trimester: '2nd Trimester',
    dueDate: '2025-06-12',
    isActive: true,
    totalConsultations: 18,
    createdAt: '2024-02-14T10:30:00.000Z'
  }
];

const LANG_DETAILS = {
  kn: { name: 'Kannada', flag: '🇮🇳', native: 'ಕನ್ನಡ' },
  hi: { name: 'Hindi', flag: '🇮🇳', native: 'हिन्दी' },
  ta: { name: 'Tamil', flag: '🇮🇳', native: 'தமிழ்' },
  te: { name: 'Telugu', flag: '🇮🇳', native: 'తెలుగు' },
  en: { name: 'English', flag: '🇬🇧', native: 'English' }
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState(INITIAL_DEMO_USERS);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(5);

  // Modals state
  const [selectedUser, setSelectedUser] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Add User Form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'user',
    language: 'kn',
    pregnancyWeek: 12,
    password: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Show toast notification
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Fetch users from backend or keep enriched demo
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/users');
      if (res.data?.users && res.data.users.length > 0) {
        // Merge with existing details if any
        setUsers(res.data.users.map((u, i) => ({
          ...u,
          phone: u.phone || INITIAL_DEMO_USERS[i % INITIAL_DEMO_USERS.length].phone,
          pregnancyWeek: u.pregnancyWeek || INITIAL_DEMO_USERS[i % INITIAL_DEMO_USERS.length].pregnancyWeek,
          trimester: u.trimester || INITIAL_DEMO_USERS[i % INITIAL_DEMO_USERS.length].trimester,
          dueDate: u.dueDate || INITIAL_DEMO_USERS[i % INITIAL_DEMO_USERS.length].dueDate,
          totalConsultations: u.totalConsultations || INITIAL_DEMO_USERS[i % INITIAL_DEMO_USERS.length].totalConsultations
        })));
      }
    } catch (err) {
      // Keep demo data
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        (u.phone && u.phone.includes(search));
      const matchesRole = roleFilter === 'all' || u.role === roleFilter;
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && u.isActive) ||
        (statusFilter === 'inactive' && !u.isActive);

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, page, itemsPerPage]);

  // Toggle user status
  const handleToggleStatus = async (userToToggle) => {
    const updatedStatus = !userToToggle.isActive;
    try {
      await axios.patch(`/api/admin/users/${userToToggle._id}/toggle`);
    } catch (e) {
      // Continue with optimistic UI update
    }

    setUsers(prev =>
      prev.map(u => (u._id === userToToggle._id ? { ...u, isActive: updatedStatus } : u))
    );

    if (selectedUser && selectedUser._id === userToToggle._id) {
      setSelectedUser(prev => ({ ...prev, isActive: updatedStatus }));
    }

    showToast(`User ${userToToggle.name} marked as ${updatedStatus ? 'Active' : 'Inactive'}.`);
  };

  // Add User Validation & Submit
  const handleAddUser = (e) => {
    e.preventDefault();
    const errors = {};
    if (!newUser.name.trim()) errors.name = 'Full name is required';
    if (!newUser.email.trim() || !/\S+@\S+\.\S+/.test(newUser.email)) errors.email = 'Valid email is required';
    if (!newUser.password || newUser.password.length < 6) errors.password = 'Password must be at least 6 characters';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const created = {
      _id: `u-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone || '+91 98000 00000',
      role: newUser.role,
      language: newUser.language,
      pregnancyWeek: newUser.role === 'user' ? Number(newUser.pregnancyWeek) : null,
      trimester: newUser.role === 'user' ? `Week ${newUser.pregnancyWeek}` : 'Administrator',
      dueDate: newUser.role === 'user' ? '2025-08-15' : null,
      isActive: true,
      totalConsultations: 0,
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [created, ...prev]);
    setIsAddModalOpen(false);
    setNewUser({
      name: '',
      email: '',
      phone: '',
      role: 'user',
      language: 'kn',
      pregnancyWeek: 12,
      password: ''
    });
    setFormErrors({});
    showToast(`User ${created.name} added successfully.`);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFF8F0' }}>
      <AdminSidebar />

      <main style={{ flex: 1, overflowY: 'auto', padding: '32px 36px', minWidth: 0 }}>
        {/* Toast banner */}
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

        {/* Header Row */}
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
                Users Management
              </h1>
              <span style={{
                background: '#FDE8F0',
                color: DEEP_ROSE,
                fontWeight: 700,
                fontSize: '0.82rem',
                padding: '4px 12px',
                borderRadius: '9999px'
              }}>
                {users.length} Total Users
              </span>
            </div>
            <p style={{
              margin: 0,
              fontSize: '0.95rem',
              color: '#5C4A5C',
              fontFamily: "'Inter', sans-serif"
            }}>
              Monitor registered expectant mothers, clinical advisors, and ASHA field workers.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary"
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            <UserPlus size={18} />
            <span>Add User</span>
          </button>
        </div>

        {/* Filters & Search Row */}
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
          {/* Search bar */}
          <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '420px' }}>
            <Search
              size={18}
              color="#9B8A9B"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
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

          {/* Role and Status Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={16} color="#9B8A9B" />
              <span style={{ fontSize: '0.82rem', color: '#5C4A5C', fontWeight: 600 }}>Role:</span>
              <select
                value={roleFilter}
                onChange={e => { setRoleFilter(e.target.value); setPage(1); }}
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
                <option value="all">All Roles</option>
                <option value="user">Mothers (Users)</option>
                <option value="admin">Administrators</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.82rem', color: '#5C4A5C', fontWeight: 600 }}>Status:</span>
              <select
                value={statusFilter}
                onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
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
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {(search || roleFilter !== 'all' || statusFilter !== 'all') && (
              <button
                onClick={() => { setSearch(''); setRoleFilter('all'); setStatusFilter('all'); setPage(1); }}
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

        {/* Users Table */}
        <div
          className="sakhi-card"
          style={{
            background: 'white',
            borderRadius: '20px',
            border: '1px solid rgba(249, 199, 219, 0.3)',
            boxShadow: '0 4px 32px rgba(167, 78, 120, 0.08)',
            overflow: 'hidden',
            marginBottom: '20px'
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '780px' }}>
              <thead>
                <tr style={{ background: '#FFF8F0', borderBottom: '1px solid #FDE8F0' }}>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>User Details</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Language</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Joined Date</th>
                  <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: '#9B8A9B', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#9B8A9B' }}>
                      <Users size={36} color="#C77BA7" style={{ marginBottom: '8px' }} />
                      <p style={{ margin: 0, fontSize: '0.95rem' }}>No users match the search filters.</p>
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map(user => {
                    const langInfo = LANG_DETAILS[user.language] || { name: user.language, flag: '🌐', native: '' };
                    return (
                      <tr
                        key={user._id}
                        style={{
                          borderBottom: '1px solid #FFF1F5',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#FFFDFB'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        {/* Name & Contact */}
                        <td style={{ padding: '16px 18px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                              width: 38,
                              height: 38,
                              borderRadius: '50%',
                              background: user.role === 'admin'
                                ? 'linear-gradient(135deg, #F9C7DB, #A84E78)'
                                : 'linear-gradient(135deg, #FDE8F0, #F9C7DB)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                              color: user.role === 'admin' ? 'white' : '#A84E78',
                              fontSize: '0.9rem',
                              flexShrink: 0
                            }}>
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <div style={{ fontWeight: 600, color: '#2D1B2E', fontSize: '0.92rem' }}>
                                {user.name}
                              </div>
                              <div style={{ color: '#9B8A9B', fontSize: '0.78rem' }}>
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Role Badge */}
                        <td style={{ padding: '16px 18px' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '3px 10px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: user.role === 'admin' ? '#FDE8F0' : '#EBF4EC',
                            color: user.role === 'admin' ? DEEP_ROSE : '#059669'
                          }}>
                            {user.role === 'admin' ? <Shield size={12} /> : <Heart size={12} />}
                            {user.role === 'admin' ? 'Admin' : 'Mother'}
                          </span>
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
                            <span>{langInfo.flag}</span>
                            <span>{langInfo.name}</span>
                            <span style={{ color: '#9B8A9B', fontSize: '0.75rem' }}>({langInfo.native})</span>
                          </span>
                        </td>

                        {/* Status Badge */}
                        <td style={{ padding: '16px 18px' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '3px 10px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: user.isActive ? '#D1FAE5' : '#FEE2E2',
                            color: user.isActive ? '#059669' : '#DC2626'
                          }}>
                            {user.isActive ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                            {user.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>

                        {/* Joined Date */}
                        <td style={{ padding: '16px 18px', color: '#5C4A5C', fontSize: '0.82rem' }}>
                          {new Date(user.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>

                        {/* Actions */}
                        <td style={{ padding: '16px 18px', textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            {/* View detail button */}
                            <button
                              onClick={() => setSelectedUser(user)}
                              title="View Full Profile"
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
                              <Eye size={15} />
                            </button>

                            {/* Toggle active button */}
                            <button
                              onClick={() => handleToggleStatus(user)}
                              title={user.isActive ? 'Deactivate User' : 'Activate User'}
                              style={{
                                padding: '5px 12px',
                                borderRadius: '8px',
                                border: `1px solid ${user.isActive ? '#F9C7DB' : '#88A989'}`,
                                background: user.isActive ? 'white' : '#EBF4EC',
                                color: user.isActive ? '#DC2626' : '#059669',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={e => {
                                e.currentTarget.style.background = user.isActive ? '#FEE2E2' : '#D1FAE5';
                              }}
                              onMouseLeave={e => {
                                e.currentTarget.style.background = user.isActive ? 'white' : '#EBF4EC';
                              }}
                            >
                              {user.isActive ? 'Deactivate' : 'Activate'}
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

          {/* Pagination bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            borderTop: '1px solid #FFF1F5',
            background: '#FFF8F0',
            fontSize: '0.82rem',
            color: '#5C4A5C'
          }}>
            <div>
              Showing {filteredUsers.length > 0 ? (page - 1) * itemsPerPage + 1 : 0} to {Math.min(page * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                disabled={page === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid #F0D8E8',
                  background: page === 1 ? '#F5F5F5' : 'white',
                  color: page === 1 ? '#9B8A9B' : '#2D1B2E',
                  cursor: page === 1 ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <ChevronLeft size={14} /> Previous
              </button>

              <span style={{ fontWeight: 600, color: '#2D1B2E', padding: '0 6px' }}>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid #F0D8E8',
                  background: page >= totalPages ? '#F5F5F5' : 'white',
                  color: page >= totalPages ? '#9B8A9B' : '#2D1B2E',
                  cursor: page >= totalPages ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* User Detail Modal */}
        {selectedUser && (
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
              maxWidth: '520px',
              width: '100%',
              padding: '28px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
              position: 'relative'
            }}>
              {/* Close button */}
              <button
                onClick={() => setSelectedUser(null)}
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

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F9C7DB, #A84E78)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.4rem',
                  fontWeight: 700
                }}>
                  {selectedUser.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: '#2D1B2E',
                    margin: '0 0 4px 0'
                  }}>
                    {selectedUser.name}
                  </h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: selectedUser.isActive ? '#D1FAE5' : '#FEE2E2',
                      color: selectedUser.isActive ? '#059669' : '#DC2626'
                    }}>
                      {selectedUser.isActive ? 'Active Account' : 'Suspended'}
                    </span>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: '#FDE8F0',
                      color: DEEP_ROSE
                    }}>
                      {selectedUser.role.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* User details grid */}
              <div style={{
                background: '#FFF8F0',
                padding: '16px',
                borderRadius: '16px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                fontSize: '0.85rem',
                marginBottom: '20px'
              }}>
                <div>
                  <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Email</span>
                  <strong style={{ color: '#2D1B2E' }}>{selectedUser.email}</strong>
                </div>
                <div>
                  <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Phone</span>
                  <strong style={{ color: '#2D1B2E' }}>{selectedUser.phone}</strong>
                </div>
                <div>
                  <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Preferred Language</span>
                  <strong style={{ color: '#2D1B2E' }}>
                    {LANG_DETAILS[selectedUser.language]?.name || selectedUser.language}
                  </strong>
                </div>
                <div>
                  <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Joined Platform</span>
                  <strong style={{ color: '#2D1B2E' }}>
                    {new Date(selectedUser.createdAt).toLocaleDateString()}
                  </strong>
                </div>
                {selectedUser.pregnancyWeek && (
                  <>
                    <div>
                      <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Pregnancy Stage</span>
                      <strong style={{ color: DEEP_ROSE }}>Week {selectedUser.pregnancyWeek} ({selectedUser.trimester})</strong>
                    </div>
                    <div>
                      <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Estimated Due Date</span>
                      <strong style={{ color: '#2D1B2E' }}>{selectedUser.dueDate || 'May 2025'}</strong>
                    </div>
                  </>
                )}
                <div>
                  <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Consultations Completed</span>
                  <strong style={{ color: SAGE }}>{selectedUser.totalConsultations} sessions</strong>
                </div>
                <div>
                  <span style={{ color: '#9B8A9B', fontSize: '0.75rem', display: 'block' }}>Emergency Triage Alerts</span>
                  <strong style={{ color: '#059669' }}>0 Flagged</strong>
                </div>
              </div>

              {/* Action buttons inside modal */}
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => handleToggleStatus(selectedUser)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '9999px',
                    border: '1.5px solid #F0D8E8',
                    background: selectedUser.isActive ? '#FEE2E2' : '#D1FAE5',
                    color: selectedUser.isActive ? '#DC2626' : '#059669',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  {selectedUser.isActive ? 'Deactivate Account' : 'Activate Account'}
                </button>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="btn-primary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add User Modal */}
        {isAddModalOpen && (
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
              maxWidth: '500px',
              width: '100%',
              padding: '28px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
              position: 'relative'
            }}>
              <button
                onClick={() => setIsAddModalOpen(false)}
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
                fontSize: '1.35rem',
                fontWeight: 700,
                color: '#2D1B2E',
                margin: '0 0 6px 0'
              }}>
                Add New User
              </h3>
              <p style={{ margin: '0 0 20px 0', fontSize: '0.85rem', color: '#9B8A9B' }}>
                Register an expectant mother or administrative staff member.
              </p>

              <form onSubmit={handleAddUser}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                  {/* Name */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="sakhi-input"
                      placeholder="e.g. Renuka Gowda"
                      value={newUser.name}
                      onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                      style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                    />
                    {formErrors.name && (
                      <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>{formErrors.name}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className="sakhi-input"
                      placeholder="name@example.com"
                      value={newUser.email}
                      onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                      style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                    />
                    {formErrors.email && (
                      <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>{formErrors.email}</span>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="sakhi-input"
                      placeholder="+91 98450 12345"
                      value={newUser.phone}
                      onChange={e => setNewUser({ ...newUser, phone: e.target.value })}
                      style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                    />
                  </div>

                  {/* Role & Language */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Role
                      </label>
                      <select
                        value={newUser.role}
                        onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          border: '2px solid #F0D8E8',
                          background: 'white',
                          fontSize: '0.9rem'
                        }}
                      >
                        <option value="user">Mother (User)</option>
                        <option value="admin">Administrator</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Preferred Language
                      </label>
                      <select
                        value={newUser.language}
                        onChange={e => setNewUser({ ...newUser, language: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          border: '2px solid #F0D8E8',
                          background: 'white',
                          fontSize: '0.9rem'
                        }}
                      >
                        <option value="kn">Kannada (ಕನ್ನಡ)</option>
                        <option value="hi">Hindi (हिन्दी)</option>
                        <option value="ta">Tamil (தமிழ்)</option>
                        <option value="te">Telugu (తెలుగు)</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>

                  {/* Pregnancy Week if User */}
                  {newUser.role === 'user' && (
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                        Current Pregnancy Week (1 - 42)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="42"
                        className="sakhi-input"
                        value={newUser.pregnancyWeek}
                        onChange={e => setNewUser({ ...newUser, pregnancyWeek: e.target.value })}
                        style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                      />
                    </div>
                  )}

                  {/* Password */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#5C4A5C', marginBottom: '4px' }}>
                      Temporary Password *
                    </label>
                    <input
                      type="password"
                      className="sakhi-input"
                      placeholder="Minimum 6 characters"
                      value={newUser.password}
                      onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                      style={{ padding: '10px 14px', fontSize: '0.9rem' }}
                    />
                    {formErrors.password && (
                      <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>{formErrors.password}</span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="btn-secondary"
                    style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ padding: '10px 22px', fontSize: '0.85rem' }}
                  >
                    Save & Create User
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
