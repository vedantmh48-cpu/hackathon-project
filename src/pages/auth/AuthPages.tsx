import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield,
  User,
  CreditCard,
  Phone,
  Compass,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  MapPin,
  FileCheck,
  KeyRound,
  Radio,
  Navigation,
  Loader2,
} from 'lucide-react';
import { TouristProfile, LocationCoordinates } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  requestLocationPermissions,
  getCurrentPosition,
  isNativePlatform,
} from '../../services/locationService';

// Location Permission Component
const LocationPermissionBanner: React.FC<{
  onPermissionGranted: (location: LocationCoordinates) => void;
  compact?: boolean;
}> = ({ onPermissionGranted, compact = false }) => {
  const [permissionState, setPermissionState] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');
  const [location, setLocation] = useState<LocationCoordinates | null>(null);

  const handleRequestPermission = async () => {
    setPermissionState('requesting');
    const granted = await requestLocationPermissions();
    if (granted) {
      const position = await getCurrentPosition();
      if (position) {
        setLocation(position);
        setPermissionState('granted');
        onPermissionGranted(position);
      } else {
        setPermissionState('denied');
      }
    } else {
      setPermissionState('denied');
    }
  };

  if (permissionState === 'granted' && location) {
    return (
      <div className={`${compact ? 'p-3' : 'p-4'} rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3`}>
        <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-emerald-900">Live Location Enabled</div>
          <div className="text-[11px] text-emerald-700 truncate">
            {location.lat.toFixed(4)}° N, {location.lng.toFixed(4)}° E
          </div>
        </div>
      </div>
    );
  }

  if (permissionState === 'denied') {
    return (
      <div className={`${compact ? 'p-3' : 'p-4'} rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3`}>
        <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
          <MapPin className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-bold text-red-900">Location Permission Required</div>
          <div className="text-[11px] text-red-700">
            Please enable location access for emergency SOS services to work.
          </div>
        </div>
        <button
          onClick={handleRequestPermission}
          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[11px] font-bold shrink-0"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`${compact ? 'p-3' : 'p-4'} rounded-2xl bg-blue-50 border border-blue-200 flex items-center gap-3`}>
      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
        {permissionState === 'requesting' ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Navigation className="w-4 h-4" />
        )}
      </div>
      <div className="flex-1">
        <div className="text-xs font-bold text-blue-900">Enable Live Location</div>
        <div className="text-[11px] text-blue-700">
          Required for real-time emergency tracking and family circle safety.
        </div>
      </div>
      <button
        onClick={handleRequestPermission}
        disabled={permissionState === 'requesting'}
        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-[11px] font-bold shrink-0"
      >
        {permissionState === 'requesting' ? 'Requesting...' : 'Allow'}
      </button>
    </div>
  );
};

export const TouristRegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerTourist } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [liveLocation, setLiveLocation] = useState<LocationCoordinates | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
    dob: '1995-04-12',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    nationality: 'Indian',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    govIdType: 'Aadhaar Card' as const,
    govIdNumber: '5544-2211-8921',
    emergencyContactName: 'Priya Sharma',
    emergencyContactRel: 'Spouse',
    emergencyContactPhone: '+91 98765 11223',
    emergencyContactEmail: 'priya.s@example.com',
    destination: 'Mumbai Heritage Circuit',
    startDate: '2026-08-14',
    endDate: '2026-08-20',
    accommodation: 'The Taj Mahal Palace, Colaba',
    groupSize: 2,
    plannedDestinations: 'Gateway of India, Marine Drive, Elephanta Caves, CSMT',
    locationConsent: true,
    otpCode: '4289',
  });

  const [enteredOtp, setEnteredOtp] = useState('4289');

  const handleChange = (field: string, val: any) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleLocationPermissionGranted = (location: LocationCoordinates) => {
    setLiveLocation(location);
    setFormData((prev) => ({ ...prev, locationConsent: true }));
  };

  const handleCompleteRegistration = () => {
    const newTourist: TouristProfile = {
      id: `TR-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: `USR-${Date.now()}`,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      dob: formData.dob,
      gender: formData.gender,
      nationality: formData.nationality,
      avatar: formData.avatar,
      govIdType: formData.govIdType,
      govIdNumberMasked: `XXXX-XXXX-${formData.govIdNumber.slice(-4)}`,
      verificationStatus: 'VERIFIED',
      safetyStatus: 'SAFE',
      locationConsent: formData.locationConsent,
      currentLocation: liveLocation || {
        lat: 18.9220,
        lng: 72.8347,
        address: 'Gateway of India Promenade, Colaba, Mumbai',
        accuracy: 10,
        timestamp: new Date().toISOString(),
      },
      emergencyContact: {
        name: formData.emergencyContactName,
        relationship: formData.emergencyContactRel,
        phone: formData.emergencyContactPhone,
        email: formData.emergencyContactEmail,
        isPrimary: true,
      },
      currentTrip: {
        destination: formData.destination,
        startDate: formData.startDate,
        endDate: formData.endDate,
        accommodation: formData.accommodation,
        groupSize: Number(formData.groupSize),
        plannedDestinations: formData.plannedDestinations.split(',').map((s) => s.trim()),
      },
      registeredAt: new Date().toISOString(),
      lastActive: 'Just now',
    };

    registerTourist(newTourist);
    navigate('/tourist/dashboard');
  };

  const steps = [
    { num: 1, label: 'Personal Info' },
    { num: 2, label: 'Identity ID' },
    { num: 3, label: 'Emergency Contact' },
    { num: 4, label: 'Travel Info' },
    { num: 5, label: 'Safety Consent' },
    { num: 6, label: 'OTP Verification' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold mb-1">
          <Shield className="w-3.5 h-3.5" />
          <span>Government Verified Registration</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-950">Tourist Digital Safety Enrollment</h1>
        <p className="text-xs text-slate-600">
          Enroll in the national tourist protection network for 24/7 command assistance.
        </p>
      </div>

      {/* Location Permission Banner - Always visible */}
      <LocationPermissionBanner onPermissionGranted={handleLocationPermissionGranted} />

      {/* Stepper Progress */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between">
          {steps.map((s) => (
            <div key={s.num} className="flex flex-col items-center gap-1">
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  currentStep === s.num
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-2 ring-blue-400'
                    : currentStep > s.num
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {currentStep > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
              </div>
              <span className="hidden sm:block text-[10px] font-semibold text-slate-500">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Card Form */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
        {/* STEP 1: PERSONAL INFO */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              <span>Step 1: Personal Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Full Name (as on Passport/Aadhaar)</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Rahul Sharma"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleChange('dob', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nationality</label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => handleChange('nationality', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Indian, German, UK"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mobile Phone (+Country Code)</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="name@example.com"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: IDENTITY VERIFICATION */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <span>Step 2: Government Identity Verification</span>
            </h2>
            <p className="text-xs text-slate-500">
              Identity numbers are masked at rest with SHA-256 tokens to ensure tourist privacy and legal compliance.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Government ID Type</label>
                <select
                  value={formData.govIdType}
                  onChange={(e) => handleChange('govIdType', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="Aadhaar Card">Aadhaar Card (National ID)</option>
                  <option value="Passport">International Passport</option>
                  <option value="Voter ID">Voter ID Card</option>
                  <option value="Driving License">Driving License</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Government ID Number</label>
                <input
                  type="text"
                  value={formData.govIdNumber}
                  onChange={(e) => handleChange('govIdNumber', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                  placeholder="e.g. 5544-2211-8921 or Passport No"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-blue-900 text-xs flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Masked for public views: XXXX-XXXX-{formData.govIdNumber.slice(-4)}</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: EMERGENCY CONTACT */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-600" />
              <span>Step 3: Primary Emergency Contact</span>
            </h2>
            <p className="text-xs text-slate-500">
              This person will receive automatic SMS/Call dispatch notifications if an SOS is activated.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Contact Name</label>
                <input
                  type="text"
                  value={formData.emergencyContactName}
                  onChange={(e) => handleChange('emergencyContactName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Relationship</label>
                <input
                  type="text"
                  value={formData.emergencyContactRel}
                  onChange={(e) => handleChange('emergencyContactRel', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Spouse, Parent, Sibling, Friend"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Emergency Phone Number</label>
                <input
                  type="text"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => handleChange('emergencyContactPhone', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Emergency Email</label>
                <input
                  type="email"
                  value={formData.emergencyContactEmail}
                  onChange={(e) => handleChange('emergencyContactEmail', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: TRAVEL INFORMATION */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-blue-600" />
              <span>Step 4: Travel Itinerary & Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Primary Destination / Tour Name</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => handleChange('destination', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Travel Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleChange('startDate', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Travel End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleChange('endDate', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hotel / Accommodation</label>
                <input
                  type="text"
                  value={formData.accommodation}
                  onChange={(e) => handleChange('accommodation', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Travel Group Size</label>
                <input
                  type="number"
                  min={1}
                  value={formData.groupSize}
                  onChange={(e) => handleChange('groupSize', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Planned Sightseeing Spots (Comma separated)</label>
                <input
                  type="text"
                  value={formData.plannedDestinations}
                  onChange={(e) => handleChange('plannedDestinations', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: SAFETY CONSENT */}
        {currentStep === 5 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <span>Step 5: Consent-Based Location Sharing</span>
            </h2>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-600">
              <div className="font-bold text-slate-900 text-sm">Transparency Disclosure:</div>
              <ul className="list-disc pl-4 space-y-1.5">
                <li><strong>Why:</strong> Enables instant dispatch of emergency forces to your exact coordinates when SOS is pressed.</li>
                <li><strong>When:</strong> Collected periodically in the background while traveling in India.</li>
                <li><strong>Who:</strong> Strictly authorized Police Control Rooms, Disaster Management Officers, and ALS Ambulances.</li>
                <li><strong>Retention:</strong> Retained during the trip duration and purged after departure per National Privacy Directives.</li>
              </ul>
            </div>

            <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50/40 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.locationConsent}
                onChange={(e) => handleChange('locationConsent', e.target.checked)}
                className="w-5 h-5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">Enable Background Location Sharing (Recommended)</span>
                <span className="text-slate-600">I consent to sharing my GPS coordinates for personal safety monitoring.</span>
              </div>
            </label>

            {liveLocation && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Live location captured: {liveLocation.lat.toFixed(4)}° N, {liveLocation.lng.toFixed(4)}° E</span>
              </div>
            )}
          </div>
        )}

        {/* STEP 6: OTP VERIFICATION */}
        {currentStep === 6 && (
          <div className="space-y-4 text-center">
            <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
              <KeyRound className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">Enter Verification OTP</h2>
              <p className="text-xs text-slate-500">
                A 4-digit verification code has been sent to <strong>{formData.phone}</strong>.
              </p>
            </div>

            <div className="max-w-xs mx-auto">
              <input
                type="text"
                maxLength={4}
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                className="w-full text-center tracking-widest font-mono text-2xl font-black p-3 rounded-xl border-2 border-blue-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-400 mt-1">Prototype Demo Code: 4289</p>
            </div>
          </div>
        )}

        {/* Wizard Footer Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <Link to="/login" className="text-xs text-slate-500 hover:underline">
              Already registered? Log in
            </Link>
          )}

          {currentStep < 6 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev + 1)}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-600/30"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCompleteRegistration}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-600/30"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify & Launch Dashboard</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const TouristLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginTourist, requestLocationPermission, startLocationTracking } = useApp();
  const [identifier, setIdentifier] = useState('rahul.sharma@example.com');
  const [password, setPassword] = useState('••••••••');
  const [locationGranted, setLocationGranted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginTourist(identifier);
    // Request location permission on login
    const granted = await requestLocationPermission();
    setLocationGranted(granted);
    if (granted) {
      startLocationTracking();
    }
    navigate('/tourist/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-600/30">
          <Shield className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-black text-slate-950">Tourist Portal Login</h1>
        <p className="text-xs text-slate-500">Access your active trip status, emergency contacts, and live protection grid.</p>
      </div>

      {/* Location Permission Banner */}
      <LocationPermissionBanner
        compact
        onPermissionGranted={() => setLocationGranted(true)}
      />

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-5">
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Mobile Number or Email</label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
              placeholder="e.g. rahul.sharma@example.com"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-semibold text-slate-700">Security PIN / Password</label>
              <a href="#" className="text-blue-600 hover:underline text-[11px]">Forgot?</a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border text-[11px] text-slate-600 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Your information is protected using secure authentication.</span>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
          >
            <span>Log In to Safe Space</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100 flex flex-col gap-2">
          <div>
            New traveler?{' '}
            <Link to="/register" className="font-bold text-blue-600 hover:underline">
              Register as Tourist
            </Link>
          </div>
          <div>
            <Link to="/tourist/sos" className="text-red-600 font-bold hover:underline">
              Immediate Emergency Assistance (No login required)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useApp();
  const [adminId, setAdminId] = useState('GOV-IN-CMD-8801');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginAdmin(adminId);
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto shadow-xl border border-slate-800">
            <Lock className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-2xl font-black text-slate-950 tracking-tight">Government Safety Command Portal</h1>
          <div className="inline-block px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-black uppercase tracking-wider">
            Authorized Access Only
          </div>
          <p className="text-xs text-slate-500">Ministry of Tourism & Law Enforcement Command Grid</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-300 shadow-xl space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-800 mb-1">Officer Government ID / Badge ID</label>
              <input
                type="text"
                required
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none font-mono font-bold"
                placeholder="GOV-IN-CMD-8801"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1">Encrypted Security Clearance Key</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none"
              />
            </div>

            <div className="p-3 bg-slate-900 text-slate-300 rounded-xl text-[11px] space-y-1">
              <div className="text-amber-400 font-bold flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>RESTRICTED OPERATIONAL ZONE</span>
              </div>
              <p>All administrative inquiries, tourist profile lookups, and force dispatches are recorded in immutable audit logs.</p>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Authenticate & Enter Command HQ</span>
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100 text-center">
            <Link to="/" className="text-xs text-slate-500 hover:underline">
              ← Return to Public Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};