import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProtectedRoute, AdminRoute, PublicOnlyRoute } from './components/layout/RouteGuards';

// Public pages
const HomePage = lazy(() => import('./pages/public/HomePage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const FeaturesPage = lazy(() => import('./pages/public/FeaturesPage'));
const HowItWorksPage = lazy(() => import('./pages/public/HowItWorksPage'));
const LanguageSupportPage = lazy(() => import('./pages/public/LanguageSupportPage'));
const PublicResourcesPage = lazy(() => import('./pages/public/PublicResourcesPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const LoginPage = lazy(() => import('./pages/public/LoginPage'));
const RegisterPage = lazy(() => import('./pages/public/RegisterPage'));

// User dashboard pages
const DashboardPage = lazy(() => import('./pages/user/DashboardPage'));
const AIAssistantPage = lazy(() => import('./pages/user/AIAssistantPage'));
const SymptomCheckerPage = lazy(() => import('./pages/user/SymptomCheckerPage'));
const MisinformationCheckerPage = lazy(() => import('./pages/user/MisinformationCheckerPage'));
const UserResourcesPage = lazy(() => import('./pages/user/UserResourcesPage'));
const MyPregnancyPage = lazy(() => import('./pages/user/MyPregnancyPage'));
const ChatHistoryPage = lazy(() => import('./pages/user/ChatHistoryPage'));
const ProfilePage = lazy(() => import('./pages/user/ProfilePage'));

// Admin pages
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'));
const AdminResourcesPage = lazy(() => import('./pages/admin/AdminResourcesPage'));
const AdminClaimsPage = lazy(() => import('./pages/admin/AdminClaimsPage'));
const AdminSymptomsPage = lazy(() => import('./pages/admin/AdminSymptomsPage'));
const AdminLanguagesPage = lazy(() => import('./pages/admin/AdminLanguagesPage'));
const AdminFeedbackPage = lazy(() => import('./pages/admin/AdminFeedbackPage'));
const AdminReportsPage = lazy(() => import('./pages/admin/AdminReportsPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));

// Global loading fallback
function PageLoader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#FFF8F0' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 52, height: 52,
          border: '3px solid #F9C7DB',
          borderTopColor: '#A84E78',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
          margin: '0 auto 16px'
        }} />
        <p style={{ fontFamily: "'Playfair Display', serif", color: '#C77BA7', fontSize: '1.1rem' }}>
          Loading Sakhi Care AI...
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* ── Public Routes ── */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/language-support" element={<LanguageSupportPage />} />
              <Route path="/resources" element={<PublicResourcesPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* ── Auth Routes (redirect if already logged in) ── */}
              <Route element={<PublicOnlyRoute />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Route>

              {/* ── Protected User Routes ── */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/dashboard/ai-assistant" element={<AIAssistantPage />} />
                <Route path="/dashboard/symptoms" element={<SymptomCheckerPage />} />
                <Route path="/dashboard/misinfo" element={<MisinformationCheckerPage />} />
                <Route path="/dashboard/resources" element={<UserResourcesPage />} />
                <Route path="/dashboard/my-pregnancy" element={<MyPregnancyPage />} />
                <Route path="/dashboard/chat-history" element={<ChatHistoryPage />} />
                <Route path="/dashboard/profile" element={<ProfilePage />} />
              </Route>

              {/* ── Protected Admin Routes ── */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/users" element={<AdminUsersPage />} />
                <Route path="/admin/resources" element={<AdminResourcesPage />} />
                <Route path="/admin/claims" element={<AdminClaimsPage />} />
                <Route path="/admin/symptoms" element={<AdminSymptomsPage />} />
                <Route path="/admin/languages" element={<AdminLanguagesPage />} />
                <Route path="/admin/feedback" element={<AdminFeedbackPage />} />
                <Route path="/admin/reports" element={<AdminReportsPage />} />
                <Route path="/admin/settings" element={<AdminSettingsPage />} />
              </Route>

              {/* ── Catch-all ── */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
