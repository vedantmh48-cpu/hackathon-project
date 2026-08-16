import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Shield,
  HeartPulse,
  Flame,
  Car,
  UserX,
  CloudLightning,
  HelpCircle,
  CheckCircle2,
  Clock,
  Radio,
  MapPin,
  X,
  ArrowRight,
  Send,
  Phone,
  MessageSquare,
  Navigation,
  Users,
} from 'lucide-react';
import { EmergencyType, EmergencyPriority, EmergencyIncident, LocationCoordinates } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  EMERGENCY_SERVICES,
  getEmergencyServiceForCountry,
  getEmergencyNumber,
  getAllEmergencyNumbers,
  DEFAULT_EMERGENCY_SERVICE,
} from '../../data/emergencyServices';
import {
  makePhoneCall,
  sendSMS,
  getCurrentPosition,
  getCountryFromLocation,
  openInMaps,
  isNativePlatform,
} from '../../services/locationService';

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (incident: EmergencyIncident) => void;
}

const EMERGENCY_TYPES: {
  id: EmergencyType;
  label: string;
  sub: string;
  icon: React.ReactNode;
  color: string;
  priority: EmergencyPriority;
}[] = [
  {
    id: 'MEDICAL',
    label: 'Medical Emergency',
    sub: 'Heart attack, asthma, injury, unconsciousness',
    icon: <HeartPulse className="w-6 h-6 text-red-600" />,
    color: 'border-red-200 hover:border-red-500 bg-red-50/50',
    priority: 'HIGH',
  },
  {
    id: 'POLICE',
    label: 'Police / Security',
    sub: 'Assault, theft, harassment, physical threat',
    icon: <Shield className="w-6 h-6 text-blue-600" />,
    color: 'border-blue-200 hover:border-blue-500 bg-blue-50/50',
    priority: 'HIGH',
  },
  {
    id: 'ACCIDENT',
    label: 'Traffic / Road Accident',
    sub: 'Collision, vehicle breakdown, road hazard',
    icon: <Car className="w-6 h-6 text-amber-600" />,
    color: 'border-amber-200 hover:border-amber-500 bg-amber-50/50',
    priority: 'HIGH',
  },
  {
    id: 'FIRE',
    label: 'Fire Outbreak',
    sub: 'Hotel fire, wildfire, electrical explosion',
    icon: <Flame className="w-6 h-6 text-orange-600" />,
    color: 'border-orange-200 hover:border-orange-500 bg-orange-50/50',
    priority: 'CRITICAL',
  },
  {
    id: 'MISSING',
    label: 'Missing / Separated',
    sub: 'Lost child, separated tour group, stranded',
    icon: <UserX className="w-6 h-6 text-purple-600" />,
    color: 'border-purple-200 hover:border-purple-500 bg-purple-50/50',
    priority: 'MEDIUM',
  },
  {
    id: 'NATURAL_DISASTER',
    label: 'Natural Disaster',
    sub: 'Flood, landslide, tsunami surge, earthquake',
    icon: <CloudLightning className="w-6 h-6 text-emerald-600" />,
    color: 'border-emerald-200 hover:border-emerald-500 bg-emerald-50/50',
    priority: 'CRITICAL',
  },
  {
    id: 'OTHER',
    label: 'Other Critical Danger',
    sub: 'Immediate assistance required without category',
    icon: <HelpCircle className="w-6 h-6 text-slate-600" />,
    color: 'border-slate-200 hover:border-slate-500 bg-slate-50/50',
    priority: 'MEDIUM',
  },
];

export const SosModal: React.FC<SosModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { currentTourist, triggerSOS, emergencies, updateEmergencyStatus, deployResponseTeam, teams, familyCircles } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedType, setSelectedType] = useState<EmergencyType>('MEDICAL');
  const [description, setDescription] = useState<string>('');
  const [activeIncident, setActiveIncident] = useState<EmergencyIncident | null>(null);
  const [currentLocation, setCurrentLocation] = useState<LocationCoordinates | null>(null);
  const [countryCode, setCountryCode] = useState<string>('IN');
  const [isLocating, setIsLocating] = useState(false);
  const [emergencyService, setEmergencyService] = useState(DEFAULT_EMERGENCY_SERVICE);
  const [emergencyNumber, setEmergencyNumber] = useState(DEFAULT_EMERGENCY_SERVICE.generalEmergency);
  const [showAllServices, setShowAllServices] = useState(false);

  // Sync active incident state
  useEffect(() => {
    if (activeIncident) {
      const live = emergencies.find((e) => e.id === activeIncident.id);
      if (live) setActiveIncident(live);
    }
  }, [emergencies]);

  // Get real location and emergency services when modal opens
  useEffect(() => {
    if (isOpen) {
      getRealLocationAndServices();
    }
  }, [isOpen]);

  const getRealLocationAndServices = async () => {
    setIsLocating(true);
    try {
      // Get current position
      const position = await getCurrentPosition();
      if (position) {
        setCurrentLocation(position);
        // Get country from location
        const country = await getCountryFromLocation(position.lat, position.lng);
        setCountryCode(country);
        const service = getEmergencyServiceForCountry(country);
        setEmergencyService(service);
        // Set default emergency number based on selected type
        setEmergencyNumber(getEmergencyNumber(service, selectedType));
      }
    } catch (error) {
      console.error('Error getting location:', error);
    } finally {
      setIsLocating(false);
    }
  };

  if (!isOpen) return null;

  const currentCategory = EMERGENCY_TYPES.find((t) => t.id === selectedType) || EMERGENCY_TYPES[0];

  const handleSendSOS = () => {
    const incident = triggerSOS(
      selectedType,
      description || `${currentCategory.label} reported by tourist.`,
      currentCategory.priority,
      currentLocation || undefined
    );
    setActiveIncident(incident);
    setStep(4);
    if (onSuccess) onSuccess(incident);
  };

  // Call the appropriate emergency service based on location and type
  const handleCallEmergencyService = () => {
    const number = getEmergencyNumber(emergencyService, selectedType);
    makePhoneCall(number);
  };

  // Send SMS to emergency contact with location
  const handleSendSMSToContact = () => {
    if (!currentTourist) return;
    const locationText = currentLocation
      ? `https://maps.google.com/?q=${currentLocation.lat},${currentLocation.lng}`
      : `https://maps.google.com/?q=${currentTourist.currentLocation.lat},${currentTourist.currentLocation.lng}`;
    const message = `🚨 EMERGENCY! ${currentTourist.fullName} needs help! ${currentCategory.label}. Location: ${locationText}`;
    sendSMS(currentTourist.emergencyContact.phone, message);
  };

  // Send SOS to all family circle members
  const handleNotifyFamilyCircle = () => {
    if (!currentTourist) return;
    const locationText = currentLocation
      ? `https://maps.google.com/?q=${currentLocation.lat},${currentLocation.lng}`
      : `https://maps.google.com/?q=${currentTourist.currentLocation.lat},${currentTourist.currentLocation.lng}`;
    const message = `🚨 SOS! ${currentTourist.fullName} needs help! ${currentCategory.label}. Location: ${locationText}`;

    // Send SMS to all family members
    familyCircles.forEach((circle) => {
      circle.members.forEach((member) => {
        if (member.id !== currentTourist.id) {
          sendSMS(member.phone, message);
        }
      });
    });
  };

  // Open location in maps
  const handleOpenInMaps = () => {
    if (currentLocation) {
      openInMaps(currentLocation.lat, currentLocation.lng);
    } else if (currentTourist) {
      openInMaps(currentTourist.currentLocation.lat, currentTourist.currentLocation.lng);
    }
  };

  const allServices = getAllEmergencyNumbers(emergencyService);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 max-h-[90vh] overflow-y-auto">
        {/* Modal Top Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-600 animate-ping"></div>
            <span className="font-bold tracking-wide text-sm uppercase">Emergency Command Broadcast</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: INITIAL CONFIRMATION */}
        {step === 1 && (
          <div className="p-6 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto animate-sos-pulse">
              <AlertTriangle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900">Are you sure you need emergency assistance?</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Triggering SOS will immediately contact the nearest emergency services in your country and dispatch your precise GPS telemetry.
              </p>
            </div>

            {/* Real-time Location Display */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-2 text-slate-800 font-semibold">
                <MapPin className="w-4 h-4 text-red-600" />
                <span>Your Current Location:</span>
                {isLocating && <span className="text-[10px] text-blue-600 animate-pulse">Locating GPS...</span>}
              </div>
              <p className="pl-6 text-slate-500 font-mono text-[11px]">
                {currentLocation
                  ? `${currentLocation.lat.toFixed(4)}° N, ${currentLocation.lng.toFixed(4)}° E`
                  : currentTourist?.currentLocation.address || 'Gateway of India, Colaba, Mumbai'}
              </p>
              {currentLocation && (
                <button
                  onClick={handleOpenInMaps}
                  className="pl-6 text-blue-600 font-semibold hover:underline flex items-center gap-1"
                >
                  <Navigation className="w-3 h-3" />
                  Open in Maps
                </button>
              )}
            </div>

            {/* Detected Country Emergency Service */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-left text-xs space-y-1">
              <div className="flex items-center gap-2 text-blue-900 font-semibold">
                <Radio className="w-4 h-4 text-blue-600" />
                <span>Detected Emergency Services: {emergencyService.country}</span>
              </div>
              <p className="pl-6 text-blue-800 font-mono text-[11px]">
                {selectedType === 'MEDICAL' && `Ambulance: ${emergencyService.ambulance}`}
                {selectedType === 'POLICE' && `Police: ${emergencyService.police}`}
                {selectedType === 'FIRE' && `Fire: ${emergencyService.fire}`}
                {selectedType === 'ACCIDENT' && `Road Accident: ${emergencyService.roadAccident}`}
                {selectedType === 'MISSING' && `Police: ${emergencyService.police}`}
                {selectedType === 'NATURAL_DISASTER' && `Disaster: ${emergencyService.disaster}`}
                {selectedType === 'OTHER' && `General: ${emergencyService.generalEmergency}`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CATEGORY SELECTION */}
        {step === 2 && (
          <div className="p-6 space-y-5">
            <div>
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Step 2 of 3</span>
              <h2 className="text-xl font-bold text-slate-900">Select Emergency Category</h2>
              <p className="text-xs text-slate-500">Choosing the exact category allows rapid dispatch of specialized forces.</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
              {EMERGENCY_TYPES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedType(cat.id);
                    setEmergencyNumber(getEmergencyNumber(emergencyService, cat.id));
                  }}
                  className={`flex items-start gap-3.5 p-3 rounded-xl border text-left transition-all ${
                    selectedType === cat.id
                      ? 'border-red-600 bg-red-50/80 ring-2 ring-red-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-white shadow-sm border border-slate-100 mt-0.5">{cat.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-slate-900 text-sm">{cat.label}</div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          cat.priority === 'CRITICAL'
                            ? 'bg-red-100 text-red-800'
                            : cat.priority === 'HIGH'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {cat.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{cat.sub}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span>Confirm Type</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: FINAL DISPATCH CONFIRMATION */}
        {step === 3 && (
          <div className="p-6 space-y-5">
            <div>
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Step 3 of 3</span>
              <h2 className="text-xl font-bold text-slate-900">Authorize Emergency Broadcast</h2>
            </div>

            <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white text-red-600 shadow-sm border border-red-100">
                  {currentCategory.icon}
                </div>
                <div>
                  <div className="text-xs text-red-700 font-semibold">Selected Incident Classification</div>
                  <div className="text-lg font-black text-red-950">{currentCategory.label}</div>
                </div>
              </div>

              <div className="text-xs text-slate-700 bg-white/80 p-2.5 rounded-lg border border-red-100 space-y-1">
                <div className="font-semibold text-slate-900">Telemetry Payload:</div>
                <div className="flex justify-between text-slate-600">
                  <span>Caller:</span>
                  <span className="font-medium text-slate-900">{currentTourist?.fullName} ({currentTourist?.phone})</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GPS Lock:</span>
                  <span className="font-mono text-slate-900">
                    {currentLocation
                      ? `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)} (±${currentLocation.accuracy || 10}m)`
                      : `${currentTourist?.currentLocation.lat.toFixed(4)}, ${currentTourist?.currentLocation.lng.toFixed(4)} (±${currentTourist?.currentLocation.accuracy || 10}m)`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Emergency Service:</span>
                  <span className="font-bold text-red-700">
                    {emergencyService.country} • {emergencyNumber}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">Optional: Additional Situation Notes</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="E.g., Near Gateway Gate 3, person is conscious but experiencing difficulty breathing..."
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
              />
            </div>

            <div className="text-[11px] text-slate-500 flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border">
              <Radio className="w-4 h-4 text-red-600 shrink-0 mt-0.5 animate-pulse" />
              <span>
                By pressing <strong>SEND SOS</strong>, your live coordinates and profile are instantly transmitted to the State Disaster & Police Command Hub.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3 px-4 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSendSOS}
                className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold shadow-xl shadow-red-600/40 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>SEND SOS</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: ACTIVE SOS TRACKER & REAL EMERGENCY ACTIONS */}
        {step === 4 && activeIncident && (
          <div className="p-6 space-y-5">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-black animate-pulse">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                🔴 EMERGENCY ACTIVE
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{activeIncident.id}</h2>
              <p className="text-xs text-slate-600">
                Location Shared • Admin Notified • Dedicated Incident Room Created
              </p>
            </div>

            {/* REAL Emergency Actions - Call, SMS, Family */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Immediate Actions</div>

              {/* Call Emergency Service */}
              <button
                onClick={handleCallEmergencyService}
                className="w-full p-4 rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-bold text-sm">Call {emergencyService.country} Emergency</div>
                  <div className="text-xs text-red-100 font-mono">{emergencyNumber}</div>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Send SMS to Emergency Contact */}
              <button
                onClick={handleSendSMSToContact}
                className="w-full p-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-bold text-sm">SMS Emergency Contact</div>
                  <div className="text-xs text-blue-100">
                    {currentTourist?.emergencyContact.name} ({currentTourist?.emergencyContact.phone})
                  </div>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Notify Family Circle */}
              {familyCircles.length > 0 && (
                <button
                  onClick={handleNotifyFamilyCircle}
                  className="w-full p-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/30 transition-all flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-bold text-sm">Notify Family Circle</div>
                    <div className="text-xs text-purple-100">
                      {familyCircles.reduce((acc, c) => acc + c.members.length, 0)} family members will be alerted
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {/* Open in Maps */}
              <button
                onClick={handleOpenInMaps}
                className="w-full p-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-bold text-sm">Open Location in Maps</div>
                  <div className="text-xs text-emerald-100">Share your exact GPS coordinates</div>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* All Emergency Services for Country */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
              <button
                onClick={() => setShowAllServices(!showAllServices)}
                className="w-full text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center justify-between"
              >
                <span>All Emergency Numbers ({emergencyService.country})</span>
                <span>{showAllServices ? '▲' : '▼'}</span>
              </button>

              {showAllServices && (
                <div className="grid grid-cols-1 gap-2">
                  {allServices.map((service) => (
                    <button
                      key={service.label}
                      onClick={() => makePhoneCall(service.number)}
                      className="flex items-center gap-3 p-2.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
                    >
                      <span className="text-lg">{service.icon}</span>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-slate-900">{service.label}</div>
                        <div className="text-[11px] font-mono text-slate-500">{service.number}</div>
                      </div>
                      <Phone className="w-3.5 h-3.5 text-blue-600" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Real-time Status Timeline */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Live Response Timeline</div>

              <div className="space-y-3">
                {/* Step 1: Created */}
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-900">Emergency Created & Telemetry Locked</div>
                    <div className="text-[11px] text-slate-500">SOS coordinates transmitted via encrypted channel.</div>
                  </div>
                </div>

                {/* Step 2: Admin Notified */}
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-900">Command Center Acknowledged</div>
                    <div className="text-[11px] text-slate-500">Officer desk assigned and verifying local CCTV feed.</div>
                  </div>
                </div>

                {/* Step 3: Response Team Assignment */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      activeIncident.status === 'DISPATCHED' ||
                      activeIncident.status === 'RESPONDING' ||
                      activeIncident.status === 'ON_SITE' ||
                      activeIncident.status === 'RESOLVED'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-600 text-white animate-pulse'
                    }`}
                  >
                    {activeIncident.status === 'DISPATCHED' ||
                    activeIncident.status === 'RESPONDING' ||
                    activeIncident.status === 'ON_SITE' ||
                    activeIncident.status === 'RESOLVED' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-900">
                      {activeIncident.assignedTeamName
                        ? `Assigned: ${activeIncident.assignedTeamName}`
                        : 'Response Team Assignment in progress...'}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {activeIncident.assignedTeamName
                        ? 'Vehicle en route with siren telemetry active.'
                        : 'Matching nearest high-speed response unit.'}
                    </div>
                  </div>
                </div>

                {/* Step 4: On Site */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      activeIncident.status === 'ON_SITE' || activeIncident.status === 'RESOLVED'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-900">On-Site Engagement</div>
                    <div className="text-[11px] text-slate-500">Officers providing direct field support.</div>
                  </div>
                </div>

                {/* Step 5: Resolved */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      activeIncident.status === 'RESOLVED' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-900">Resolution & Safety Clearance</div>
                    <div className="text-[11px] text-slate-500">Incident logged into national safety audit logs.</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Close & Keep Tracking in Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};