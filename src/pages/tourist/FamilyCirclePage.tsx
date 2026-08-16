import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  MapPin,
  Shield,
  Phone,
  Mail,
  Trash2,
  Copy,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Navigation,
  Plus,
  X,
  Clock,
  Heart,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FamilyMember, FamilyCircle } from '../../types';
import { SafetyMap } from '../../components/maps/SafetyMap';
import { makePhoneCall, sendSMS, openInMaps } from '../../services/locationService';

export const FamilyCirclePage: React.FC = () => {
  const {
    currentTourist,
    familyCircles,
    createFamilyCircle,
    addFamilyMember,
    removeFamilyMember,
    joinFamilyCircle,
    deleteFamilyCircle,
  } = useApp();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [selectedCircleId, setSelectedCircleId] = useState<string | null>(null);
  const [circleName, setCircleName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Add member form
  const [newMember, setNewMember] = useState({
    name: '',
    phone: '',
    email: '',
    relationship: '',
  });

  const selectedCircle = familyCircles.find((c) => c.id === selectedCircleId) || familyCircles[0];

  const handleCreateCircle = () => {
    if (!circleName.trim()) return;
    const circle = createFamilyCircle(circleName.trim());
    if (circle) {
      setSelectedCircleId(circle.id);
      setShowCreateModal(false);
      setCircleName('');
    }
  };

  const handleJoinCircle = () => {
    if (!inviteCode.trim() || !currentTourist) return;
    const member: FamilyMember = {
      id: currentTourist.id,
      name: currentTourist.fullName,
      phone: currentTourist.phone,
      email: currentTourist.email,
      avatar: currentTourist.avatar,
      relationship: 'Self',
      locationConsent: currentTourist.locationConsent,
      currentLocation: currentTourist.currentLocation,
      safetyStatus: currentTourist.safetyStatus,
      lastActive: 'Just now',
      isAdmin: false,
    };
    joinFamilyCircle(inviteCode.trim().toUpperCase(), member);
    setShowJoinModal(false);
    setInviteCode('');
  };

  const handleAddMember = () => {
    if (!selectedCircle || !newMember.name.trim() || !newMember.phone.trim()) return;
    const member: FamilyMember = {
      id: `FM-${Date.now()}`,
      name: newMember.name.trim(),
      phone: newMember.phone.trim(),
      email: newMember.email.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newMember.name.trim())}&background=6366f1&color=fff&size=128`,
      relationship: newMember.relationship.trim() || 'Family',
      locationConsent: false,
      currentLocation: {
        lat: 0,
        lng: 0,
        address: 'Location not shared yet',
      },
      safetyStatus: 'OFFLINE',
      lastActive: 'Not active',
      isAdmin: false,
    };
    addFamilyMember(selectedCircle.id, member);
    setShowAddMemberModal(false);
    setNewMember({ name: '', phone: '', email: '', relationship: '' });
  };

  const handleCopyInviteCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCallMember = (phone: string) => {
    makePhoneCall(phone);
  };

  const handleSMSMember = (phone: string) => {
    const message = `Hi! I'm using the Tourist Safety app. Stay safe!`;
    sendSMS(phone, message);
  };

  const handleOpenMemberLocation = (member: FamilyMember) => {
    if (member.currentLocation && member.currentLocation.lat) {
      openInMaps(member.currentLocation.lat, member.currentLocation.lng);
    }
  };

  // Convert family members to tourist-like objects for the map
  const mapMembers = selectedCircle?.members.filter((m) => m.currentLocation && m.currentLocation.lat) || [];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-purple-600 flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>Family Safety Network</span>
          </div>
          <h1 className="text-2xl font-black text-slate-950">Family Circle</h1>
          <p className="text-xs text-slate-500">
            Track your family members' real-time locations and stay connected during emergencies.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowJoinModal(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Join Circle</span>
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Create Circle</span>
          </button>
        </div>
      </div>

      {familyCircles.length === 0 ? (
        <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xs text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mx-auto">
            <Users className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-lg">No Family Circles Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Create a family circle to track your loved ones' locations in real-time, receive SOS alerts, and stay connected during emergencies.
            </p>
          </div>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md"
            >
              Create Your First Circle
            </button>
            <button
              onClick={() => setShowJoinModal(true)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
            >
              Join with Invite Code
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Circle Selector */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {familyCircles.map((circle) => (
              <button
                key={circle.id}
                onClick={() => setSelectedCircleId(circle.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCircle?.id === circle.id
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-purple-300'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  {circle.name}
                  <span className="text-[10px] opacity-70">({circle.members.length})</span>
                </span>
              </button>
            ))}
          </div>

          {selectedCircle && (
            <>
              {/* Circle Info & Invite Code */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-black text-slate-900 text-lg">{selectedCircle.name}</h2>
                    <p className="text-xs text-slate-500">
                      Created {new Date(selectedCircle.createdAt).toLocaleDateString()} • {selectedCircle.members.length} members
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="px-3 py-2 bg-purple-50 border border-purple-200 rounded-xl flex items-center gap-2">
                      <span className="text-[10px] font-bold text-purple-700 uppercase">Invite Code:</span>
                      <span className="font-mono font-black text-purple-900 tracking-widest">{selectedCircle.inviteCode}</span>
                      <button
                        onClick={() => handleCopyInviteCode(selectedCircle.inviteCode)}
                        className="p-1 rounded hover:bg-purple-100 transition-colors"
                        title="Copy invite code"
                      >
                        {copiedCode === selectedCircle.inviteCode ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-purple-600" />
                        )}
                      </button>
                    </div>

                    <button
                      onClick={() => setShowAddMemberModal(true)}
                      className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Add Member</span>
                    </button>

                    <button
                      onClick={() => {
                        if (window.confirm('Delete this family circle?')) {
                          deleteFamilyCircle(selectedCircle.id);
                        }
                      }}
                      className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-colors"
                      title="Delete circle"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Members Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedCircle.members.map((member) => {
                  const isSelf = member.id === currentTourist?.id;
                  const isEmergency = member.safetyStatus === 'EMERGENCY';
                  const hasLocation = member.currentLocation && member.currentLocation.lat;

                  return (
                    <div
                      key={member.id}
                      className={`bg-white p-5 rounded-3xl border shadow-xs space-y-3 ${
                        isEmergency ? 'border-red-300 bg-red-50/50' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                          />
                          <span
                            className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
                              isEmergency
                                ? 'bg-red-600 animate-ping'
                                : member.safetyStatus === 'SAFE'
                                ? 'bg-emerald-500'
                                : member.safetyStatus === 'OFFLINE'
                                ? 'bg-slate-400'
                                : 'bg-amber-500'
                            }`}
                          ></span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 text-sm truncate">
                            {member.name}
                            {isSelf && <span className="ml-1 text-[10px] text-purple-600 font-bold">(You)</span>}
                          </div>
                          <div className="text-[11px] text-slate-500">{member.relationship}</div>
                        </div>
                        {member.isAdmin && (
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded-full">
                            Admin
                          </span>
                        )}
                      </div>

                      {/* Safety Status */}
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`px-2.5 py-1 rounded-full font-bold ${
                            isEmergency
                              ? 'bg-red-100 text-red-700 animate-pulse'
                              : member.safetyStatus === 'SAFE'
                              ? 'bg-emerald-100 text-emerald-700'
                              : member.safetyStatus === 'OFFLINE'
                              ? 'bg-slate-100 text-slate-600'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {isEmergency ? '🚨 EMERGENCY' : member.safetyStatus}
                        </span>
                        <span className="text-[10px] text-slate-400">{member.lastActive}</span>
                      </div>

                      {/* Location */}
                      <div className="text-xs text-slate-600 space-y-1">
                        {hasLocation ? (
                          <>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                              <span className="truncate">
                                {member.currentLocation.address || `${member.currentLocation.lat.toFixed(4)}, ${member.currentLocation.lng.toFixed(4)}`}
                              </span>
                            </div>
                            <div className="font-mono text-[10px] text-slate-400 pl-5">
                              {member.currentLocation.lat.toFixed(4)}° N, {member.currentLocation.lng.toFixed(4)}° E
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center gap-1.5 text-slate-400">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>Location not shared</span>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => handleCallMember(member.phone)}
                          className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-bold flex items-center justify-center gap-1"
                        >
                          <Phone className="w-3 h-3" />
                          Call
                        </button>
                        <button
                          onClick={() => handleSMSMember(member.phone)}
                          className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold flex items-center justify-center gap-1"
                        >
                          <Mail className="w-3 h-3" />
                          SMS
                        </button>
                        {hasLocation && (
                          <button
                            onClick={() => handleOpenMemberLocation(member)}
                            className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-[11px] font-bold flex items-center justify-center gap-1"
                          >
                            <Navigation className="w-3 h-3" />
                            Map
                          </button>
                        )}
                        {!isSelf && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Remove ${member.name} from the circle?`)) {
                                removeFamilyMember(selectedCircle.id, member.id);
                              }
                            }}
                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Family Map */}
              {mapMembers.length > 0 && (
                <div className="bg-white p-3 rounded-3xl border border-slate-200 shadow-md space-y-3">
                  <div className="px-3 py-1 flex items-center justify-between text-xs text-slate-600">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      <span>Family Members Live Map</span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {mapMembers.length} members sharing location
                    </span>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-slate-200">
                    <SafetyMap
                      center={
                        mapMembers[0]?.currentLocation
                          ? [mapMembers[0].currentLocation.lat, mapMembers[0].currentLocation.lng]
                          : [18.9220, 72.8347]
                      }
                      zoom={12}
                      tourists={mapMembers.map((m) => ({
                        id: m.id,
                        userId: m.id,
                        fullName: m.name,
                        email: m.email,
                        phone: m.phone,
                        dob: '',
                        gender: 'Other' as const,
                        nationality: '',
                        avatar: m.avatar,
                        govIdType: 'Passport' as const,
                        govIdNumberMasked: '',
                        verificationStatus: 'VERIFIED' as const,
                        safetyStatus: m.safetyStatus,
                        locationConsent: m.locationConsent,
                        currentLocation: m.currentLocation,
                        emergencyContact: {
                          name: '',
                          relationship: '',
                          phone: '',
                          email: '',
                          isPrimary: false,
                        },
                        currentTrip: {
                          destination: '',
                          startDate: '',
                          endDate: '',
                          accommodation: '',
                          groupSize: 1,
                          plannedDestinations: [],
                        },
                        registeredAt: '',
                        lastActive: m.lastActive,
                      }))}
                      height="400px"
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* Create Circle Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-900 text-lg">Create Family Circle</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Circle Name</label>
                <input
                  type="text"
                  value={circleName}
                  onChange={(e) => setCircleName(e.target.value)}
                  placeholder="e.g. Sharma Family, My Travel Group"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                />
              </div>

              <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-800 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>What you get:</span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5">
                  <li>Real-time location tracking of all members</li>
                  <li>Instant SOS alerts to all family members</li>
                  <li>Safety status monitoring for each member</li>
                  <li>One-tap call/SMS to any family member</li>
                </ul>
              </div>
            </div>

            <button
              onClick={handleCreateCircle}
              disabled={!circleName.trim()}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-xl font-bold shadow-md transition-colors"
            >
              Create Circle
            </button>
          </div>
        </div>
      )}

      {/* Join Circle Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-900 text-lg">Join Family Circle</h3>
              <button onClick={() => setShowJoinModal(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Invite Code</label>
                <input
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                  placeholder="e.g. ABC123"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 outline-none text-sm font-mono font-bold tracking-widest text-center"
                  maxLength={6}
                />
              </div>

              <p className="text-xs text-slate-500">
                Enter the 6-character invite code shared by your family circle admin to join.
              </p>
            </div>

            <button
              onClick={handleJoinCircle}
              disabled={!inviteCode.trim()}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-xl font-bold shadow-md transition-colors"
            >
              Join Circle
            </button>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddMemberModal && selectedCircle && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-900 text-lg">Add Family Member</h3>
              <button onClick={() => setShowAddMemberModal(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  placeholder="e.g. Priya Sharma"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={newMember.phone}
                  onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 outline-none text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Relationship</label>
                <input
                  type="text"
                  value={newMember.relationship}
                  onChange={(e) => setNewMember({ ...newMember, relationship: e.target.value })}
                  placeholder="e.g. Spouse, Parent, Sibling, Friend"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-800">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Note:</span>
                </div>
                <p className="mt-1">
                  The member will need to install the app and join using invite code <strong>{selectedCircle.inviteCode}</strong> to share their live location.
                </p>
              </div>
            </div>

            <button
              onClick={handleAddMember}
              disabled={!newMember.name.trim() || !newMember.phone.trim()}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-xl font-bold shadow-md transition-colors"
            >
              Add Member
            </button>
          </div>
        </div>
      )}
    </div>
  );
};