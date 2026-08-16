import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  TouristProfile,
  EmergencyIncident,
  ResponseTeam,
  SafetyAlert,
  SystemNotification,
  AuditLog,
  UserSession,
  EmergencyType,
  EmergencyPriority,
  EmergencyStatus,
  LocationCoordinates,
  FamilyCircle,
  FamilyMember,
  SafetyStatus,
} from '../types';
import {
  stateStore,
  authService,
  touristService,
  locationService,
  emergencyService,
  deploymentService,
  alertService,
  notificationService,
  auditService,
} from '../services/stateService';
import { familyCircleService } from '../services/familyCircleService';
import {
  requestLocationPermissions,
  getCurrentPosition,
  watchPosition,
  isNativePlatform,
} from '../services/locationService';

export interface ToastMessage {
  id: string;
  type: 'success' | 'emergency' | 'warning' | 'info';
  title: string;
  message: string;
}

interface AppContextType {
  currentUser: UserSession | null;
  tourists: TouristProfile[];
  emergencies: EmergencyIncident[];
  teams: ResponseTeam[];
  alerts: SafetyAlert[];
  notifications: SystemNotification[];
  auditLogs: AuditLog[];
  toasts: ToastMessage[];
  currentTourist: TouristProfile | null;
  familyCircles: FamilyCircle[];
  isLocationTracking: boolean;
  locationPermissionGranted: boolean;

  // Quick Switcher & Demo Walkthrough
  switchUserRole: (role: 'TOURIST' | 'ADMIN') => void;
  selectTouristProfile: (id: string) => void;
  resetToDefaultData: () => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  // Actions
  loginTourist: (emailOrPhone: string) => Promise<UserSession>;
  loginAdmin: (adminId: string) => Promise<UserSession>;
  logout: () => Promise<void>;
  registerTourist: (profile: TouristProfile) => void;
  updateTouristProfile: (id: string, updates: Partial<TouristProfile>) => void;
  updateLocationConsent: (consent: boolean) => void;
  updateLiveLocation: (location: LocationCoordinates) => void;
  verifyTourist: (id: string) => void;
  suspendTourist: (id: string) => void;

  // Real-time Location
  requestLocationPermission: () => Promise<boolean>;
  startLocationTracking: () => void;
  stopLocationTracking: () => void;

  // SOS & Emergency
  triggerSOS: (
    type: EmergencyType,
    description: string,
    priority?: EmergencyPriority,
    customLocation?: LocationCoordinates
  ) => EmergencyIncident;
  updateEmergencyStatus: (emergencyId: string, status: EmergencyStatus, note?: string) => void;
  deployResponseTeam: (emergencyId: string, teamId: string) => void;

  // Alerts & Notifications
  publishSafetyAlert: (alert: Omit<SafetyAlert, 'id'>) => void;
  markNotificationRead: (id: string) => void;

  // Family Circle
  createFamilyCircle: (name: string) => FamilyCircle | undefined;
  addFamilyMember: (circleId: string, member: FamilyMember) => FamilyCircle | undefined;
  removeFamilyMember: (circleId: string, memberId: string) => FamilyCircle | undefined;
  joinFamilyCircle: (inviteCode: string, member: FamilyMember) => FamilyCircle | undefined;
  deleteFamilyCircle: (circleId: string) => boolean;
  updateFamilyMemberLocation: (circleId: string, memberId: string, location: LocationCoordinates) => void;
  updateFamilyMemberSafetyStatus: (circleId: string, memberId: string, status: SafetyStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(stateStore.getCurrentUser());
  const [tourists, setTourists] = useState<TouristProfile[]>(stateStore.getTourists());
  const [emergencies, setEmergencies] = useState<EmergencyIncident[]>(stateStore.getEmergencies());
  const [teams, setTeams] = useState<ResponseTeam[]>(stateStore.getTeams());
  const [alerts, setAlerts] = useState<SafetyAlert[]>(stateStore.getAlerts());
  const [notifications, setNotifications] = useState<SystemNotification[]>(stateStore.getNotifications());
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(stateStore.getLogs());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [familyCircles, setFamilyCircles] = useState<FamilyCircle[]>([]);
  const [isLocationTracking, setIsLocationTracking] = useState(false);
  const [locationPermissionGranted, setLocationPermissionGranted] = useState(false);
  const [watchCleanup, setWatchCleanup] = useState<{ clear: () => void } | null>(null);

  useEffect(() => {
    const unsubscribe = stateStore.subscribe(() => {
      setCurrentUser(stateStore.getCurrentUser());
      setTourists([...stateStore.getTourists()]);
      setEmergencies([...stateStore.getEmergencies()]);
      setTeams([...stateStore.getTeams()]);
      setAlerts([...stateStore.getAlerts()]);
      setNotifications([...stateStore.getNotifications()]);
      setAuditLogs([...stateStore.getLogs()]);
    });
    return unsubscribe;
  }, []);

  // Load family circles when user changes
  useEffect(() => {
    if (currentUser) {
      const circles = familyCircleService.getCirclesForUser(currentUser.id);
      setFamilyCircles(circles);
    } else {
      setFamilyCircles([]);
    }
  }, [currentUser]);

  // Cleanup watch on unmount
  useEffect(() => {
    return () => {
      if (watchCleanup) {
        watchCleanup.clear();
      }
    };
  }, [watchCleanup]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const currentTourist =
    currentUser?.role === 'TOURIST'
      ? tourists.find((t) => t.id === currentUser.touristProfileId) || tourists[0]
      : tourists[0];

  const switchUserRole = (role: 'TOURIST' | 'ADMIN') => {
    authService.switchRole(role);
    addToast({
      type: 'info',
      title: `Switched View: ${role === 'ADMIN' ? 'Admin Command Center' : 'Tourist Mobile Portal'}`,
      message: `Now viewing application through ${role} persona.`,
    });
  };

  const selectTouristProfile = (id: string) => {
    const t = tourists.find((item) => item.id === id);
    if (t) {
      setCurrentUser({
        id: t.userId,
        name: t.fullName,
        email: t.email,
        phone: t.phone,
        role: 'TOURIST',
        avatar: t.avatar,
        touristProfileId: t.id,
      });
      addToast({
        type: 'info',
        title: `Active Tourist Changed`,
        message: `Switched active profile to ${t.fullName} (${t.id}).`,
      });
    }
  };

  const resetToDefaultData = () => {
    stateStore.resetAll();
    addToast({
      type: 'info',
      title: 'Database Reset',
      message: 'System data reset to initial Smart India Hackathon baseline.',
    });
  };

  const loginTourist = async (emailOrPhone: string) => {
    const user = await authService.loginAsTourist(emailOrPhone);
    addToast({
      type: 'success',
      title: 'Authenticated as Tourist',
      message: `Welcome back, ${user.name}! Location sharing is active.`,
    });
    return user;
  };

  const loginAdmin = async (adminId: string) => {
    const user = await authService.loginAsAdmin(adminId);
    addToast({
      type: 'success',
      title: 'Command Portal Authorized',
      message: `Welcome, ${user.name} (${user.adminId}). Live feeds connected.`,
    });
    return user;
  };

  const logout = async () => {
    // Stop location tracking on logout
    if (watchCleanup) {
      watchCleanup.clear();
      setWatchCleanup(null);
      setIsLocationTracking(false);
    }
    await authService.logout();
    addToast({
      type: 'info',
      title: 'Logged Out',
      message: 'Session closed successfully.',
    });
  };

  const registerTourist = (profile: TouristProfile) => {
    touristService.register(profile);
    authService.loginAsTourist(profile.email);
    addToast({
      type: 'success',
      title: 'Registration Successful',
      message: `Tourist ID ${profile.id} registered. Profile verified.`,
    });
  };

  const updateTouristProfile = (id: string, updates: Partial<TouristProfile>) => {
    touristService.update(id, updates);
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your safety information has been synchronized.',
    });
  };

  const updateLocationConsent = (consent: boolean) => {
    if (currentTourist) {
      locationService.toggleConsent(currentTourist.id, consent);
      if (consent) {
        startLocationTracking();
      } else {
        stopLocationTracking();
      }
      addToast({
        type: consent ? 'success' : 'warning',
        title: consent ? 'Location Sharing Enabled' : 'Location Sharing Paused',
        message: consent
          ? 'Emergency response teams can now accurately track your position in emergencies.'
          : 'Location sharing is disabled. Emergency responses will use last known checkpoint.',
      });
    }
  };

  const updateLiveLocation = (location: LocationCoordinates) => {
    if (currentTourist) {
      locationService.updateLocation(currentTourist.id, location);
    }
  };

  // Request location permission
  const requestLocationPermission = async (): Promise<boolean> => {
    const granted = await requestLocationPermissions();
    setLocationPermissionGranted(granted);
    if (granted) {
      // Get initial position
      const position = await getCurrentPosition();
      if (position && currentTourist) {
        updateLiveLocation(position);
      }
    }
    return granted;
  };

  // Start real-time location tracking
  const startLocationTracking = () => {
    if (isLocationTracking) return;
    if (!currentTourist) return;

    const cleanup = watchPosition(
      (location) => {
        updateLiveLocation(location);
        // Also update family circle member location
        familyCircles.forEach((circle) => {
          if (circle.members.some((m) => m.id === currentTourist.id)) {
            familyCircleService.updateMemberLocation(circle.id, currentTourist.id, location);
          }
        });
      },
      (error) => {
        console.error('Location tracking error:', error);
      }
    );

    setWatchCleanup(cleanup);
    setIsLocationTracking(true);
    addToast({
      type: 'success',
      title: 'Real-time Location Tracking Active',
      message: 'Your GPS position is being streamed securely in real-time.',
    });
  };

  // Stop real-time location tracking
  const stopLocationTracking = () => {
    if (watchCleanup) {
      watchCleanup.clear();
      setWatchCleanup(null);
    }
    setIsLocationTracking(false);
    addToast({
      type: 'info',
      title: 'Location Tracking Stopped',
      message: 'Real-time GPS streaming has been paused.',
    });
  };

  const verifyTourist = (id: string) => {
    touristService.verify(id);
    addToast({
      type: 'success',
      title: 'Tourist Verified',
      message: `Tourist ${id} government identity successfully validated.`,
    });
  };

  const suspendTourist = (id: string) => {
    touristService.suspend(id);
    addToast({
      type: 'warning',
      title: 'Tourist Flagged/Suspended',
      message: `Tourist ${id} status moved to SUSPENDED.`,
    });
  };

  const triggerSOS = (
    type: EmergencyType,
    description: string,
    priority: EmergencyPriority = 'HIGH',
    customLocation?: LocationCoordinates
  ) => {
    const touristId = currentTourist ? currentTourist.id : 'TR-1001';
    const incident = emergencyService.createSOS(touristId, type, description, priority, customLocation);
    addToast({
      type: 'emergency',
      title: `🚨 CRITICAL SOS BROADCAST: ${incident.id}`,
      message: `Emergency (${type}) dispatched to Command Center. GPS lock active.`,
    });
    return incident;
  };

  const updateEmergencyStatus = (emergencyId: string, status: EmergencyStatus, note?: string) => {
    emergencyService.updateStatus(emergencyId, status, note, currentUser?.name || 'Command Officer');
    addToast({
      type: status === 'RESOLVED' ? 'success' : 'info',
      title: `Emergency ${emergencyId} -> ${status}`,
      message: note || `Status transitioned to ${status}.`,
    });
  };

  const deployResponseTeam = (emergencyId: string, teamId: string) => {
    deploymentService.deploy(emergencyId, teamId, currentUser?.name || 'Command Officer');
    const team = teams.find((t) => t.id === teamId);
    addToast({
      type: 'emergency',
      title: `Force Dispatched!`,
      message: `${team?.name || teamId} deployed to incident ${emergencyId}.`,
    });
  };

  const publishSafetyAlert = (alert: Omit<SafetyAlert, 'id'>) => {
    alertService.create(alert);
    addToast({
      type: 'warning',
      title: `Safety Alert Published`,
      message: `Broadcasting "${alert.title}" to tourists in ${alert.locationName}.`,
    });
  };

  const markNotificationRead = (id: string) => {
    notificationService.markRead(id);
  };

  // Family Circle functions
  const createFamilyCircle = (name: string): FamilyCircle | undefined => {
    if (!currentTourist) return undefined;
    const creatorMember: FamilyMember = {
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
      isAdmin: true,
    };
    const circle = familyCircleService.createCircle(name, currentTourist.id, creatorMember);
    setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
    addToast({
      type: 'success',
      title: 'Family Circle Created',
      message: `Circle "${name}" created. Share invite code ${circle.inviteCode} with family members.`,
    });
    return circle;
  };

  const addFamilyMember = (circleId: string, member: FamilyMember): FamilyCircle | undefined => {
    const circle = familyCircleService.addMember(circleId, member);
    if (currentTourist) {
      setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
    }
    addToast({
      type: 'success',
      title: 'Family Member Added',
      message: `${member.name} has been added to the family circle.`,
    });
    return circle;
  };

  const removeFamilyMember = (circleId: string, memberId: string): FamilyCircle | undefined => {
    const circle = familyCircleService.removeMember(circleId, memberId);
    if (currentTourist) {
      setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
    }
    addToast({
      type: 'info',
      title: 'Family Member Removed',
      message: 'Member removed from the family circle.',
    });
    return circle;
  };

  const joinFamilyCircle = (inviteCode: string, member: FamilyMember): FamilyCircle | undefined => {
    const circle = familyCircleService.joinCircleByCode(inviteCode, member);
    if (circle && currentTourist) {
      setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
      addToast({
        type: 'success',
        title: 'Joined Family Circle',
        message: `You have joined "${circle.name}" successfully.`,
      });
    } else {
      addToast({
        type: 'warning',
        title: 'Invalid Invite Code',
        message: 'No family circle found with that invite code.',
      });
    }
    return circle;
  };

  const deleteFamilyCircle = (circleId: string): boolean => {
    const deleted = familyCircleService.deleteCircle(circleId);
    if (currentTourist) {
      setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
    }
    addToast({
      type: 'info',
      title: 'Family Circle Deleted',
      message: 'The family circle has been permanently removed.',
    });
    return deleted;
  };

  const updateFamilyMemberLocation = (circleId: string, memberId: string, location: LocationCoordinates) => {
    familyCircleService.updateMemberLocation(circleId, memberId, location);
    if (currentTourist) {
      setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
    }
  };

  const updateFamilyMemberSafetyStatus = (circleId: string, memberId: string, status: SafetyStatus) => {
    familyCircleService.updateMemberSafetyStatus(circleId, memberId, status);
    if (currentTourist) {
      setFamilyCircles(familyCircleService.getCirclesForUser(currentTourist.id));
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        tourists,
        emergencies,
        teams,
        alerts,
        notifications,
        auditLogs,
        toasts,
        currentTourist,
        familyCircles,
        isLocationTracking,
        locationPermissionGranted,
        switchUserRole,
        selectTouristProfile,
        resetToDefaultData,
        addToast,
        removeToast,
        loginTourist,
        loginAdmin,
        logout,
        registerTourist,
        updateTouristProfile,
        updateLocationConsent,
        updateLiveLocation,
        verifyTourist,
        suspendTourist,
        requestLocationPermission,
        startLocationTracking,
        stopLocationTracking,
        triggerSOS,
        updateEmergencyStatus,
        deployResponseTeam,
        publishSafetyAlert,
        markNotificationRead,
        createFamilyCircle,
        addFamilyMember,
        removeFamilyMember,
        joinFamilyCircle,
        deleteFamilyCircle,
        updateFamilyMemberLocation,
        updateFamilyMemberSafetyStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};