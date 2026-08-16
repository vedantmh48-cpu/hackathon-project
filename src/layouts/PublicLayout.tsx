import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Shield, Radio, Lock, ChevronRight } from 'lucide-react';


export const PublicLayout: React.FC = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Safety Features', path: '/safety-features' },
    { name: 'Emergency Support', path: '/emergency-support' },
    { name: 'About & Security', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform border border-slate-800">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-black tracking-tight text-slate-950 text-sm sm:text-lg leading-tight">
                  <span className="sm:hidden">TOURIST SAFETY</span>
                  <span className="hidden sm:inline">TOURIST SAFETY SYSTEM</span>
                </span>
                <span className="hidden sm:inline px-1.5 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">GOV-IN</span>
              </div>
              <p className="hidden sm:block text-[10px] tracking-wider text-slate-500 uppercase font-semibold">
                Identify • Alert • Locate • Respond
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors hover:text-blue-600 py-1 ${
                  location.pathname === link.path ? 'text-blue-600 font-bold border-b-2 border-blue-600' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              to="/tourist/sos"
              className="px-2.5 sm:px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 animate-sos-pulse"
            >
              <Radio className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">SOS Emergency</span>
              <span className="sm:hidden">SOS</span>
            </Link>
            <Link
              to="/login"
              className="hidden sm:inline-flex px-3 py-1.5 border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50"
            >
              Tourist Login
            </Link>
            <Link
              to="/register"
              className="px-2.5 sm:px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              <span className="hidden sm:inline">Register Tourist</span>
              <span className="sm:hidden">Register</span>
            </Link>
          </div>
        </div>
      </header>


      {/* Main Page Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-12 pb-8 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Shield className="w-5 h-5 text-blue-500" />
              <span>TOURIST SAFETY SYSTEM</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Smart India Hackathon project delivering high-reliability tourist safety telemetry, instant SOS dispatch, and centralized emergency force coordination.
            </p>
            <div className="pt-1 text-[11px] text-slate-500">
              National Security Standard • ISO 27001 Data Privacy Compliant
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">System Architecture</h4>
            <ul className="space-y-2">
              <li><Link to="/how-it-works" className="hover:text-white">5-Step Safety Chain</Link></li>
              <li><Link to="/safety-features" className="hover:text-white">Consent-Based Location Telemetry</Link></li>
              <li><Link to="/safety-features" className="hover:text-white">AI-Powered Force Recommendation</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-white">Government Command Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Emergency Services</h4>
            <ul className="space-y-2">
              <li><Link to="/emergency-support" className="hover:text-white">State Police Tourist Cells</Link></li>
              <li><Link to="/emergency-support" className="hover:text-white">Advanced Life Support (ALS) Ambulances</Link></li>
              <li><Link to="/emergency-support" className="hover:text-white">NDRF Coastal & Mountain Rescue</Link></li>
              <li><Link to="/emergency-support" className="hover:text-white">Fire & Hazard Quick Tenders</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Authorized Access</h4>
            <p className="text-slate-400 text-xs mb-3">
              Law enforcement personnel and disaster management officers can access the real-time command dashboard.
            </p>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold text-xs border border-slate-700 transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin Command Portal</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <div>
            © 2026 Tourist Safety System (SIH Initiative). All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/about" className="hover:text-slate-300">Terms of Safety Consent</Link>
            <Link to="/about" className="hover:text-slate-300">Audit Guidelines</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
