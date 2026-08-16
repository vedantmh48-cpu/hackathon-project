import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, MapPin, Radio, Truck, CheckCircle2, ArrowRight, Lock, Users, Clock, AlertTriangle } from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-black uppercase tracking-widest text-blue-600">Unified Safety Protocol</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950">How The Tourist Safety Grid Operates</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          From the moment a tourist registers to the on-site resolution of an emergency, every step is coordinated through secure encrypted telemetry and rapid emergency response teams.
        </p>
      </div>

      <div className="space-y-8">
        {[
          {
            step: 'Step 01',
            title: 'Digital Identity & Registration Wizard',
            desc: 'Tourists register via a 6-step verification flow. Personal information, travel duration, hotel details, and primary emergency contact are securely validated.',
            details: ['Aadhaar / Passport tokenized verification', 'Next-of-kin emergency contact synchronization', 'Consent-driven location opt-in'],
            icon: <Users className="w-6 h-6 text-blue-600" />,
          },
          {
            step: 'Step 02',
            title: 'Consent-Based Live Location Monitoring',
            desc: 'With tourist consent, high-precision GPS telemetry is streamed periodically to the government command server. If disabled, last-known checkpoints are utilized.',
            details: ['Sub-15m GPS accuracy tracking', 'Geo-fence danger zone detection', 'Transparent toggle with privacy audit logs'],
            icon: <MapPin className="w-6 h-6 text-emerald-600" />,
          },
          {
            step: 'Step 03',
            title: 'Intelligent Safety Alerts & Proactive Guidance',
            desc: 'Authorities broadcast geo-fenced advisories regarding high tides, heavy rainfall, crowd control, or transport disruptions directly to tourists in that area.',
            details: ['Multi-severity alerts (INFO, WARNING, HIGH, CRITICAL)', 'Polygon radius-based geofence broadcasts', 'Instant push notifications'],
            icon: <AlertTriangle className="w-6 h-6 text-amber-600" />,
          },
          {
            step: 'Step 04',
            title: 'Instant Multi-Category SOS Dispatch',
            desc: 'In an emergency, the tourist taps the prominent SOS button, selects the incident type (Medical, Police, Fire, Missing, Accident), and locks live GPS coordinates.',
            details: ['Under 5-second incident generation', 'Categorized dispatch (Police, ALS Ambulance, Fire, NDRF)', 'Real-time timeline tracking on tourist phone'],
            icon: <Radio className="w-6 h-6 text-red-600" />,
          },
          {
            step: 'Step 05',
            title: 'Nearest Force Deployment & Safe Resolution',
            desc: 'The Government Command Center analyzes proximity and unit availability, recommending the fastest response team. Status transitions from DISPATCHED to RESPONDING, ON_SITE, and RESOLVED.',
            details: ['Algorithmic distance & ETA calculation', 'Live response vehicle tracking on map', 'Tamper-evident audit logging for post-incident review'],
            icon: <Truck className="w-6 h-6 text-purple-600" />,
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 shrink-0">{item.icon}</div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{item.step}</span>
                <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                {item.details.map((d, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-1.5 text-xs text-slate-700 font-medium bg-slate-50 p-2 rounded-lg border">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-6">
        <Link
          to="/register"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-md"
        >
          <span>Register Now as a Protected Tourist</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
