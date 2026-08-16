import React from 'react';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Play,
  RotateCcw,
  CheckCircle,
  Shield,
  MapPin,
  AlertTriangle,
  Flame,
  Truck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const DEMO_STEPS = [
  {
    step: 1,
    title: '1. Tourist Registration',
    role: 'TOURIST',
    path: '/register',
    desc: 'Tourist completes secure multi-step verification and registration.',
  },
  {
    step: 2,
    title: '2. Profile & Identity Verification',
    role: 'TOURIST',
    path: '/tourist/profile',
    desc: 'Government ID (Aadhaar / Passport) is securely tokenized and verified.',
  },
  {
    step: 3,
    title: '3. Emergency Contact Details',
    role: 'TOURIST',
    path: '/tourist/profile',
    desc: 'Primary next-of-kin emergency contact linked for auto-alerts.',
  },
  {
    step: 4,
    title: '4. Trip Details & Itinerary',
    role: 'TOURIST',
    path: '/tourist/trip',
    desc: 'Travel dates, hotel, group size, and planned destinations registered.',
  },
  {
    step: 5,
    title: '5. Consent-Based Location Sharing',
    role: 'TOURIST',
    path: '/tourist/live-location',
    desc: 'Tourist enables real-time GPS telemetry sharing with authorities.',
  },
  {
    step: 6,
    title: '6. Tourist Dashboard — Safe State',
    role: 'TOURIST',
    path: '/tourist/dashboard',
    desc: 'Live safety badge shows 🟢 YOU ARE SAFE with 1-tap SOS ready.',
  },
  {
    step: 7,
    title: '7. Admin Command Portal Login',
    role: 'ADMIN',
    path: '/admin/dashboard',
    desc: 'Officer views live command telemetry, 5 KPI counters, and active incidents.',
  },
  {
    step: 8,
    title: '8. Live Monitoring Grid & Tourist Tracking',
    role: 'ADMIN',
    path: '/admin/live-map',
    desc: 'Admin observes tourists on interactive map with geofence safety zones.',
  },
  {
    step: 9,
    title: '9. Tourist Encounter & SOS Trigger',
    role: 'TOURIST',
    path: '/tourist/dashboard',
    desc: 'Tourist clicks prominent SOS button on mobile dashboard.',
  },
  {
    step: 10,
    title: '10. Emergency Category Selection (MEDICAL)',
    role: 'TOURIST',
    path: '/tourist/sos',
    desc: 'Tourist selects Medical Emergency and confirms location transmission.',
  },
  {
    step: 11,
    title: '11. SOS Dispatched & Telemetry Attached',
    role: 'TOURIST',
    path: '/tourist/dashboard',
    desc: 'GPS lock (18.9438, 72.8232) transmitted to State Command Server.',
  },
  {
    step: 12,
    title: '12. Admin Real-Time SOS Alert',
    role: 'ADMIN',
    path: '/admin/emergencies',
    desc: 'Admin receives instantaneous audio-visual emergency broadcast.',
  },
  {
    step: 13,
    title: '13. Emergency Center Operations',
    role: 'ADMIN',
    path: '/admin/emergencies/EMG-2048',
    desc: 'Admin opens incident EMG-2048 with tourist dossier and live map.',
  },
  {
    step: 14,
    title: '14. Nearby Response Force Recommendation',
    role: 'ADMIN',
    path: '/admin/deploy/EMG-2048',
    desc: 'System ranks nearby police, ALS ambulance, and rescue units by ETA.',
  },
  {
    step: 15,
    title: '15. Force Deployment Authorized',
    role: 'ADMIN',
    path: '/admin/tracking/EMG-2048',
    desc: 'Admin dispatches ALS Ambulance 01 (ETA: 4 mins). Status = DISPATCHED.',
  },
  {
    step: 16,
    title: '16. Dispatch Tracking & Route Visualization',
    role: 'ADMIN',
    path: '/admin/tracking/EMG-2048',
    desc: 'Unit telemetry shows RESPONDING -> ON_SITE with live vehicle tracking.',
  },
  {
    step: 17,
    title: '17. Field Intervention & Resolution',
    role: 'ADMIN',
    path: '/admin/emergencies/EMG-2048',
    desc: 'Paramedic completes on-site aid. Admin marks incident RESOLVED.',
  },
  {
    step: 18,
    title: '18. Tourist Real-Time Resolution Push',
    role: 'TOURIST',
    path: '/tourist/history',
    desc: 'Tourist receives confirmation notification. Safety badge returns to SAFE.',
  },
  {
    step: 19,
    title: '19. Public Safety Alert Center',
    role: 'ADMIN',
    path: '/admin/alerts',
    desc: 'Admin creates and broadcasts a high tide / weather warning geo-fence.',
  },
  {
    step: 20,
    title: '20. Command Analytics & Heatmaps',
    role: 'ADMIN',
    path: '/admin/analytics',
    desc: 'Line and doughnut charts analyze incident response times and resolution rate.',
  },
  {
    step: 21,
    title: '21. Regulatory Audit Trail',
    role: 'ADMIN',
    path: '/admin/audit-logs',
    desc: 'Tamper-evident logs record timestamps, actors, IP addresses, and actions.',
  },
];

export const SihDemoBar: React.FC = () => {
  const navigate = useNavigate();
  const { demoActive, demoStep, startDemoWalkthrough, nextDemoStep, prevDemoStep, stopDemoWalkthrough, switchUserRole, resetToDefaultData } =
    useApp();

  const currentStepData = DEMO_STEPS[demoStep - 1] || DEMO_STEPS[0];

  const handleStepJump = (targetStep: number) => {
    const data = DEMO_STEPS[targetStep - 1];
    if (data) {
      switchUserRole(data.role as 'TOURIST' | 'ADMIN');
      navigate(data.path);
    }
  };

  if (!demoActive) {
    return (
      <div className="fixed bottom-20 right-4 lg:bottom-4 z-[9990] flex items-center gap-2">
        <button
          onClick={startDemoWalkthrough}
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-xs shadow-2xl border border-slate-700 hover:scale-105 transition-all group"
        >
          <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
          <span>SIH Demo Walkthrough</span>
          <span className="px-1.5 py-0.5 bg-blue-600 text-[10px] rounded-full">21 Steps</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 inset-x-4 lg:bottom-3 max-w-4xl mx-auto z-[9990] bg-slate-900/95 text-white border border-slate-700 rounded-2xl shadow-2xl backdrop-blur-md p-4 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-2.5 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Smart India Hackathon Walkthrough Mode
          </span>
          <span className="text-xs text-slate-400 font-mono">
            ({demoStep} / {DEMO_STEPS.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetToDefaultData}
            title="Reset to initial data"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            onClick={stopDemoWalkthrough}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                currentStepData.role === 'ADMIN' ? 'bg-blue-900 text-blue-300 border border-blue-700' : 'bg-emerald-900 text-emerald-300 border border-emerald-700'
              }`}
            >
              {currentStepData.role} VIEW
            </span>
            <h4 className="font-bold text-sm text-white truncate">{currentStepData.title}</h4>
          </div>
          <p className="text-xs text-slate-300 line-clamp-1">{currentStepData.desc}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              if (demoStep > 1) {
                prevDemoStep();
                handleStepJump(demoStep - 1);
              }
            }}
            disabled={demoStep <= 1}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleStepJump(demoStep)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
          >
            <span>Go to Step Screen</span>
          </button>

          <button
            onClick={() => {
              if (demoStep < DEMO_STEPS.length) {
                nextDemoStep();
                handleStepJump(demoStep + 1);
              }
            }}
            disabled={demoStep >= DEMO_STEPS.length}
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
