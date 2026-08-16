import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Map,
  AlertOctagon,
  Truck,
  ShieldCheck,
  Radio,
  BarChart3,
  FileText,
  History,
  Settings,
  Search,
  Bell,
  LogOut,
  Shield,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, emergencies, notifications, switchUserRole, resetToDefaultData } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const activeEmergenciesCount = emergencies.filter(
    (e) => e.status !== 'RESOLVED' && e.status !== 'CANCELLED'
  ).length;

  const adminNotifs = notifications.filter(
    (n) => n.recipientRole === 'ALL' || n.recipientRole === 'ADMIN'
  );
  const unreadCount = adminNotifs.filter((n) => !n.read).length;

  const navItems = [
    { label: 'Command Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Tourist Management', path: '/admin/tourists', icon: <Users className="w-4 h-4" /> },
    { label: 'Live Monitoring Map', path: '/admin/live-map', icon: <Map className="w-4 h-4" /> },
    {
      label: 'Emergency Center',
      path: '/admin/emergencies',
      icon: <AlertOctagon className="w-4 h-4" />,
      badge: activeEmergenciesCount > 0 ? activeEmergenciesCount : undefined,
      badgeColor: 'bg-red-600 text-white animate-pulse',
    },
    { label: 'Force Deployments', path: '/admin/deployments', icon: <Truck className="w-4 h-4" /> },
    { label: 'Response Teams', path: '/admin/response-teams', icon: <ShieldCheck className="w-4 h-4" /> },
    { label: 'Safety Alerts Hub', path: '/admin/alerts', icon: <Radio className="w-4 h-4" /> },
    { label: 'Analytics & Trends', path: '/admin/analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { label: 'Reports & Exports', path: '/admin/reports', icon: <FileText className="w-4 h-4" /> },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: <History className="w-4 h-4" /> },
    { label: 'System Settings', path: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex text-slate-900 font-sans">
      {/* Sidebar for Desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-slate-300 border-r border-slate-800 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Command Portal Branding */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-white text-sm tracking-wide">COMMAND PORTAL</div>
              <div className="text-[10px] text-slate-400 font-mono">GOV-IN • SIH 2026</div>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Telemetry Status Pill */}
        <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2 text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>GRID ONLINE</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">LATENCY: 14ms</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 text-xs">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-white' : 'text-slate-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Officer Details & Switcher */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/80 space-y-2">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80'}
              alt={currentUser?.name}
              className="w-8 h-8 rounded-full object-cover border border-slate-700"
            />
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white text-xs truncate">{currentUser?.name || 'Officer Varma'}</div>
              <div className="text-[10px] text-slate-400 font-mono">ID: {currentUser?.adminId || 'GOV-IN-8801'}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              onClick={() => {
                switchUserRole('TOURIST');
                navigate('/tourist/dashboard');
              }}
              className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
            >
              <ExternalLink className="w-3 h-3 text-emerald-400" />
              <span>Tourist View</span>
            </button>
            <button
              onClick={resetToDefaultData}
              title="Reset Demo Data"
              className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
            >
              <RefreshCw className="w-3 h-3 text-amber-400" />
              <span>Reset Data</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Command Bar */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span>Government of India</span>
                <span>/</span>
                <span className="text-slate-900 font-bold">Tourist Emergency Command & Response System</span>
              </div>
            </div>

            {/* Right Controls: Search, Alerts, Notifs */}
            <div className="flex items-center gap-3">
              {/* Emergency count alert badge */}
              {activeEmergenciesCount > 0 && (
                <Link
                  to="/admin/emergencies"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black shadow-md shadow-red-600/30 animate-pulse"
                >
                  <AlertOctagon className="w-3.5 h-3.5" />
                  <span>{activeEmergenciesCount} Active Emergencies</span>
                </Link>
              )}

              {/* Notification Center */}
              <div className="relative">
                <button
                  onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                  className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 relative transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-white"></span>
                  )}
                </button>

                {notifDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-88 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between border-b pb-2.5 mb-2.5">
                      <span className="font-extrabold text-xs text-slate-900">National Incident & Dispatch Feed</span>
                      <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full">
                        Live Stream
                      </span>
                    </div>
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {adminNotifs.map((notif) => (
                        <div key={notif.id} className="p-2.5 rounded-xl bg-slate-50 border text-xs space-y-1">
                          <div className="font-bold text-slate-900 flex items-center justify-between">
                            <span>{notif.title}</span>
                            <span className="text-[10px] text-slate-400 font-normal">{notif.timestamp}</span>
                          </div>
                          <p className="text-slate-600 text-[11px]">{notif.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Switch View Button */}
              <button
                onClick={() => {
                  switchUserRole('TOURIST');
                  navigate('/tourist/dashboard');
                }}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                <span>Tourist View</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
