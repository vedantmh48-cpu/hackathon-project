import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Shield,
  Home,
  MapPin,
  Compass,
  AlertTriangle,
  History,
  Bell,
  User,
  Settings,
  Radio,
  LogOut,
  ChevronDown,
  Lock,
  Menu,
  X,
  PhoneCall,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SosModal } from '../components/emergency/SosModal';

export const TouristLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentTourist, notifications, logout, switchUserRole } = useApp();
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const touristNotifs = notifications.filter(
    (n) => n.recipientRole === 'ALL' || (n.recipientRole === 'TOURIST' && (!n.recipientId || n.recipientId === currentTourist?.id))
  );
  const unreadCount = touristNotifs.filter((n) => !n.read).length;

  const isEmergency = currentTourist?.safetyStatus === 'EMERGENCY';

  const navItems = [
    { label: 'Dashboard', path: '/tourist/dashboard', icon: <Home className="w-4 h-4" /> },
    { label: 'Live Location', path: '/tourist/live-location', icon: <MapPin className="w-4 h-4" /> },
    { label: 'Family Circle', path: '/tourist/family-circle', icon: <Users className="w-4 h-4" /> },
    { label: 'My Trip', path: '/tourist/trip', icon: <Compass className="w-4 h-4" /> },
    { label: 'Safety Alerts', path: '/tourist/alerts', icon: <AlertTriangle className="w-4 h-4" /> },
    { label: 'Emergency History', path: '/tourist/history', icon: <History className="w-4 h-4" /> },
    { label: 'Profile & ID', path: '/tourist/profile', icon: <User className="w-4 h-4" /> },
    { label: 'Settings', path: '/tourist/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900 pb-16 lg:pb-0">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo & Safety Badge */}
          <div className="flex items-center gap-3">
            <Link to="/tourist/dashboard" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                <Shield className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <span className="font-extrabold text-slate-950 text-sm tracking-tight">TOURIST SAFETY</span>
                <span className="hidden sm:inline-block ml-1.5 px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">
                  PORTAL
                </span>
              </div>
            </Link>

            {/* Current Status Pill */}
            <div
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                isEmergency
                  ? 'bg-red-50 text-red-700 border-red-200 animate-pulse'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isEmergency ? 'bg-red-600 animate-ping' : 'bg-emerald-500 animate-safe-pulse'
                }`}
              ></span>
              <span>{isEmergency ? 'EMERGENCY ACTIVE' : 'YOU ARE SAFE'}</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold text-slate-600">
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  location.pathname === item.path
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            {/* SOS Action Button */}
            <button
              onClick={() => setSosModalOpen(true)}
              className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black tracking-wide shadow-md flex items-center gap-1.5 animate-sos-pulse"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>SOS</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 relative transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-600 ring-2 ring-white"></span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between border-b pb-2 mb-2">
                    <span className="font-bold text-xs text-slate-900">Safety & Incident Notifications</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">
                      {touristNotifs.length} total
                    </span>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {touristNotifs.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-4">No notifications.</p>
                    ) : (
                      touristNotifs.map((notif) => (
                        <div key={notif.id} className="p-2.5 rounded-xl bg-slate-50 border text-xs space-y-1">
                          <div className="font-semibold text-slate-900">{notif.title}</div>
                          <p className="text-slate-600 text-[11px]">{notif.message}</p>
                          <span className="text-[10px] text-slate-400 font-mono">{notif.timestamp}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown / Avatar */}
            <Link
              to="/tourist/profile"
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <img
                src={currentTourist?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                alt={currentTourist?.fullName}
                className="w-7 h-7 rounded-full object-cover border border-slate-300"
              />
              <span className="hidden md:inline text-xs font-semibold text-slate-800">
                {currentTourist?.fullName?.split(' ')[0] || 'Rahul'}
              </span>
            </Link>

            {/* Switch to Admin Quick Button */}
            <button
              onClick={() => {
                switchUserRole('ADMIN');
                navigate('/admin/dashboard');
              }}
              title="Switch to Admin Command Center"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold transition-colors"
            >
              <Lock className="w-3 h-3 text-amber-400" />
              <span>Admin View</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Tourist Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-40 px-2 py-1.5 flex items-center justify-around">
        <Link
          to="/tourist/dashboard"
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold ${
            location.pathname === '/tourist/dashboard' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>
        <Link
          to="/tourist/live-location"
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold ${
            location.pathname === '/tourist/live-location' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span>Location</span>
        </Link>

        {/* Center Floating SOS for Mobile */}
        <button
          onClick={() => setSosModalOpen(true)}
          className="-mt-5 w-12 h-12 rounded-full bg-red-600 text-white flex flex-col items-center justify-center font-black text-[10px] shadow-lg shadow-red-600/40 border-2 border-white animate-sos-pulse"
        >
          <Radio className="w-4 h-4" />
          <span>SOS</span>
        </button>

        <Link
          to="/tourist/family-circle"
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold ${
            location.pathname === '/tourist/family-circle' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Family</span>
        </Link>
        <Link
          to="/tourist/alerts"
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold ${
            location.pathname === '/tourist/alerts' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <AlertTriangle className="w-5 h-5" />
          <span>Alerts</span>
        </Link>
        <Link
          to="/tourist/profile"
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold ${
            location.pathname === '/tourist/profile' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Profile</span>
        </Link>
      </div>

      {/* Global SOS Modal triggerable anywhere in Tourist view */}
      <SosModal isOpen={sosModalOpen} onClose={() => setSosModalOpen(false)} />
    </div>
  );
};
