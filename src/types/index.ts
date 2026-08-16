export type SafetyStatus = 'SAFE' | 'ATTENTION' | 'ASSISTANCE' | 'EMERGENCY' | 'OFFLINE';

export type VerificationStatus = 'VERIFIED' | 'PENDING' | 'SUSPENDED';

export type EmergencyType =
  | 'MEDICAL'
  | 'POLICE'
  | 'FIRE'
  | 'ACCIDENT'
  | 'MISSING'
  | 'NATURAL_DISASTER'
  | 'OTHER';

export type EmergencyPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type EmergencyStatus =
  | 'NEW'
  | 'ACKNOWLEDGED'
  | 'DISPATCHED'
  | 'RESPONDING'
  | 'ON_SITE'
  | 'RESOLVED'
  | 'CANCELLED';

export type TeamType = 'POLICE' | 'AMBULANCE' | 'FIRE' | 'RESCUE' | 'DISASTER';

export type TeamStatus = 'AVAILABLE' | 'BUSY' | 'OFFLINE' | 'RESPONDING' | 'ON_SITE';

export type AlertType =
  | 'WEATHER'
  | 'RESTRICTED_AREA'
  | 'DISASTER'
  | 'SECURITY'
  | 'ROUTE_WARNING'
  | 'EMERGENCY';

export type AlertSeverity = 'INFO' | 'WARNING' | 'HIGH' | 'CRITICAL';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  address: string;
  accuracy?: number;
  timestamp?: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

export interface TripInfo {
  destination: string;
  startDate: string;
  endDate: string;
  accommodation: string;
  groupSize: number;
  plannedDestinations: string[];
}

export interface TouristProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  nationality: string;
  avatar: string;
  govIdType: 'Aadhaar Card' | 'Passport' | 'Voter ID' | 'Driving License';
  govIdNumberMasked: string;
  verificationStatus: VerificationStatus;
  safetyStatus: SafetyStatus;
  locationConsent: boolean;
  currentLocation: LocationCoordinates;
  emergencyContact: EmergencyContact;
  currentTrip: TripInfo;
  registeredAt: string;
  lastActive: string;
}

export interface EmergencyTimelineEvent {
  status: EmergencyStatus;
  timestamp: string;
  note: string;
  actor: string;
}

export interface EmergencyIncident {
  id: string;
  touristId: string;
  touristName: string;
  touristPhone: string;
  touristAvatar: string;
  touristNationality: string;
  type: EmergencyType;
  description: string;
  priority: EmergencyPriority;
  status: EmergencyStatus;
  location: LocationCoordinates;
  createdAt: string;
  timestamp?: string;
  acknowledgedAt?: string;
  dispatchedAt?: string;
  arrivedAt?: string;
  resolvedAt?: string;
  assignedTeamId?: string;
  assignedTeamName?: string;
  assignedTeamType?: TeamType;
  timeline: EmergencyTimelineEvent[];
}

export interface ResponseTeam {
  id: string;
  name: string;
  type: TeamType;
  location: LocationCoordinates;
  currentLocation?: LocationCoordinates;
  availability: TeamStatus;
  status?: TeamStatus;
  contact: string;
  vehicleNumber: string;
  officerInCharge: string;
  activeEmergencyId?: string;
  distanceKm?: number;
  etaMinutes?: number;
  personnelCount?: number;
  contactFrequency?: string;
}

export interface Deployment {
  id: string;
  emergencyId: string;
  teamId: string;
  teamName: string;
  teamType: TeamType;
  dispatchedAt: string;
  status: EmergencyStatus;
  etaMinutes: number;
  currentCoords: { lat: number; lng: number };
  targetCoords: { lat: number; lng: number };
  routeCoords?: [number, number][];
}

export interface SafetyAlert {
  id: string;
  title: string;
  description: string;
  type: AlertType;
  severity: AlertSeverity;
  locationName: string;
  createdAt?: string;
  coordinates: {
    lat: number;
    lng: number;
    radiusKm: number;
  };
  startTime: string;
  endTime: string;
  publishedBy: string;
  active: boolean;
}

export interface SystemNotification {
  id: string;
  recipientRole: 'TOURIST' | 'ADMIN' | 'ALL';
  recipientId?: string;
  title: string;
  message: string;
  type: 'EMERGENCY' | 'ALERT' | 'DEPLOYMENT' | 'RESOLVED' | 'SYSTEM';
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: 'ADMIN' | 'SUPER_ADMIN' | 'SYSTEM' | 'TOURIST';
  action: string;
  entity: string;
  entityId: string;
  ip: string;
  ipAddress?: string;
  userId?: string;
  details: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'TOURIST' | 'ADMIN';
  avatar?: string;
  touristProfileId?: string;
  adminId?: string;
  token?: string;
}

// ===== NEW: Emergency Service Numbers (Real, Location-Based) =====
export interface EmergencyServiceNumber {
  id: string;
  country: string;
  countryCode: string;
  police: string;
  ambulance: string;
  fire: string;
  disaster: string;
  womenHelpline: string;
  childHelpline: string;
  touristHelpline: string;
  coastGuard: string;
  mountainRescue: string;
  roadAccident: string;
  generalEmergency: string;
}

// ===== NEW: Family Circle =====
export interface FamilyMember {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  relationship: string;
  locationConsent: boolean;
  currentLocation: LocationCoordinates;
  safetyStatus: SafetyStatus;
  lastActive: string;
  isAdmin: boolean;
}

export interface FamilyCircle {
  id: string;
  name: string;
  createdBy: string;
  members: FamilyMember[];
  createdAt: string;
  inviteCode: string;
}

// ===== NEW: Real-time Location Tracking =====
export interface LiveLocationUpdate {
  touristId: string;
  name: string;
  avatar: string;
  location: LocationCoordinates;
  safetyStatus: SafetyStatus;
  timestamp: string;
}