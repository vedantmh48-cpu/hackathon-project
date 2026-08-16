import React, { useState } from 'react';
import {
  AlertOctagon,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Radio,
  Search,
  Filter,
  User,
  Shield,
  Send,
  X,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmergencyIncident } from '../../types';

export const AdminEmergenciesPage: React.FC = () => {
  const {
    emergencies,
    teams,
    selectedEmergencyId,
    selectEmergency,
    deployResponseTeam,
    updateEmergencyStatus,
    resolveEmergency,
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');
  const [actionLogNote, setActionLogNote] = useState<string>('');

  const activeIncident = emergencies.find((e) => e.id === selectedEmergencyId) || emergencies[0];

  const filteredEmergencies = emergencies.filter((e) => {
    const matchesStatus =
      statusFilter === 'ALL'
        ? true
        : statusFilter === 'ACTIVE'
        ? e.status !== 'RESOLVED' && e.status !== 'CANCELLED'
        : e.status === statusFilter;
    const matchesSearch =
      e.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.touristName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate intelligent recommendations for the active emergency
  const availableTeams = teams.map((team) => {
    const dLat = team.currentLocation.lat - (activeIncident?.location.lat || 18.9438);
    const dLng = team.currentLocation.lng - (activeIncident?.location.lng || 72.8232);
    const distanceKm = +(Math.sqrt(dLat * dLat + dLng * dLng) * 111).toFixed(1);
    const etaMin = Math.max(2, Math.round(distanceKm * 2.8));
    return { ...team, distanceKm, etaMin };
  }).sort((a, b) => a.distanceKm - b.distanceKm);

  const handleDeploy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeIncident || !selectedTeamId) return;
    const team = teams.find((t) => t.id === selectedTeamId);
    if (!team) return;
    deployResponseTeam(
      activeIncident.id,
      team.id,
      team.name,
      team.type,
      `Authorized command dispatch: Unit ${team.name} assigned with high priority.`
    );
    setDeployModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="text-xs font-bold text-red-600 uppercase tracking-widest flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4" />
            <span>Incident Command & Triage Protocol</span>
          </div>
          <h1 className="text-2xl font-black text-slate-950">Active Emergency Incidents</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search ID, tourist, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-slate-900 outline-none w-56"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {['ALL', 'ACTIVE', 'DISPATCHED', 'RESOLVED'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  statusFilter === status ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Two-Column Incident Management Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Incidents List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            Incidents Queue ({filteredEmergencies.length})
          </div>

          <div className="space-y-2.5 max-h-[700px] overflow-y-auto pr-1">
            {filteredEmergencies.map((emg) => {
              const isSelected = emg.id === activeIncident?.id;
              const isResolved = emg.status === 'RESOLVED';
              return (
                <div
                  key={emg.id}
                  onClick={() => selectEmergency(emg.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-lg'
                      : 'bg-white hover:bg-slate-50 border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          isResolved ? 'bg-emerald-500' : 'bg-red-500 animate-ping'
                        }`}
                      ></span>
                      <span className="font-mono font-bold text-xs">{emg.id}</span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-slate-800 text-slate-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {emg.type}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        isResolved
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-red-500/30 text-red-300'
                      }`}
                    >
                      {emg.status}
                    </span>
                  </div>

                  <div>
                    <div className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {emg.touristName}
                    </div>
                    <div
                      className={`text-xs truncate flex items-center gap-1 mt-0.5 ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                      <span className="truncate">{emg.location.address}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200/20">
                    <span className={isSelected ? 'text-slate-400' : 'text-slate-400'}>
                      {new Date(emg.timestamp).toLocaleTimeString()}
                    </span>
                    <span className="font-semibold text-blue-400">
                      {emg.assignedTeamName || '⚠ Force Unassigned'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Incident Detailed Dossier (7 cols) */}
        <div className="lg:col-span-7">
          {activeIncident ? (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-6">
              {/* Incident Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xl font-black text-red-600">{activeIncident.id}</span>
                    <span className="px-2.5 py-0.5 bg-red-100 text-red-800 text-xs font-black rounded-full">
                      {activeIncident.priority} PRIORITY
                    </span>
                    <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 text-xs font-bold rounded-full">
                      {activeIncident.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Triggered at {new Date(activeIncident.timestamp).toLocaleString()}
                  </p>
                </div>

                {/* Status Transitions */}
                <div className="flex items-center gap-2">
                  {activeIncident.status !== 'RESOLVED' && (
                    <>
                      <button
                        onClick={() => setDeployModalOpen(true)}
                        className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>{activeIncident.assignedTeamId ? 'Reassign Unit' : 'Deploy Force'}</span>
                      </button>
                      <button
                        onClick={() =>
                          resolveEmergency(
                            activeIncident.id,
                            'Incident declared safely resolved and closed by command authority.'
                          )
                        }
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Resolved</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Tourist & Location Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 border space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-blue-600" />
                    <span>Tourist Information</span>
                  </div>
                  <div className="space-y-1 text-slate-700">
                    <div>Name: <strong>{activeIncident.touristName}</strong></div>
                    <div>Phone: <strong className="font-mono">{activeIncident.touristPhone}</strong></div>
                    <div>Tourist ID: <strong className="font-mono">{activeIncident.touristId}</strong></div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-red-600" />
                    <span>Locked GPS Location</span>
                  </div>
                  <div className="space-y-1 text-slate-700">
                    <div className="line-clamp-2">{activeIncident.location.address}</div>
                    <div className="font-mono text-[11px] text-slate-500">
                      {activeIncident.location.lat.toFixed(5)}° N, {activeIncident.location.lng.toFixed(5)}° E
                    </div>
                  </div>
                </div>
              </div>

              {/* Incident Description */}
              <div className="p-4 rounded-2xl bg-red-50/60 border border-red-200 text-xs space-y-1">
                <div className="font-bold text-red-950">Distress Declaration:</div>
                <p className="text-red-900 leading-relaxed">{activeIncident.description}</p>
              </div>

              {/* Assigned Response Force Overview */}
              {activeIncident.assignedTeamName ? (
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between text-xs">
                  <div className="space-y-1">
                    <span className="text-blue-600 font-semibold block text-[10px] uppercase tracking-wider">
                      Currently Assigned Response Force
                    </span>
                    <div className="font-black text-sm text-slate-900">{activeIncident.assignedTeamName}</div>
                    <div className="text-slate-600 text-xs">Category: {activeIncident.assignedTeamType}</div>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="text-[10px] font-bold text-blue-800 bg-blue-200 px-2 py-0.5 rounded-full">
                      STATUS: {activeIncident.status}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-900">No response force has been deployed to this incident yet.</span>
                  <button
                    onClick={() => setDeployModalOpen(true)}
                    className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold text-xs"
                  >
                    Deploy Nearest Force
                  </button>
                </div>
              )}

              {/* Status Stepper Progression */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Operational Status Progression
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5 text-[10px] font-bold">
                  {['REPORTED', 'ACKNOWLEDGED', 'DISPATCHED', 'RESPONDING', 'ON_SITE', 'RESOLVED'].map((st) => (
                    <button
                      key={st}
                      onClick={() => updateEmergencyStatus(activeIncident.id, st as any, `Status manually progressed to ${st}`)}
                      className={`p-2 rounded-xl text-center border transition-all ${
                        activeIncident.status === st
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real-time Timeline */}
              <div className="space-y-3 pt-2 border-t">
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Audit Timeline & Operation Notes
                </div>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1 text-xs">
                  {activeIncident.timeline.map((event, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border flex items-start gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-1 shrink-0"></div>
                      <div className="flex-1 space-y-0.5">
                        <div className="font-bold text-slate-900">{event.note}</div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {new Date(event.timestamp).toLocaleTimeString()} • Operator: {event.actor}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border text-center text-slate-500">
              Select an incident from the queue to view command controls.
            </div>
          )}
        </div>
      </div>

      {/* Force Deployment Modal with AI Proximity Recommendation */}
      {deployModalOpen && activeIncident && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 border border-slate-200 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="text-base font-black text-slate-950">Intelligent Force Dispatch</h3>
                <p className="text-xs text-slate-500">Incident {activeIncident.id} ({activeIncident.type})</p>
              </div>
              <button
                onClick={() => setDeployModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 flex items-center gap-2 text-xs text-purple-950">
              <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
              <span>Recommended unit selected based on proximity to <strong>{activeIncident.location.address}</strong></span>
            </div>

            <form onSubmit={handleDeploy} className="space-y-4 text-xs">
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {availableTeams.map((team, idx) => (
                  <label
                    key={team.id}
                    className={`flex items-center justify-between p-3 rounded-2xl border-2 cursor-pointer transition-all ${
                      selectedTeamId === team.id || (!selectedTeamId && idx === 0)
                        ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="responseTeam"
                        value={team.id}
                        checked={selectedTeamId === team.id || (!selectedTeamId && idx === 0)}
                        onChange={() => setSelectedTeamId(team.id)}
                        className="text-blue-600"
                      />
                      <div>
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{team.name}</span>
                          {idx === 0 && (
                            <span className="text-[10px] bg-purple-600 text-white font-black px-1.5 py-0.2 rounded">
                              FASTEST
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500">{team.type} • {team.personnelCount} Officers</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-blue-600 font-mono">{team.distanceKm} km away</div>
                      <div className="text-[10px] text-slate-500 font-mono">ETA ~{team.etaMin} mins</div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setDeployModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black shadow-md shadow-blue-600/30"
                >
                  Confirm Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminTouristsPage: React.FC = () => {
  const { tourists, emergencies, selectTourist, selectedTouristId } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedTouristModal, setSelectedTouristModal] = useState<any | null>(null);

  const filteredTourists = tourists.filter((t) => {
    const matchesStatus = statusFilter === 'ALL' || t.safetyStatus === statusFilter;
    const matchesSearch =
      t.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.currentTrip.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-950">Tourist Dossier Registry</h1>
          <p className="text-xs text-slate-500">
            National identity verification status, active destinations, and consent indicators.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search tourists by name, ID, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-slate-900 outline-none w-64"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {['ALL', 'SAFE', 'WARNING', 'EMERGENCY'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  statusFilter === st ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tourist Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-black uppercase text-slate-500 border-b">
              <tr>
                <th className="py-3.5 px-4">Tourist Profile</th>
                <th className="py-3.5 px-4">Government ID</th>
                <th className="py-3.5 px-4">Active Destination</th>
                <th className="py-3.5 px-4">Emergency Contact</th>
                <th className="py-3.5 px-4">GPS Consent</th>
                <th className="py-3.5 px-4">Safety Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTourists.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={t.avatar}
                        alt={t.fullName}
                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{t.fullName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {t.id} • {t.nationality}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">{t.govIdType}</div>
                    <div className="text-[11px] font-mono text-slate-500">{t.govIdNumberMasked}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">{t.currentTrip.destination}</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {t.currentTrip.startDate} → {t.currentTrip.endDate}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">{t.emergencyContact.name}</div>
                    <div className="text-[11px] font-mono text-slate-500">{t.emergencyContact.phone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.locationConsent
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {t.locationConsent ? 'ACTIVE' : 'PAUSED'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                        t.safetyStatus === 'SAFE'
                          ? 'bg-emerald-100 text-emerald-800'
                          : t.safetyStatus === 'EMERGENCY'
                          ? 'bg-red-100 text-red-800 animate-pulse'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {t.safetyStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedTouristModal(t)}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tourist Inspection Modal */}
      {selectedTouristModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 text-xs">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={selectedTouristModal.avatar}
                  alt={selectedTouristModal.fullName}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <div>
                  <h3 className="text-base font-black text-slate-950">{selectedTouristModal.fullName}</h3>
                  <p className="text-[11px] text-slate-500 font-mono">Dossier ID: {selectedTouristModal.id}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTouristModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-2xl border space-y-1">
                <span className="text-[10px] font-bold text-slate-500 block">ID TYPE</span>
                <span className="font-bold text-slate-900">{selectedTouristModal.govIdType}</span>
                <span className="text-[11px] font-mono text-slate-600 block">
                  {selectedTouristModal.govIdNumberMasked}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border space-y-1">
                <span className="text-[10px] font-bold text-slate-500 block">PHONE & EMAIL</span>
                <span className="font-mono font-bold text-slate-900">{selectedTouristModal.phone}</span>
                <span className="text-[11px] text-slate-600 truncate block">{selectedTouristModal.email}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border space-y-1">
              <span className="text-[10px] font-bold text-slate-500 block">CURRENT GEO-COORDINATES</span>
              <div className="font-semibold text-slate-900">{selectedTouristModal.currentLocation.address}</div>
              <div className="text-[11px] font-mono text-slate-500">
                {selectedTouristModal.currentLocation.lat}°, {selectedTouristModal.currentLocation.lng}° (±
                {selectedTouristModal.currentLocation.accuracy}m)
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border space-y-1">
              <span className="text-[10px] font-bold text-slate-500 block">EMERGENCY CONTACT</span>
              <div className="font-bold text-slate-900">
                {selectedTouristModal.emergencyContact.name} ({selectedTouristModal.emergencyContact.relationship})
              </div>
              <div className="font-mono text-slate-600">{selectedTouristModal.emergencyContact.phone}</div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedTouristModal(null)}
                className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
