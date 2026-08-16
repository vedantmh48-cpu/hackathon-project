import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Users,
  Shield,
  Radio,
  Truck,
  AlertTriangle,
  Activity,
  CheckCircle2,
  Clock,
  ArrowRight,
  Eye,
  AlertOctagon,
  ChevronRight,
  RefreshCw,
  Search,
  Filter,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/maps/SafetyMap';
import { EmergencyIncident } from '../../types';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    tourists,
    emergencies,
    teams,
    alerts,
    stats,
    selectedEmergencyId,
    selectEmergency,
    resolveEmergency,
  } = useApp();

  const [filterType, setFilterType] = useState<string>('ALL');

  const activeEmergencies = emergencies.filter(
    (e) => e.status !== 'RESOLVED' && e.status !== 'CANCELLED'
  );

  const filteredEmergencies =
    filterType === 'ALL'
      ? emergencies
      : emergencies.filter((e) => (filterType === 'ACTIVE' ? e.status !== 'RESOLVED' : e.status === filterType));

  return (
    <div className="space-y-6">
      {/* Top Banner / System Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>National Central Command Desk • SIH 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Tourist Emergency Command Center</h1>
          <p className="text-xs text-slate-400">
            Real-time multi-force telemetry monitoring, distress triage, and rapid force dispatch.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/emergencies"
            className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-red-600/30 flex items-center gap-2 animate-pulse"
          >
            <AlertOctagon className="w-4 h-4" />
            <span>{activeEmergencies.length} Active Distress Calls</span>
          </Link>
          <Link
            to="/admin/live-map"
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700"
          >
            Fullscreen Map
          </Link>
        </div>
      </div>

      {/* 8 Metric KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Registered</div>
          <div className="text-xl font-black text-slate-950">{stats.totalTourists}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Safe Tourists</div>
          <div className="text-xl font-black text-emerald-600">{stats.safeTourists}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Active Emergencies</div>
          <div className="text-xl font-black text-red-600">{stats.activeEmergencies}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Incidents</div>
          <div className="text-xl font-black text-slate-900">{stats.totalEmergencies}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Forces Deployed</div>
          <div className="text-xl font-black text-blue-600">{stats.teamsDeployed}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Resolved</div>
          <div className="text-xl font-black text-emerald-700">{stats.resolvedEmergencies}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">Active Alerts</div>
          <div className="text-xl font-black text-amber-600">{stats.activeAlerts}</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Avg Response</div>
          <div className="text-xl font-black text-indigo-600">{stats.avgResponseTimeMinutes}m</div>
        </div>
      </div>

      {/* Main Interactive Map Section */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-md space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-600 animate-ping"></div>
            <h2 className="text-base font-extrabold text-slate-900">National Integrated Live Telemetry Map</h2>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Safe Tourists
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span> Active Emergencies
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Response Teams
            </span>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <SafetyMap
            center={[18.9438, 72.8232]}
            zoom={13}
            tourists={tourists}
            emergencies={emergencies}
            responseTeams={teams}
            alerts={alerts}
            height="460px"
          />
        </div>
      </div>

      {/* Active Emergencies Table Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              <span>Real-Time Incident Triage Queue</span>
            </h2>
            <p className="text-xs text-slate-500">Prioritized by severity & timestamp SLA</p>
          </div>

          <div className="flex items-center gap-2">
            {['ALL', 'ACTIVE', 'RESOLVED'].map((f) => (
              <button
                key={f}
                onClick={() => setFilterType(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  filterType === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-black uppercase text-slate-500 border-y">
              <tr>
                <th className="py-3 px-3">Incident ID</th>
                <th className="py-3 px-3">Tourist / Contact</th>
                <th className="py-3 px-3">Type & Severity</th>
                <th className="py-3 px-3">Location Coordinates</th>
                <th className="py-3 px-3">Assigned Unit</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmergencies.map((emg) => (
                <tr key={emg.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-red-600">{emg.id}</td>
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{emg.touristName}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{emg.touristPhone}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block">{emg.type}</span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        emg.priority === 'CRITICAL'
                          ? 'bg-red-100 text-red-800'
                          : emg.priority === 'HIGH'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {emg.priority}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-medium text-slate-800 truncate max-w-xs">{emg.location.address}</div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {emg.location.lat.toFixed(4)}°, {emg.location.lng.toFixed(4)}°
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    {emg.assignedTeamName ? (
                      <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-lg border border-blue-200">
                        {emg.assignedTeamName}
                      </span>
                    ) : (
                      <span className="text-red-500 font-bold bg-red-50 px-2 py-0.5 rounded text-[10px]">
                        UNASSIGNED
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                        emg.status === 'RESOLVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800 animate-pulse'
                      }`}
                    >
                      {emg.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        to="/admin/emergencies"
                        onClick={() => selectEmergency(emg.id)}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-[11px]"
                      >
                        Dispatch / Manage
                      </Link>
                      {emg.status !== 'RESOLVED' && (
                        <button
                          onClick={() => resolveEmergency(emg.id, 'Incident safely resolved by command desk.')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px]"
                        >
                          Resolve
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
