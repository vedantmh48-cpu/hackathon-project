import React from 'react';
import { Shield, Lock, Eye, Bell, Activity, Truck, MapPin, Radio, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SafetyFeaturesPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-black uppercase tracking-widest text-emerald-600">Technological Safeguards</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950">Intelligent Safety & Protection Features</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The system combines military-grade telemetry encryption with automated dispatch intelligence to guarantee tourist safety across urban, coastal, and wilderness zones.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: 'Consent-Driven Location Telemetry',
            desc: 'Tourists retain full sovereign control over when and how their location is shared. High-precision GPS coordinates are only visible to authorized emergency personnel during active monitoring or SOS states.',
            icon: <MapPin className="w-6 h-6 text-blue-600" />,
            badge: 'Privacy Core',
          },
          {
            title: 'Tokenized Identity & Masked ID Verification',
            desc: 'Government identity numbers (Aadhaar, Passport) are masked and cryptographically signed. Sensitive identity records are never exposed on client interfaces.',
            icon: <Lock className="w-6 h-6 text-emerald-600" />,
            badge: 'Gov Security',
          },
          {
            title: 'Intelligent Response Force Dispatch',
            desc: 'Our dispatch algorithm calculates proximity, traffic corridors, and specialty match (e.g. ALS Trauma Ambulance vs. Police Beat vs. NDRF Marine Tender) to recommend the optimal response unit.',
            icon: <Truck className="w-6 h-6 text-purple-600" />,
            badge: 'AI Proximity',
          },
          {
            title: 'Dynamic Geo-Fenced Safety Zones',
            desc: 'Command administrators can draw polygon and circular geofences. Tourists entering hazard zones (e.g. high tides, landslide routes) automatically receive prioritized warning notifications.',
            icon: <Radio className="w-6 h-6 text-amber-600" />,
            badge: 'Real-time Grid',
          },
          {
            title: '24/7 Command and Control Telemetry Grid',
            desc: 'Interactive real-time map displaying safe tourist clusters, emergency hotspots, and live response unit telemetry with sub-second status synchronization.',
            icon: <Activity className="w-6 h-6 text-red-600" />,
            badge: 'Command HQ',
          },
          {
            title: 'Immutable Regulatory Audit Trails',
            desc: 'Every administrative lookup, force dispatch, and incident status change is recorded with timestamp, operator ID, and IP address for complete transparency.',
            icon: <Eye className="w-6 h-6 text-indigo-600" />,
            badge: 'Audit Compliant',
          },
        ].map((feat, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-slate-50 border">{feat.icon}</div>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold font-mono">
                {feat.badge}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{feat.title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white text-center space-y-4">
        <h2 className="text-2xl font-black">Experience the Live Safety Grid</h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Explore the command monitoring dashboard or test the tourist SOS dispatch simulation right in your browser.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/register"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs shadow-lg"
          >
            Register Tourist
          </Link>
          <Link
            to="/admin/dashboard"
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs border border-slate-700"
          >
            Open Admin Command
          </Link>
        </div>
      </div>
    </div>
  );
};
