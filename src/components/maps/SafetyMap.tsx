import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { TouristProfile, EmergencyIncident, ResponseTeam, SafetyAlert } from '../../types';

interface SafetyMapProps {
  center?: [number, number];
  zoom?: number;
  tourists?: TouristProfile[];
  emergencies?: EmergencyIncident[];
  responseTeams?: ResponseTeam[];
  alerts?: SafetyAlert[];
  onSelectTourist?: (tourist: TouristProfile) => void;
  onSelectEmergency?: (emergency: EmergencyIncident) => void;
  onSelectTeam?: (team: ResponseTeam) => void;
  selectedTouristId?: string;
  selectedEmergencyId?: string;
  height?: string;
  showControls?: boolean;
  interactive?: boolean;
}

export const SafetyMap: React.FC<SafetyMapProps> = ({
  center = [18.9438, 72.8232] as [number, number],
  zoom = 13,
  tourists = [],
  emergencies = [],
  responseTeams = [],
  alerts = [],
  onSelectTourist,
  onSelectEmergency,
  onSelectTeam,
  selectedTouristId,
  selectedEmergencyId,
  height = '500px',
  showControls = true,
  interactive = true,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: showControls,
        dragging: interactive,
        scrollWheelZoom: interactive ? 'center' : false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Tourist Safety System',
        maxZoom: 19,
      }).addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update center/zoom if changed
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(center, zoom, { animate: true });
    }
  }, [center[0], center[1], zoom]);

  // Update Markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    // 1. Render Alert Geo-Fences / Circles
    alerts.forEach((alert) => {
      const color =
        alert.severity === 'CRITICAL' || alert.severity === 'HIGH'
          ? '#DC2626'
          : alert.severity === 'WARNING'
          ? '#F59E0B'
          : '#2563EB';

      const circle = L.circle([alert.coordinates.lat, alert.coordinates.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.12,
        weight: 2,
        dashArray: '5, 8',
        radius: (alert.coordinates.radiusKm || 2) * 1000,
      });

      circle.bindTooltip(`⚠️ ${alert.title} (${alert.severity})`, {
        permanent: false,
        direction: 'top',
        className: 'bg-slate-900 text-white font-medium text-xs px-2 py-1 rounded shadow-lg border-0',
      });

      markersLayerRef.current?.addLayer(circle);
    });

    // 2. Render Tourists
    tourists.forEach((t) => {
      if (!t.currentLocation || !t.currentLocation.lat) return;

      const isSelected = selectedTouristId === t.id;
      const isEmergency = t.safetyStatus === 'EMERGENCY';
      const isAttention = t.safetyStatus === 'ATTENTION';
      const isAssistance = t.safetyStatus === 'ASSISTANCE';
      const isOffline = t.safetyStatus === 'OFFLINE';

      let bgClass = 'bg-emerald-600 border-white text-white';
      let ringClass = '';
      let badgeLabel = 'SAFE';

      if (isEmergency) {
        bgClass = 'bg-red-600 text-white border-white animate-sos-pulse shadow-red-500/50';
        ringClass = 'ring-4 ring-red-400';
        badgeLabel = 'SOS ACTIVE';
      } else if (isAttention) {
        bgClass = 'bg-amber-500 text-slate-950 border-white';
        badgeLabel = 'ATTENTION';
      } else if (isAssistance) {
        bgClass = 'bg-orange-500 text-white border-white';
        badgeLabel = 'ASSISTANCE';
      } else if (isOffline) {
        bgClass = 'bg-slate-700 text-slate-200 border-slate-400';
        badgeLabel = 'OFFLINE';
      }

      const iconHtml = `
        <div class="relative group cursor-pointer">
          ${
            isEmergency
              ? `<div class="absolute -inset-2 bg-red-500 rounded-full animate-ping opacity-75"></div>`
              : ''
          }
          <div class="w-9 h-9 rounded-full ${bgClass} ${ringClass} ${
        isSelected ? 'ring-4 ring-blue-500 scale-125' : ''
      } border-2 shadow-lg flex items-center justify-center font-bold text-xs transition-transform duration-200 hover:scale-125">
            <img src="${t.avatar}" class="w-full h-full rounded-full object-cover p-0.5" alt="${t.fullName}" onerror="this.src='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'" />
          </div>
          <div class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
            isEmergency
              ? 'bg-red-600'
              : isAttention
              ? 'bg-amber-500'
              : isAssistance
              ? 'bg-orange-500'
              : isOffline
              ? 'bg-slate-600'
              : 'bg-emerald-500'
          }"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-map-pin',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([t.currentLocation.lat, t.currentLocation.lng], {
        icon: customIcon,
      });

      marker.bindPopup(`
        <div class="p-1 min-w-[220px]">
          <div class="flex items-center gap-2 mb-2">
            <img src="${t.avatar}" class="w-8 h-8 rounded-full object-cover border" />
            <div>
              <div class="font-bold text-slate-900 text-sm">${t.fullName}</div>
              <div class="text-xs text-slate-500">${t.id} • ${t.nationality}</div>
            </div>
          </div>
          <div class="text-xs space-y-1 bg-slate-50 p-2 rounded border mb-2">
            <div class="flex justify-between">
              <span class="text-slate-500">Status:</span>
              <span class="font-bold ${isEmergency ? 'text-red-600' : 'text-emerald-700'}">${badgeLabel}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Trip:</span>
              <span class="font-medium text-slate-800 truncate max-w-[130px]">${t.currentTrip?.destination || 'N/A'}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Location Sharing:</span>
              <span class="font-medium ${t.locationConsent ? 'text-blue-600' : 'text-slate-500'}">${t.locationConsent ? 'ACTIVE' : 'OFF'}</span>
            </div>
          </div>
          <div class="text-[11px] text-slate-500 mb-2 truncate">${t.currentLocation.address}</div>
          <button id="btn-inspect-tourist-${t.id}" class="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow transition-colors">
            View Tourist Dossier
          </button>
        </div>
      `);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-inspect-tourist-${t.id}`);
        if (btn && onSelectTourist) {
          btn.onclick = () => onSelectTourist(t);
        }
      });

      marker.on('click', () => {
        if (onSelectTourist) onSelectTourist(t);
      });

      markersLayerRef.current?.addLayer(marker);
    });

    // 3. Render Emergencies
    emergencies.forEach((emg) => {
      if (emg.status === 'RESOLVED' || emg.status === 'CANCELLED') return;
      if (!emg.location || !emg.location.lat) return;

      const isSelected = selectedEmergencyId === emg.id;

      const iconHtml = `
        <div class="relative cursor-pointer">
          <div class="absolute -inset-3 bg-red-600 rounded-full animate-ping opacity-60"></div>
          <div class="w-11 h-11 rounded-full bg-red-600 text-white border-2 border-white shadow-xl flex items-center justify-center font-extrabold text-sm ${
            isSelected ? 'ring-4 ring-yellow-400 scale-125' : ''
          }">
            🚨
          </div>
          <div class="absolute -top-3 -right-2 px-1.5 py-0.5 bg-red-800 text-white text-[10px] font-bold rounded-full border border-white">
            ${emg.priority}
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-map-pin',
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      });

      const marker = L.marker([emg.location.lat, emg.location.lng], {
        icon: customIcon,
      });

      marker.bindPopup(`
        <div class="p-1 min-w-[240px]">
          <div class="flex items-center justify-between border-b pb-1 mb-2">
            <span class="font-extrabold text-red-600 text-sm tracking-wide">${emg.id}</span>
            <span class="px-2 py-0.5 bg-red-100 text-red-800 text-[11px] font-bold rounded-full">${emg.type}</span>
          </div>
          <div class="text-xs space-y-1 mb-2">
            <div><strong class="text-slate-700">Tourist:</strong> ${emg.touristName}</div>
            <div><strong class="text-slate-700">Status:</strong> <span class="font-semibold text-blue-700">${emg.status}</span></div>
            <div><strong class="text-slate-700">Priority:</strong> <span class="font-bold text-red-600">${emg.priority}</span></div>
            <div class="text-[11px] text-slate-500 truncate">${emg.location.address}</div>
          </div>
          <button id="btn-inspect-emergency-${emg.id}" class="w-full py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold shadow transition-colors">
            Emergency Command & Dispatch
          </button>
        </div>
      `);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-inspect-emergency-${emg.id}`);
        if (btn && onSelectEmergency) {
          btn.onclick = () => onSelectEmergency(emg);
        }
      });

      marker.on('click', () => {
        if (onSelectEmergency) onSelectEmergency(emg);
      });

      markersLayerRef.current?.addLayer(marker);
    });

    // 4. Render Response Teams
    responseTeams.forEach((team) => {
      if (!team.location || !team.location.lat) return;

      const isBusy = team.availability === 'RESPONDING' || team.availability === 'BUSY';
      const iconSymbol =
        team.type === 'AMBULANCE' ? '🚑' : team.type === 'POLICE' ? '🚓' : team.type === 'FIRE' ? '🚒' : team.type === 'RESCUE' ? '🚤' : '🛡️';

      const iconHtml = `
        <div class="relative cursor-pointer group">
          <div class="w-9 h-9 rounded-lg ${
            isBusy ? 'bg-amber-600' : 'bg-blue-600'
          } text-white border-2 border-white shadow-md flex items-center justify-center text-sm font-bold transition-transform duration-200 group-hover:scale-125">
            ${iconSymbol}
          </div>
          <div class="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
            team.availability === 'AVAILABLE' ? 'bg-emerald-500' : 'bg-amber-500'
          }"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-map-pin',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([team.location.lat, team.location.lng], {
        icon: customIcon,
      });

      marker.bindPopup(`
        <div class="p-1 min-w-[210px]">
          <div class="font-bold text-slate-900 text-xs">${team.name}</div>
          <div class="text-[11px] text-slate-500 mb-1.5">${team.id} • ${team.type}</div>
          <div class="text-xs space-y-1 bg-slate-50 p-1.5 rounded border mb-2">
            <div class="flex justify-between">
              <span class="text-slate-500">Status:</span>
              <span class="font-bold ${team.availability === 'AVAILABLE' ? 'text-emerald-700' : 'text-amber-700'}">${team.availability}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Officer:</span>
              <span class="font-medium text-slate-800 truncate max-w-[120px]">${team.officerInCharge}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Vehicle:</span>
              <span class="font-mono text-[11px] text-slate-700">${team.vehicleNumber}</span>
            </div>
          </div>
          <div class="text-[11px] text-slate-500 truncate">${team.location.address}</div>
        </div>
      `);

      marker.on('click', () => {
        if (onSelectTeam) onSelectTeam(team);
      });

      markersLayerRef.current?.addLayer(marker);
    });
  }, [tourists, emergencies, responseTeams, alerts, selectedTouristId, selectedEmergencyId]);

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100" style={{ height }}>
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Map Legend Overlay */}
      {showControls && (
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg p-2.5 shadow-md text-xs z-[1000] space-y-1.5 pointer-events-auto max-w-[260px]">
          <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center justify-between">
            <span>Safety Grid Legend</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 border border-white"></span>
              <span className="text-slate-600">Safe Tourist</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-600 border border-white animate-pulse"></span>
              <span className="text-red-700 font-semibold">Active SOS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 border border-white"></span>
              <span className="text-slate-600">Attention Area</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-blue-600 border border-white"></span>
              <span className="text-slate-600">Response Team</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
