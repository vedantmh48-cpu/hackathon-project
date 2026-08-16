import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastContainer } from './components/common/ToastContainer';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { TouristLayout } from './layouts/TouristLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { SafetyFeaturesPage } from './pages/public/SafetyFeaturesPage';
import { EmergencySupportPage, AboutPage, ContactPage } from './pages/public/OtherPublicPages';

// Auth Pages
import { TouristRegisterPage, TouristLoginPage, AdminLoginPage } from './pages/auth/AuthPages';

// Tourist Pages
import { TouristDashboardPage } from './pages/tourist/TouristDashboardPage';
import { TouristLiveLocationPage } from './pages/tourist/TouristLiveLocationPage';
import { FamilyCirclePage } from './pages/tourist/FamilyCirclePage';
import {
  TouristProfilePage,
  TouristTripPage,
  TouristHistoryPage,
  TouristAlertsPage,
  TouristSosPage,
  TouristSettingsPage,
} from './pages/tourist/OtherTouristPages';

// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminEmergenciesPage, AdminTouristsPage } from './pages/admin/AdminCorePages';
import {
  AdminLiveMapPage,
  AdminDeploymentsPage,
  AdminResponseTeamsPage,
  AdminAlertsHubPage,
  AdminAnalyticsPage,
  AdminReportsPage,
  AdminAuditLogsPage,
  AdminSettingsPage,
} from './pages/admin/AdminRemainingPages';

export function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-blue-600 selection:text-white">
          <Routes>
            {/* 1. Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/safety-features" element={<SafetyFeaturesPage />} />
              <Route path="/emergency-support" element={<EmergencySupportPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<TouristLoginPage />} />
              <Route path="/register" element={<TouristRegisterPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
            </Route>

            {/* 2. Tourist Portal Routes */}
            <Route path="/tourist" element={<TouristLayout />}>
              <Route index element={<Navigate to="/tourist/dashboard" replace />} />
              <Route path="dashboard" element={<TouristDashboardPage />} />
              <Route path="live-location" element={<TouristLiveLocationPage />} />
              <Route path="family-circle" element={<FamilyCirclePage />} />
              <Route path="sos" element={<TouristSosPage />} />
              <Route path="trip" element={<TouristTripPage />} />
              <Route path="profile" element={<TouristProfilePage />} />
              <Route path="history" element={<TouristHistoryPage />} />
              <Route path="alerts" element={<TouristAlertsPage />} />
              <Route path="settings" element={<TouristSettingsPage />} />
            </Route>

            {/* 3. Admin Command Center Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="tourists" element={<AdminTouristsPage />} />
              <Route path="live-map" element={<AdminLiveMapPage />} />
              <Route path="emergencies" element={<AdminEmergenciesPage />} />
              <Route path="deployments" element={<AdminDeploymentsPage />} />
              <Route path="response-teams" element={<AdminResponseTeamsPage />} />
              <Route path="alerts" element={<AdminAlertsHubPage />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
              <Route path="reports" element={<AdminReportsPage />} />
              <Route path="audit-logs" element={<AdminAuditLogsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Persistent Global Components */}
          <ToastContainer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
