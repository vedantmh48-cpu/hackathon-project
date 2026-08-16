import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  Radio,
  MapPin,
  Compass,
  Phone,
  AlertTriangle,
  Bell,
  Clock,
  CheckCircle2,
  Users,
  ChevronRight,
  ExternalLink,
  Activity,
  ToggleLeft,
  ToggleRight,
  HeartPulse,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/maps/SafetyMap';
import { SosModal } from '../../components/emergency/SosModal';

export const TouristDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentTourist, alerts, emergencies, notifications, updateLocationConsent } = useApp();
  const [sosModalOpen, setSosModalOpen] = useState(false);

  const isEmergency = currentTourist?.safetyStatus === 'EMERGENCY';
  const myEmergencies = emergencies.filter((e) => e.touristId === currentTourist?.id);
  const activeMyEmergency = myEmergencies.find((e) => e.status !== 'RESOLVED' && e.status !== 'CANCELLED');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* 1. GREETING & HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="text-xs font-semibold text-slate-500">Welcome to National Tourist Protection Network</div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950">
            Good Day, {currentTourist?.fullName?.split(' ')[0] || 'Rahul'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border">
            ID: {currentTourist?.id || 'TR-1001'}
          </span>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Gov Verified</span>
          </span>
        </div>
      </div>

      {/* 2. PROMINENT SAFETY STATUS CARD */}
      <div
        className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 ${
          isEmergency
            ? 'bg-red-50 border-red-300 shadow-xl shadow-red-500/20'
            : 'bg-emerald-50/70 border-emerald-200/80 shadow-md shadow-emerald-500/5'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 ${
                isEmergency ? 'bg-red-600 animate-ping' : 'bg-emerald-600 animate-safe-pulse'
              }`}
            >
              {isEmergency ? <Radio className="w-8 h-8" /> : <Shield className="w-8 h-8" />}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900">
                  {isEmergency ? '🔴 EMERGENCY ACTIVE' : '🟢 YOU ARE SAFE'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                {currentTourist?.locationConsent
                  ? 'Location sharing is active • High-precision telemetry streaming to Command Center'
                  : 'Location sharing is paused • Tap to resume telemetry protection'}
              </p>
              <div className="text-[11px] font-mono text-slate-500 pt-0.5">
                Last checked with Mumbai Coastal Grid: {currentTourist?.lastActive || 'Just now'} (±
                {currentTourist?.currentLocation.accuracy || 10}m)
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={() => updateLocationConsent(!currentTourist?.locationConsent)}
              className={`px-4 py-2 rounded-xl font-bold text-xs border transition-all flex items-center gap-1.5 ${
                currentTourist?.locationConsent
                  ? 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {currentTourist?.locationConsent ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
              <span>{currentTourist?.locationConsent ? 'Location Sharing: ON' : 'Enable Sharing'}</span>
            </button>
          </div>
        </div>

        {activeMyEmergency && (
          <div className="mt-4 p-3 bg-red-100/90 rounded-2xl border border-red-300 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-red-950 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
              <span>Active SOS Incident {activeMyEmergency.id} ({activeMyEmergency.type}) in progress.</span>
            </div>
            <Link
              to="/tourist/history"
              className="font-bold text-red-700 hover:underline flex items-center gap-1"
            >
              <span>View Response Tracker</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* 3. HERO SOS BUTTON (VERY PROMINENT) */}
      <div className="text-center py-2">
        <button
          onClick={() => setSosModalOpen(true)}
          className="group relative inline-flex flex-col items-center justify-center p-8 sm:p-10 w-full sm:w-80 rounded-3xl bg-red-600 hover:bg-red-700 text-white shadow-2xl shadow-red-600/40 border-4 border-white transition-all transform hover:scale-105 active:scale-95 animate-sos-pulse"
        >
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <Radio className="w-9 h-9 text-white animate-pulse" />
          </div>
          <span className="text-3xl sm:text-4xl font-black tracking-wider">SOS</span>
          <span className="text-xs sm:text-sm font-bold text-red-100 uppercase tracking-widest mt-1">
            Emergency Assistance
          </span>
          <span className="text-[10px] text-red-200 mt-2 font-mono">1-Tap Instant Police / Medical Dispatch</span>
        </button>
      </div>

      {/* 4. DASHBOARD CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Location Card */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                <MapPin className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Current Geo-Location</h3>
            </div>
            <Link
              to="/tourist/live-location"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-0.5"
            >
              <span>Full Map</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="text-xs text-slate-600 font-medium line-clamp-1">
            {currentTourist?.currentLocation.address}
          </p>

          <div className="h-44 rounded-2xl overflow-hidden border border-slate-200">
            {currentTourist && (
              <SafetyMap
                center={[currentTourist.currentLocation.lat, currentTourist.currentLocation.lng]}
                zoom={14}
                tourists={[currentTourist]}
                alerts={alerts}
                showControls={false}
                height="100%"
              />
            )}
          </div>
        </div>

        {/* Current Trip Card */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Current Trip Itinerary</h3>
            </div>
            <Link
              to="/tourist/trip"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-0.5"
            >
              <span>Manage</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 border space-y-1">
              <div className="text-slate-500 text-[11px]">Active Tour</div>
              <div className="font-bold text-slate-900 text-sm">{currentTourist?.currentTrip.destination}</div>
              <div className="text-slate-600 flex items-center gap-2 font-mono text-[11px] pt-1">
                <span>{currentTourist?.currentTrip.startDate}</span>
                <span>→</span>
                <span>{currentTourist?.currentTrip.endDate}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border">
                <span className="text-slate-500 text-[10px] block">Accommodation</span>
                <span className="font-semibold text-slate-800 truncate block">
                  {currentTourist?.currentTrip.accommodation}
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border">
                <span className="text-slate-500 text-[10px] block">Group Size</span>
                <span className="font-semibold text-slate-800">{currentTourist?.currentTrip.groupSize} Travelers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Alerts Card */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Active Area Safety Alerts</h3>
            </div>
            <Link
              to="/tourist/alerts"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-0.5"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2">
            {alerts.slice(0, 2).map((alt) => (
              <div key={alt.id} className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-950 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    {alt.title}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full">
                    {alt.severity}
                  </span>
                </div>
                <p className="text-amber-900 text-[11px] line-clamp-2">{alt.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts & Notifications Card */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-red-50 text-red-600">
                <Phone className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Emergency Contacts</h3>
            </div>
            <Link
              to="/tourist/profile"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-0.5"
            >
              <span>Edit</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">{currentTourist?.emergencyContact.name}</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-full">
                {currentTourist?.emergencyContact.relationship} (Primary)
              </span>
            </div>
            <div className="text-slate-600 font-mono text-xs">{currentTourist?.emergencyContact.phone}</div>
            <div className="text-slate-500 text-[11px]">{currentTourist?.emergencyContact.email}</div>
          </div>

          <div className="pt-1 text-[11px] text-slate-500 flex items-center justify-between bg-blue-50/50 p-2.5 rounded-xl border border-blue-100">
            <span>24/7 National Emergency Command:</span>
            <span className="font-mono font-bold text-blue-700">112 / 1363</span>
          </div>
        </div>
      </div>

      <SosModal isOpen={sosModalOpen} onClose={() => setSosModalOpen(false)} />
    </div>
  );
};
