import React, { useState } from 'react';
import {
  MapPin,
  Shield,
  Radio,
  ToggleLeft,
  ToggleRight,
  AlertTriangle,
  Compass,
  CheckCircle2,
  RefreshCw,
  Navigation,
  Lock,
  Loader2,
  Satellite,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/maps/SafetyMap';
import { SosModal } from '../../components/emergency/SosModal';
import {
  getCurrentPosition,
  openInMaps,
} from '../../services/locationService';

export const TouristLiveLocationPage: React.FC = () => {
  const {
    currentTourist,
    alerts,
    updateLocationConsent,
    updateLiveLocation,
    isLocationTracking,
    startLocationTracking,
    stopLocationTracking,
    requestLocationPermission,
    locationPermissionGranted,
  } = useApp();
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRequestingPermission, setIsRequestingPermission] = useState(false);

  const handleRefreshGPS = async () => {
    if (!currentTourist) return;
    setIsRefreshing(true);
    try {
      const position = await getCurrentPosition();
      if (position) {
        updateLiveLocation(position);
      }
    } catch (error) {
      console.error('Error refreshing GPS:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleRequestPermission = async () => {
    setIsRequestingPermission(true);
    const granted = await requestLocationPermission();
    if (granted) {
      startLocationTracking();
    }
    setIsRequestingPermission(false);
  };

  const isConsent = currentTourist?.locationConsent ?? true;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600">Precision GPS Telemetry</div>
          <h1 className="text-2xl font-black text-slate-950">Live Safety Location</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleRefreshGPS}
            disabled={isRefreshing || !isConsent}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh GPS Lock</span>
          </button>

          <button
            onClick={() => updateLocationConsent(!isConsent)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
              isConsent
                ? 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700'
                : 'bg-slate-800 text-white border-slate-900'
            }`}
          >
            {isConsent ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
            <span>{isConsent ? 'LOCATION SHARING: ON' : 'LOCATION SHARING: OFF'}</span>
          </button>

          <button
            onClick={() => setSosModalOpen(true)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md animate-sos-pulse"
          >
            <Radio className="w-3.5 h-3.5" />
            <span>SOS</span>
          </button>
        </div>
      </div>

      {/* Location Permission Status */}
      {!locationPermissionGranted && (
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
            {isRequestingPermission ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Satellite className="w-5 h-5" />
            )}
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-blue-900">Enable Real-time GPS Tracking</div>
            <div className="text-xs text-blue-700">
              Allow location access to stream your precise coordinates for emergency response and family circle tracking.
            </div>
          </div>
          <button
            onClick={handleRequestPermission}
            disabled={isRequestingPermission}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shrink-0"
          >
            {isRequestingPermission ? 'Requesting...' : 'Enable GPS'}
          </button>
        </div>
      )}

      {/* Telemetry Status Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] text-slate-500 font-semibold block">Sharing Status</span>
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${isConsent ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`}
            ></span>
            <span className="font-extrabold text-sm text-slate-900">
              {isConsent ? 'ACTIVE • STREAMING' : 'DISABLED BY TOURIST'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] text-slate-500 font-semibold block">GPS Accuracy & Fix</span>
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-blue-600" />
            <span className="font-mono font-bold text-sm text-slate-900">
              ±{currentTourist?.currentLocation.accuracy || 10} meters
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] text-slate-500 font-semibold block">Real-time Tracking</span>
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${isLocationTracking ? 'bg-blue-500 animate-ping' : 'bg-slate-400'}`}
            ></span>
            <span className="font-extrabold text-sm text-slate-900">
              {isLocationTracking ? 'LIVE STREAMING' : 'PAUSED'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Full Map Display */}
      <div className="bg-white p-3 rounded-3xl border border-slate-200 shadow-md space-y-3">
        <div className="px-3 py-1 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-semibold text-slate-900">
            <MapPin className="w-4 h-4 text-red-600" />
            <span className="truncate max-w-lg">{currentTourist?.currentLocation.address}</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            {currentTourist?.currentLocation.lat.toFixed(4)}° N, {currentTourist?.currentLocation.lng.toFixed(4)}° E
          </span>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200">
          {currentTourist && (
            <SafetyMap
              center={[currentTourist.currentLocation.lat, currentTourist.currentLocation.lng]}
              zoom={15}
              tourists={isConsent ? [currentTourist] : []}
              alerts={alerts}
              height="480px"
            />
          )}
        </div>

        <div className="px-3 py-2 flex items-center justify-between">
          <button
            onClick={() => {
              if (currentTourist) {
                openInMaps(currentTourist.currentLocation.lat, currentTourist.currentLocation.lng);
              }
            }}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Open in Maps App</span>
          </button>

          <button
            onClick={() => {
              if (isLocationTracking) {
                stopLocationTracking();
              } else {
                startLocationTracking();
              }
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
              isLocationTracking
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isLocationTracking ? (
              <>
                <ToggleLeft className="w-3.5 h-3.5" />
                <span>Stop Tracking</span>
              </>
            ) : (
              <>
                <ToggleRight className="w-3.5 h-3.5" />
                <span>Start Real-time Tracking</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Safety Geofence Info */}
      <div className="p-5 rounded-3xl bg-blue-50 border border-blue-200 space-y-2 text-xs text-blue-950">
        <div className="font-bold flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-blue-600" />
          <span>Active Safe Geofences & Danger Zones</span>
        </div>
        <p className="leading-relaxed text-blue-900">
          Our command grid continuously monitors your coordinates relative to coastal swell warning zones and crowd regulation perimeters. If you approach a designated alert radius, you will receive an instantaneous audio-visual push advisory.
        </p>
      </div>

      <SosModal isOpen={sosModalOpen} onClose={() => setSosModalOpen(false)} />
    </div>
  );
};
