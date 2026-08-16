import React, { useState } from 'react';
import {
  Map as MapIcon,
  Truck,
  ShieldCheck,
  Radio,
  BarChart3,
  FileText,
  History,
  Settings as SettingsIcon,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Download,
  Printer,
  Sparkles,
  RefreshCw,
  Clock,
  Layers,
  MapPin,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/maps/SafetyMap';
import { SafetyAlert, ResponseTeam } from '../../types';

export const AdminLiveMapPage: React.FC = () => {
  const { tourists, emergencies, teams, alerts } = useApp();
  const [showTourists, setShowTourists] = useState(true);
  const [showEmergencies, setShowEmergencies] = useState(true);
  const [showTeams, setShowTeams] = useState(true);
  const [showAlerts, setShowAlerts] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-950">Live Command GIS Map</h1>
          <p className="text-xs text-slate-500">
            Real-time geospatial visualization of tourists, emergencies, and field units.
          </p>
        </div>

        {/* Map Layer Toggles */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={showTourists}
              onChange={(e) => setShowTourists(e.target.checked)}
              className="rounded"
            />
            <span className="font-semibold text-slate-700">Tourists ({tourists.length})</span>
          </label>
          <label className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-700 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={showEmergencies}
              onChange={(e) => setShowEmergencies(e.target.checked)}
              className="rounded"
            />
            <span className="font-semibold">Emergencies ({emergencies.length})</span>
          </label>
          <label className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={showTeams}
              onChange={(e) => setShowTeams(e.target.checked)}
              className="rounded"
            />
            <span className="font-semibold">Response Teams ({teams.length})</span>
          </label>
          <label className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={showAlerts}
              onChange={(e) => setShowAlerts(e.target.checked)}
              className="rounded"
            />
            <span className="font-semibold">Alert Geofences ({alerts.length})</span>
          </label>
        </div>
      </div>

      <div className="bg-white p-3 rounded-3xl border border-slate-200 shadow-md">
        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <SafetyMap
            center={[18.9438, 72.8232]}
            zoom={13}
            tourists={showTourists ? tourists : []}
            emergencies={showEmergencies ? emergencies : []}
            responseTeams={showTeams ? teams : []}
            alerts={showAlerts ? alerts : []}
            height="620px"
          />
        </div>
      </div>
    </div>
  );
};

export const AdminDeploymentsPage: React.FC = () => {
  const { emergencies, teams } = useApp();
  const deployedIncidents = emergencies.filter((e) => e.assignedTeamId);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-950">Active Force Deployments</h1>
        <p className="text-xs text-slate-500">
          Real-time tracking of mobilized police units, ambulances, and disaster rescue teams in the field.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deployedIncidents.map((emg) => (
          <div key={emg.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="font-mono text-sm font-black text-red-600">{emg.id}</span>
              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-black rounded-full">
                {emg.status}
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Assigned Unit</span>
                <span className="font-black text-slate-900 text-sm">{emg.assignedTeamName}</span>
                <span className="text-slate-500 block">({emg.assignedTeamType})</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Tourist</span>
                <span className="font-bold text-slate-800">{emg.touristName}</span> ({emg.touristPhone})
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Location</span>
                <div className="font-medium text-slate-800 truncate">{emg.location.address}</div>
              </div>
            </div>

            <div className="pt-2 border-t flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Dispatched: {new Date(emg.timestamp).toLocaleTimeString()}</span>
              <span className="text-emerald-600 font-bold">LIVE TELEMETRY ON</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminResponseTeamsPage: React.FC = () => {
  const { teams, updateTeamStatus } = useApp();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-950">Response Force Fleet Management</h1>
        <p className="text-xs text-slate-500">
          Standby status, unit readiness, and communications for coordinated field teams.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div key={team.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <h3 className="font-black text-sm text-slate-900">{team.name}</h3>
              </div>
              <span className="font-mono text-xs text-slate-400">{team.id}</span>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Force Type:</span>
                <span className="font-bold text-slate-900">{team.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Personnel:</span>
                <span className="font-semibold text-slate-800">{team.personnelCount} Trained Officers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Radio Channel:</span>
                <span className="font-mono font-bold text-blue-600">{team.contactFrequency}</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-0.5">Base Station:</span>
                <span className="font-medium text-slate-800 line-clamp-1">{team.currentLocation.address}</span>
              </div>
            </div>

            {/* Status Control */}
            <div className="pt-3 border-t flex items-center justify-between text-xs">
              <span className="text-slate-500 font-semibold">Readiness:</span>
              <select
                value={team.status}
                onChange={(e) => updateTeamStatus(team.id, e.target.value as any)}
                className={`px-2.5 py-1 rounded-lg font-bold border text-xs outline-none ${
                  team.status === 'AVAILABLE'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : team.status === 'DISPATCHED'
                    ? 'bg-blue-50 text-blue-800 border-blue-300'
                    : 'bg-amber-50 text-amber-800 border-amber-300'
                }`}
              >
                <option value="AVAILABLE">AVAILABLE (STANDBY)</option>
                <option value="DISPATCHED">DISPATCHED</option>
                <option value="BUSY">BUSY</option>
                <option value="OFFLINE">OFFLINE</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminAlertsHubPage: React.FC = () => {
  const { alerts, createAlert } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'WEATHER' | 'RESTRICTED_AREA' | 'DISASTER' | 'SECURITY' | 'ROUTE_WARNING'>(
    'WEATHER'
  );
  const [newSeverity, setNewSeverity] = useState<'INFO' | 'WARNING' | 'HIGH' | 'CRITICAL'>('WARNING');
  const [newDesc, setNewDesc] = useState('');
  const [newLocation, setNewLocation] = useState('Colaba Coastal Line');
  const [newRadius, setNewRadius] = useState(3.5);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createAlert({
      title: newTitle,
      type: newType,
      severity: newSeverity,
      description: newDesc,
      locationName: newLocation,
      coordinates: {
        lat: 18.922,
        lng: 72.834,
        radiusKm: Number(newRadius),
      },
      publishedBy: 'National Command Center Desk',
      expiresAt: new Date(Date.now() + 86400000 * 2).toISOString(),
    });
    setModalOpen(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-950">Safety Broadcast & Geofence Hub</h1>
          <p className="text-xs text-slate-500">
            Publish high tide warnings, weather emergencies, and perimeter notices to tourists.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Broadcast New Alert</span>
        </button>
      </div>

      <div className="space-y-4">
        {alerts.map((alt) => (
          <div key={alt.id} className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-base text-slate-900">{alt.title}</h3>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-slate-400">{alt.id}</span>
                <span className="font-bold px-2.5 py-0.5 bg-slate-100 text-slate-800 rounded-full">{alt.type}</span>
                <span
                  className={`font-black px-2.5 py-0.5 rounded-full ${
                    alt.severity === 'CRITICAL'
                      ? 'bg-red-600 text-white'
                      : alt.severity === 'HIGH'
                      ? 'bg-amber-600 text-white'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  {alt.severity}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{alt.description}</p>

            <div className="pt-2 border-t flex flex-wrap items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Target Region: {alt.locationName} (Radius: {alt.coordinates.radiusKm} km)</span>
              <span>Published: {new Date(alt.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreate}
            className="bg-white max-w-lg w-full rounded-3xl p-6 border shadow-2xl space-y-4 text-xs animate-in zoom-in-95 duration-150"
          >
            <h3 className="text-base font-black text-slate-950 border-b pb-2">Broadcast Safety Advisory</h3>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Alert Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. High Swell Advisory along Marine Drive"
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Type</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border bg-white"
                >
                  <option value="WEATHER">Weather Advisory</option>
                  <option value="RESTRICTED_AREA">Restricted Area</option>
                  <option value="DISASTER">Disaster Warning</option>
                  <option value="SECURITY">Security Alert</option>
                  <option value="ROUTE_WARNING">Route Warning</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Severity Level</label>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border bg-white"
                >
                  <option value="INFO">INFO</option>
                  <option value="WARNING">WARNING</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Target Geofence Name</label>
              <input
                type="text"
                required
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full p-2.5 rounded-xl border text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Warning Description</label>
              <textarea
                rows={3}
                required
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Write detailed instructions for tourists..."
                className="w-full p-2.5 rounded-xl border text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold shadow"
              >
                Broadcast to Grid
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export const AdminAnalyticsPage: React.FC = () => {
  const { stats, emergencies, tourists } = useApp();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-950">Safety Intelligence & SLA Analytics</h1>
        <p className="text-xs text-slate-500">
          Aggregated response telemetry, incident category distributions, and regional safety scores.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3 text-center">
          <div className="text-xs font-bold text-slate-500 uppercase">Average Emergency Response Time</div>
          <div className="font-mono text-4xl font-black text-blue-600">{stats.avgResponseTimeMinutes} mins</div>
          <p className="text-xs text-emerald-600 font-bold">18% faster than national target SLA (&lt;6 mins)</p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3 text-center">
          <div className="text-xs font-bold text-slate-500 uppercase">Distress Resolution Rate</div>
          <div className="font-mono text-4xl font-black text-emerald-600">92.4%</div>
          <p className="text-xs text-slate-500">Successfully closed with full audit dossiers</p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3 text-center">
          <div className="text-xs font-bold text-slate-500 uppercase">Active Telemetry Precision</div>
          <div className="font-mono text-4xl font-black text-purple-600">±8.2 m</div>
          <p className="text-xs text-slate-500">High-resolution GPS telemetry lock</p>
        </div>
      </div>

      {/* Incident Distribution Breakdown */}
      <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4 text-xs">
        <h3 className="font-black text-base text-slate-900">Incident Distribution by Category</h3>
        <div className="space-y-3">
          {[
            { label: 'Medical Emergencies (Cardiac, Trauma, Heatstroke)', pct: 40, color: 'bg-red-500' },
            { label: 'Police Assistance (Theft, Harassment, Dispute)', pct: 28, color: 'bg-blue-500' },
            { label: 'Missing Persons & Wayfinding Distress', pct: 18, color: 'bg-amber-500' },
            { label: 'Marine / Coastal High Tide Rescues', pct: 14, color: 'bg-emerald-500' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-800">
                <span>{item.label}</span>
                <span className="font-mono font-bold">{item.pct}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminReportsPage: React.FC = () => {
  const { emergencies } = useApp();

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Incident ID,Tourist,Type,Priority,Status,Timestamp,Assigned Unit']
        .concat(
          emergencies.map(
            (e) =>
              `${e.id},"${e.touristName}",${e.type},${e.priority},${e.status},${e.timestamp},"${e.assignedTeamName || 'None'}"`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Tourist_Safety_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-950">Official Reports & Exports</h1>
          <p className="text-xs text-slate-500">
            Generate regulatory safety compliance reports for Ministry of Tourism and Law Enforcement.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
        >
          <Download className="w-4 h-4" />
          <span>Export Emergency Log CSV</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-sm text-slate-900">Incident Dossiers for Regulatory Review</h3>
        <div className="divide-y text-xs">
          {emergencies.map((e) => (
            <div key={e.id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-slate-900">
                  {e.id} • {e.type} ({e.touristName})
                </div>
                <div className="text-slate-500 text-[11px]">{e.location.address}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-slate-400">
                  {new Date(e.timestamp).toLocaleDateString()}
                </span>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded">
                  {e.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminAuditLogsPage: React.FC = () => {
  const { auditLogs } = useApp();
  const [search, setSearch] = useState('');

  const filteredLogs = auditLogs.filter(
    (l) =>
      l.details.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.userId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-950">Immutable Regulatory Audit Trail</h1>
          <p className="text-xs text-slate-500">
            Cryptographic ledger tracking all operator logins, SOS dispatches, and dossier lookups.
          </p>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Filter audit logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-2 rounded-xl border text-xs outline-none w-56"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-black uppercase text-slate-500 border-b">
              <tr>
                <th className="py-3 px-4">Log ID</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Officer / Entity</th>
                <th className="py-3 px-4">Action Event</th>
                <th className="py-3 px-4">Details</th>
                <th className="py-3 px-4">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-4 font-bold text-slate-900">{log.id}</td>
                  <td className="py-3 px-4 text-slate-500">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="py-3 px-4 font-bold text-blue-600">{log.userId}</td>
                  <td className="py-3 px-4 font-sans font-bold text-slate-800">{log.action}</td>
                  <td className="py-3 px-4 font-sans text-slate-600 max-w-md truncate">{log.details}</td>
                  <td className="py-3 px-4 text-slate-400">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminSettingsPage: React.FC = () => {
  const { resetToDefaultData } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-950">Command Desk Configuration</h1>
        <p className="text-xs text-slate-500">Configure emergency dispatch thresholds, geofencing intervals, and integrations.</p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6 text-xs">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Automated Audio Alarm in Command Center</h4>
            <p className="text-slate-500">Play high-priority siren tone whenever a CRITICAL SOS is triggered.</p>
          </div>
          <button className="px-4 py-2 rounded-xl font-bold bg-emerald-600 text-white">Active</button>
        </div>

        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Response SLA Escalation Timeout</h4>
            <p className="text-slate-500">Escalate unassigned incidents to State Commissioner after 3 minutes.</p>
          </div>
          <span className="font-mono font-bold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg">180s</span>
        </div>

        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Prototype State Reset</h4>
            <p className="text-slate-500">Reset all emergency queues and tourist markers to original SIH baseline.</p>
          </div>
          <button
            onClick={() => {
              resetToDefaultData();
              alert('System state has been reset to default baseline.');
            }}
            className="px-4 py-2 rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white shadow"
          >
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
};
