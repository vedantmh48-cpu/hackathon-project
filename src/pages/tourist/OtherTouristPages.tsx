import React, { useState } from 'react';
import {
  User,
  Shield,
  CreditCard,
  Phone,
  Compass,
  Lock,
  Edit3,
  CheckCircle2,
  MapPin,
  Save,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SosModal } from '../../components/emergency/SosModal';

export const TouristProfilePage: React.FC = () => {
  const { currentTourist, updateTouristProfile, updateLocationConsent } = useApp();
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: currentTourist?.fullName || '',
    phone: currentTourist?.phone || '',
    email: currentTourist?.email || '',
    nationality: currentTourist?.nationality || '',
    emergencyName: currentTourist?.emergencyContact.name || '',
    emergencyRel: currentTourist?.emergencyContact.relationship || '',
    emergencyPhone: currentTourist?.emergencyContact.phone || '',
    emergencyEmail: currentTourist?.emergencyContact.email || '',
  });

  const handleSave = () => {
    if (!currentTourist) return;
    updateTouristProfile(currentTourist.id, {
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      nationality: formData.nationality,
      emergencyContact: {
        ...currentTourist.emergencyContact,
        name: formData.emergencyName,
        relationship: formData.emergencyRel,
        phone: formData.emergencyPhone,
        email: formData.emergencyEmail,
      },
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center gap-6">
        <img
          src={currentTourist?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
          alt={currentTourist?.fullName}
          className="w-24 h-24 rounded-full object-cover border-4 border-slate-100 shadow-md"
        />
        <div className="flex-1 text-center sm:text-left space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-black text-slate-900">{currentTourist?.fullName}</h1>
            <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verified Dossier</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 font-mono">
            Tourist ID: {currentTourist?.id} • Registered: {currentTourist?.registeredAt?.split('T')[0]}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2 text-xs text-slate-600">
            <span>Nationality: <strong>{currentTourist?.nationality}</strong></span>
            <span>•</span>
            <span>ID: <strong>{currentTourist?.govIdType}</strong> ({currentTourist?.govIdNumberMasked})</span>
          </div>
        </div>

        <button
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
        >
          {isEditing ? <Save className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Personal & Contact */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b pb-2">
            <User className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-sm text-slate-900">Personal Information</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-500 font-medium mb-1">Full Legal Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full p-2 rounded-lg border text-xs"
                />
              ) : (
                <div className="font-semibold text-slate-900">{currentTourist?.fullName}</div>
              )}
            </div>

            <div>
              <label className="block text-slate-500 font-medium mb-1">Mobile Phone</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-2 rounded-lg border text-xs font-mono"
                />
              ) : (
                <div className="font-mono text-slate-900">{currentTourist?.phone}</div>
              )}
            </div>

            <div>
              <label className="block text-slate-500 font-medium mb-1">Email Address</label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-2 rounded-lg border text-xs"
                />
              ) : (
                <div className="text-slate-900">{currentTourist?.email}</div>
              )}
            </div>
          </div>
        </div>

        {/* 2. Identity Verification Dossier */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b pb-2">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-sm text-slate-900">Identity & Government Clearance</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-950">{currentTourist?.govIdType}</span>
                <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-bold">
                  VERIFIED
                </span>
              </div>
              <div className="font-mono text-xs font-bold text-emerald-800">
                {currentTourist?.govIdNumberMasked}
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border text-[11px] text-slate-600 space-y-1">
              <div className="font-bold text-slate-900 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-blue-600" />
                <span>SHA-256 Tokenized Cryptographic Record</span>
              </div>
              <p>Government ID tokens are immutable and validated against the national safety database.</p>
            </div>
          </div>
        </div>

        {/* 3. Emergency Contacts */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b pb-2">
            <Phone className="w-4 h-4 text-red-600" />
            <h3 className="font-bold text-sm text-slate-900">Primary Emergency Contact</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-500 font-medium mb-1">Contact Name & Relationship</label>
              {isEditing ? (
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={formData.emergencyName}
                    onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
                    className="p-2 rounded-lg border text-xs"
                    placeholder="Name"
                  />
                  <input
                    type="text"
                    value={formData.emergencyRel}
                    onChange={(e) => setFormData({ ...formData, emergencyRel: e.target.value })}
                    className="p-2 rounded-lg border text-xs"
                    placeholder="Relationship"
                  />
                </div>
              ) : (
                <div className="font-bold text-slate-900">
                  {currentTourist?.emergencyContact.name} ({currentTourist?.emergencyContact.relationship})
                </div>
              )}
            </div>

            <div>
              <label className="block text-slate-500 font-medium mb-1">Emergency Phone</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.emergencyPhone}
                  onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                  className="w-full p-2 rounded-lg border text-xs font-mono"
                />
              ) : (
                <div className="font-mono text-slate-900">{currentTourist?.emergencyContact.phone}</div>
              )}
            </div>

            <div>
              <label className="block text-slate-500 font-medium mb-1">Emergency Email</label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.emergencyEmail}
                  onChange={(e) => setFormData({ ...formData, emergencyEmail: e.target.value })}
                  className="w-full p-2 rounded-lg border text-xs"
                />
              ) : (
                <div className="text-slate-600">{currentTourist?.emergencyContact.email}</div>
              )}
            </div>
          </div>
        </div>

        {/* 4. Safety & Privacy Consent */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b pb-2">
            <Shield className="w-4 h-4 text-purple-600" />
            <h3 className="font-bold text-sm text-slate-900">Safety & Telemetry Consent</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 border flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 block">GPS Telemetry Sharing</span>
                <span className="text-slate-500 text-[11px]">Stream coordinates during active tour</span>
              </div>
              <button
                onClick={() => updateLocationConsent(!currentTourist?.locationConsent)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  currentTourist?.locationConsent
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {currentTourist?.locationConsent ? 'ENABLED' : 'PAUSED'}
              </button>
            </div>

            <div className="text-[11px] text-slate-500 p-2.5 bg-blue-50/50 rounded-xl border border-blue-100">
              Your location is protected under National Data Protection directives and shared strictly on an emergency need basis.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TouristTripPage: React.FC = () => {
  const { currentTourist, updateTouristProfile } = useApp();
  const [destination, setDestination] = useState(currentTourist?.currentTrip.destination || '');
  const [startDate, setStartDate] = useState(currentTourist?.currentTrip.startDate || '');
  const [endDate, setEndDate] = useState(currentTourist?.currentTrip.endDate || '');
  const [accommodation, setAccommodation] = useState(currentTourist?.currentTrip.accommodation || '');
  const [groupSize, setGroupSize] = useState(currentTourist?.currentTrip.groupSize || 2);
  const [plannedDestinations, setPlannedDestinations] = useState(
    currentTourist?.currentTrip.plannedDestinations.join(', ') || ''
  );

  const handleUpdateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTourist) return;
    updateTouristProfile(currentTourist.id, {
      currentTrip: {
        destination,
        startDate,
        endDate,
        accommodation,
        groupSize: Number(groupSize),
        plannedDestinations: plannedDestinations.split(',').map((s) => s.trim()),
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
          <Compass className="w-4 h-4" />
          <span>Travel Registration Dossier</span>
        </div>
        <h1 className="text-2xl font-black text-slate-950">Active Trip Information</h1>
        <p className="text-xs text-slate-500">
          Keeping your destination itinerary up to date helps local disaster and police units coordinate faster in emergencies.
        </p>
      </div>

      <form onSubmit={handleUpdateTrip} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">Primary Tour Destination</label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Trip Start Date</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Trip End Date</label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Hotel / Accommodation</label>
            <input
              type="text"
              required
              value={accommodation}
              onChange={(e) => setAccommodation(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Travel Group Size</label>
            <input
              type="number"
              min={1}
              required
              value={groupSize}
              onChange={(e) => setGroupSize(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">Planned Attractions / Waypoints (Comma separated)</label>
            <textarea
              rows={3}
              value={plannedDestinations}
              onChange={(e) => setPlannedDestinations(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md transition-colors"
        >
          Update Itinerary
        </button>
      </form>
    </div>
  );
};

export const TouristHistoryPage: React.FC = () => {
  const { currentTourist, emergencies } = useApp();
  const myEmergencies = emergencies.filter((e) => e.touristId === currentTourist?.id);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-950">Emergency Incident History</h1>
        <p className="text-xs text-slate-500">
          Complete chronological timeline of your SOS broadcasts and authorized response force interventions.
        </p>
      </div>

      {myEmergencies.length === 0 ? (
        <div className="bg-white p-8 rounded-3xl border text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="font-bold text-slate-900 text-sm">No Emergency Incidents Recorded</h3>
          <p className="text-xs text-slate-500">All your active journeys have remained completely safe.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {myEmergencies.map((emg) => (
            <div key={emg.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-black text-base text-red-600 tracking-wide font-mono">{emg.id}</span>
                  <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 text-xs font-bold rounded-full">
                    {emg.type}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Status:</span>
                  <span
                    className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                      emg.status === 'RESOLVED'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800 animate-pulse'
                    }`}
                  >
                    {emg.status}
                  </span>
                </div>
              </div>

              <div className="text-xs space-y-2 text-slate-700">
                <p><strong>Description:</strong> {emg.description}</p>
                <div className="flex items-center gap-2 text-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  <span>{emg.location.address}</span>
                </div>
                {emg.assignedTeamName && (
                  <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-200 text-blue-900 font-semibold">
                    Assigned Unit: {emg.assignedTeamName} ({emg.assignedTeamType})
                  </div>
                )}
              </div>

              {/* Timeline */}
              <div className="pt-2 border-t space-y-2">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Incident Timeline</div>
                <div className="space-y-2 text-xs">
                  {emg.timeline.map((event, idx) => (
                    <div key={idx} className="flex items-start gap-2 pl-2 border-l-2 border-blue-500">
                      <div className="flex-1">
                        <div className="font-bold text-slate-900">{event.note}</div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {new Date(event.timestamp).toLocaleString()} • {event.actor}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const TouristAlertsPage: React.FC = () => {
  const { alerts } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
          <AlertTriangle className="w-4 h-4" />
          <span>Regional Safety Grid</span>
        </div>
        <h1 className="text-2xl font-black text-slate-950">Active Safety Bulletins & Advisories</h1>
        <p className="text-xs text-slate-500">
          Real-time weather, marine, crowd, and route warnings broadcasted by state emergency cells.
        </p>
      </div>

      <div className="space-y-4">
        {alerts.map((alt) => {
          const isCritical = alt.severity === 'CRITICAL' || alt.severity === 'HIGH';
          return (
            <div
              key={alt.id}
              className={`p-6 rounded-3xl border shadow-xs space-y-3 ${
                isCritical ? 'bg-red-50/60 border-red-200' : 'bg-amber-50/60 border-amber-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      isCritical ? 'bg-red-600 animate-ping' : 'bg-amber-500'
                    }`}
                  ></span>
                  <h3 className="font-black text-base text-slate-900">{alt.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-white rounded-full border">
                    {alt.type}
                  </span>
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                      isCritical ? 'bg-red-600 text-white' : 'bg-amber-600 text-white'
                    }`}
                  >
                    {alt.severity}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">{alt.description}</p>

              <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between text-[11px] text-slate-500">
                <span>Location: <strong>{alt.locationName}</strong> (Radius: {alt.coordinates.radiusKm} km)</span>
                <span>Published by: <strong>{alt.publishedBy}</strong></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const TouristSosPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(true);
  return (
    <div className="py-12 text-center">
      <SosModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export const TouristSettingsPage: React.FC = () => {
  const { currentTourist, updateLocationConsent } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-950">Safety Account Settings</h1>
        <p className="text-xs text-slate-500">Manage your notifications, data consent, and security authentication.</p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6 text-xs">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Background GPS Telemetry</h4>
            <p className="text-slate-500">Allow government command system to track coordinates for rapid dispatch.</p>
          </div>
          <button
            onClick={() => updateLocationConsent(!currentTourist?.locationConsent)}
            className={`px-4 py-2 rounded-xl font-bold ${
              currentTourist?.locationConsent ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
            }`}
          >
            {currentTourist?.locationConsent ? 'Active' : 'Disabled'}
          </button>
        </div>

        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Audio SOS Siren on Device</h4>
            <p className="text-slate-500">Trigger high-decibel local beacon on phone when SOS is pressed.</p>
          </div>
          <button className="px-4 py-2 rounded-xl font-bold bg-emerald-600 text-white">Enabled</button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">SMS Next-of-Kin Dispatch</h4>
            <p className="text-slate-500">Auto-send SMS with Google Maps coordinates to primary emergency contact.</p>
          </div>
          <button className="px-4 py-2 rounded-xl font-bold bg-emerald-600 text-white">Enabled</button>
        </div>
      </div>
    </div>
  );
};
