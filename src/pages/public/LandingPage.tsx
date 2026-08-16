import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  Radio,
  MapPin,
  Lock,
  ArrowRight,
  HeartPulse,
  Truck,
  CheckCircle2,
  Users,
  Eye,
  Activity,
  AlertTriangle,
  FileCheck,
} from 'lucide-react';
import { SafetyMap } from '../../components/maps/SafetyMap';
import { useApp } from '../../context/AppContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { tourists, emergencies, teams, alerts, switchUserRole } = useApp();

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Smart India Hackathon 2026 Initiative</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Your Journey. <br />
                Your Safety. <br />
                <span className="text-blue-600">Our Response.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                An intelligent tourist safety platform connecting travelers with authorized authorities and emergency response teams.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/register"
                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 group"
              >
                <span>Register as Tourist</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => {
                  switchUserRole('ADMIN');
                  navigate('/admin/dashboard');
                }}
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Admin Portal</span>
              </button>
              <Link
                to="/tourist/sos"
                className="px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/30 flex items-center gap-2 animate-sos-pulse"
              >
                <Radio className="w-4 h-4" />
                <span>Emergency Assistance</span>
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200">
              <div>
                <div className="text-2xl font-black text-slate-900">10K+</div>
                <div className="text-xs text-slate-500 font-medium">Registered Tourists</div>
              </div>
              <div>
                <div className="text-2xl font-black text-blue-600">&lt;5s</div>
                <div className="text-xs text-slate-500 font-medium">SOS Dispatch Time</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-600">24/7</div>
                <div className="text-xs text-slate-500 font-medium">Command Monitoring</div>
              </div>
            </div>
          </div>

          {/* Right Map-Based Safety Visualization */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-white p-2.5 border border-slate-300 shadow-xl">
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 mb-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>LIVE NATIONAL TOURIST SAFETY GRID</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">MUMBAI REGION</span>
              </div>
              <SafetyMap
                center={[18.9438, 72.8232]}
                zoom={13}
                tourists={tourists}
                emergencies={emergencies}
                responseTeams={teams}
                alerts={alerts}
                height="380px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS — 5-STEP TIMELINE */}
      <section className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Unified Safety Protocol</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">How The Safety System Works</h2>
            <p className="text-sm text-slate-600">
              A 5-step synchronized loop ensuring continuous protection from arrival to departure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                num: '01',
                title: 'REGISTER',
                desc: 'Tourists register with verified Government IDs and linked emergency contacts.',
                icon: <FileCheck className="w-5 h-5 text-blue-600" />,
              },
              {
                num: '02',
                title: 'SHARE LOCATION',
                desc: 'Consent-based GPS telemetry activates high-precision background safety tracking.',
                icon: <MapPin className="w-5 h-5 text-emerald-600" />,
              },
              {
                num: '03',
                title: 'TRAVEL SAFELY',
                desc: 'Receive proactive geo-fenced weather, crowd, and route warnings in real-time.',
                icon: <Shield className="w-5 h-5 text-indigo-600" />,
              },
              {
                num: '04',
                title: 'SEND SOS',
                desc: 'One-tap emergency broadcast with category selection and automatic coordinate lock.',
                icon: <Radio className="w-5 h-5 text-red-600" />,
              },
              {
                num: '05',
                title: 'GET RESPONSE',
                desc: 'Nearest police, medical, or rescue units dispatched with sub-5-minute SLA.',
                icon: <Truck className="w-5 h-5 text-amber-600" />,
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-white shadow-xs border">{step.icon}</div>
                  <span className="font-mono text-xl font-black text-slate-300">{step.num}</span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 tracking-wide">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SAFETY FEATURES CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">Enterprise Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">Core Safety Modules</h2>
          <p className="text-sm text-slate-600">
            Engineered specifically for national tourism safety with privacy by design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Tourist Registration & Verification',
              desc: 'Seamless registration with tokenized identity verification (Aadhaar / Passport) preserving privacy.',
              icon: <Users className="w-6 h-6 text-blue-600" />,
            },
            {
              title: 'Live Location & Geo-Fencing',
              desc: 'High-frequency GPS tracking with active safe zones and automated danger-zone perimeter alerts.',
              icon: <MapPin className="w-6 h-6 text-emerald-600" />,
            },
            {
              title: 'One-Tap Multi-Category SOS',
              desc: 'Instant emergency trigger with classification for Medical, Police, Fire, Missing, or Disaster scenarios.',
              icon: <Radio className="w-6 h-6 text-red-600" />,
            },
            {
              title: 'Emergency Command Center',
              desc: 'Centralized administrator dashboard featuring live monitoring grid and real-time incident queues.',
              icon: <Activity className="w-6 h-6 text-indigo-600" />,
            },
            {
              title: 'Intelligent Force Dispatch',
              desc: 'Automated distance & ETA calculation recommending the fastest available police, medical, or rescue unit.',
              icon: <Truck className="w-6 h-6 text-amber-600" />,
            },
            {
              title: 'Broadcast Safety Alerts',
              desc: 'Targeted weather, high tide, and crowd congestion bulletins pushed instantly to travelers in affected areas.',
              icon: <AlertTriangle className="w-6 h-6 text-purple-600" />,
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                {card.icon}
              </div>
              <h3 className="font-bold text-base text-slate-900">{card.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EMERGENCY RESPONSE VISUAL FLOW */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">Rapid Response Engine</span>
            <h2 className="text-2xl sm:text-3xl font-black">End-to-End Emergency Resolution Flow</h2>
            <p className="text-sm text-slate-400">
              How our system bridges tourist distress calls with active field forces in seconds.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-slate-950 rounded-2xl border border-slate-800 text-center">
            <div className="space-y-1 p-3">
              <div className="w-10 h-10 rounded-full bg-red-600/30 text-red-400 border border-red-500/40 flex items-center justify-center mx-auto font-black text-sm">
                1
              </div>
              <div className="font-black text-sm text-red-400">SOS TRIGGER</div>
              <div className="text-[11px] text-slate-400">One-tap mobile call</div>
            </div>

            <ArrowRight className="hidden md:block w-5 h-5 text-slate-600" />

            <div className="space-y-1 p-3">
              <div className="w-10 h-10 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/40 flex items-center justify-center mx-auto font-black text-sm">
                2
              </div>
              <div className="font-black text-sm text-blue-400">GPS TELEMETRY</div>
              <div className="text-[11px] text-slate-400">Encrypted coordinates</div>
            </div>

            <ArrowRight className="hidden md:block w-5 h-5 text-slate-600" />

            <div className="space-y-1 p-3">
              <div className="w-10 h-10 rounded-full bg-amber-600/30 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto font-black text-sm">
                3
              </div>
              <div className="font-black text-sm text-amber-400">ADMIN ALERT</div>
              <div className="text-[11px] text-slate-400">Command audio alert</div>
            </div>

            <ArrowRight className="hidden md:block w-5 h-5 text-slate-600" />

            <div className="space-y-1 p-3">
              <div className="w-10 h-10 rounded-full bg-purple-600/30 text-purple-400 border border-purple-500/40 flex items-center justify-center mx-auto font-black text-sm">
                4
              </div>
              <div className="font-black text-sm text-purple-400">FORCE DISPATCH</div>
              <div className="text-[11px] text-slate-400">Recommended unit</div>
            </div>

            <ArrowRight className="hidden md:block w-5 h-5 text-slate-600" />

            <div className="space-y-1 p-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto font-black text-sm">
                5
              </div>
              <div className="font-black text-sm text-emerald-400">RESOLVED</div>
              <div className="text-[11px] text-slate-400">Audit trail logged</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SAFETY PROMISE & PRIVACY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-10 rounded-3xl bg-blue-50/60 border border-blue-200/80 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">Digital Trust Guarantee</span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Consent-Based Tracking with Strict Government Cryptographic Safeguards
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Your location is only shared when you enable location consent. Sensitive government identifiers are masked using SHA-256 tokens and access is restricted strictly to authorized command personnel.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              to="/about"
              className="px-5 py-2.5 rounded-xl border border-blue-300 hover:bg-blue-100 text-blue-900 font-bold text-xs"
            >
              Read Security Policy
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
            >
              Start Safe Journey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
