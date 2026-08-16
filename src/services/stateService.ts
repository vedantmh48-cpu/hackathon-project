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
  SafetyStatus,
  LocationCoordinates,
} from '../types';
import {
  INITIAL_TOURISTS,
  INITIAL_EMERGENCIES,
  INITIAL_RESPONSE_TEAMS,
  INITIAL_ALERTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
  DEFAULT_USER_SESSION,
  ADMIN_USER_SESSION,
} from '../data/mockData';

// Local storage key constants
const STORAGE_KEYS = {
  TOURISTS: 'tss_tourists_v1',
  EMERGENCIES: 'tss_emergencies_v1',
  TEAMS: 'tss_teams_v1',
  ALERTS: 'tss_alerts_v1',
  NOTIFICATIONS: 'tss_notifs_v1',
  LOGS: 'tss_logs_v1',
  CURRENT_USER: 'tss_user_v1',
};

class StateStore {
  private tourists: TouristProfile[];
  private emergencies: EmergencyIncident[];
  private teams: ResponseTeam[];
  private alerts: SafetyAlert[];
  private notifications: SystemNotification[];
  private logs: AuditLog[];
  private currentUser: UserSession | null;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.tourists = this.load(STORAGE_KEYS.TOURISTS, INITIAL_TOURISTS);
    this.emergencies = this.load(STORAGE_KEYS.EMERGENCIES, INITIAL_EMERGENCIES);
    this.teams = this.load(STORAGE_KEYS.TEAMS, INITIAL_RESPONSE_TEAMS);
    this.alerts = this.load(STORAGE_KEYS.ALERTS, INITIAL_ALERTS);
    this.notifications = this.load(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    this.logs = this.load(STORAGE_KEYS.LOGS, INITIAL_AUDIT_LOGS);
    this.currentUser = this.load(STORAGE_KEYS.CURRENT_USER, DEFAULT_USER_SESSION);
  }

  private load<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  }

  private save() {
    try {
      localStorage.setItem(STORAGE_KEYS.TOURISTS, JSON.stringify(this.tourists));
      localStorage.setItem(STORAGE_KEYS.EMERGENCIES, JSON.stringify(this.emergencies));
      localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(this.teams));
      localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(this.alerts));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(this.notifications));
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(this.logs));
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(this.currentUser));
    } catch (e) {
      console.error('Failed to save to local storage', e);
    }
    this.notify();
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  public resetAll() {
    this.tourists = [...INITIAL_TOURISTS];
    this.emergencies = [...INITIAL_EMERGENCIES];
    this.teams = [...INITIAL_RESPONSE_TEAMS];
    this.alerts = [...INITIAL_ALERTS];
    this.notifications = [...INITIAL_NOTIFICATIONS];
    this.logs = [...INITIAL_AUDIT_LOGS];
    this.currentUser = DEFAULT_USER_SESSION;
    this.save();
  }

  // Getters
  public getTourists(): TouristProfile[] {
    return this.tourists;
  }
  public getEmergencies(): EmergencyIncident[] {
    return this.emergencies;
  }
  public getTeams(): ResponseTeam[] {
    return this.teams;
  }
  public getAlerts(): SafetyAlert[] {
    return this.alerts;
  }
  public getNotifications(): SystemNotification[] {
    return this.notifications;
  }
  public getLogs(): AuditLog[] {
    return this.logs;
  }
  public getCurrentUser(): UserSession | null {
    return this.currentUser;
  }

  // Auth Operations
  public setCurrentUser(user: UserSession | null) {
    this.currentUser = user;
    this.save();
  }

  // Tourist Operations
  public addTourist(profile: TouristProfile) {
    this.tourists = [profile, ...this.tourists];
    this.addAuditLog({
      actor: profile.fullName,
      actorRole: 'TOURIST',
      action: 'TOURIST_REGISTERED',
      entity: 'TouristProfile',
      entityId: profile.id,
      ip: '10.20.30.1',
      details: `New tourist account created for ${profile.fullName} (${profile.nationality}).`,
    });
    this.save();
  }

  public updateTourist(id: string, updates: Partial<TouristProfile>) {
    this.tourists = this.tourists.map((t) => (t.id === id ? { ...t, ...updates, lastActive: 'Just now' } : t));
    this.save();
  }

  public updateTouristLocation(id: string, location: LocationCoordinates) {
    this.tourists = this.tourists.map((t) =>
      t.id === id
        ? {
            ...t,
            currentLocation: location,
            lastActive: 'Just now',
          }
        : t
    );
    this.save();
  }

  // Emergency Operations
  public createEmergency(
    touristId: string,
    type: EmergencyType,
    description: string,
    priority: EmergencyPriority = 'HIGH',
    customLocation?: LocationCoordinates
  ): EmergencyIncident {
    const tourist = this.tourists.find((t) => t.id === touristId) || this.tourists[0];
    const newId = `EMG-${Math.floor(1000 + Math.random() * 9000)}`;
    const loc = customLocation || tourist.currentLocation;

    const newEmergency: EmergencyIncident = {
      id: newId,
      touristId: tourist.id,
      touristName: tourist.fullName,
      touristPhone: tourist.phone,
      touristAvatar: tourist.avatar,
      touristNationality: tourist.nationality,
      type,
      description: description || `Emergency assistance requested (${type}).`,
      priority,
      status: 'NEW',
      location: loc,
      createdAt: new Date().toISOString(),
      timestamp: new Date().toISOString(),
      timeline: [
        {
          status: 'NEW',
          timestamp: new Date().toISOString(),
          note: `SOS Triggered by ${tourist.fullName}. GPS Telemetry locked at (${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}).`,
          actor: `${tourist.fullName} (Tourist)`,
        },
      ],
    };

    this.emergencies = [newEmergency, ...this.emergencies];

    // Mark tourist in EMERGENCY
    this.updateTourist(tourist.id, { safetyStatus: 'EMERGENCY' });

    // Add notification for Admin
    this.addNotification({
      recipientRole: 'ADMIN',
      title: `🔴 Critical SOS Triggered: ${newId}`,
      message: `${tourist.fullName} reported a ${type} emergency at ${loc.address}. Immediate action required.`,
      type: 'EMERGENCY',
      link: `/admin/emergencies/${newId}`,
    });

    // Audit log
    this.addAuditLog({
      actor: tourist.fullName,
      actorRole: 'TOURIST',
      action: 'SOS_TRIGGERED',
      entity: 'Emergency',
      entityId: newId,
      ip: '10.240.55.10',
      details: `SOS created: Type=${type}, Priority=${priority}, Coordinates=(${loc.lat}, ${loc.lng}).`,
    });

    this.save();
    return newEmergency;
  }

  public updateEmergencyStatus(
    emergencyId: string,
    status: EmergencyStatus,
    note?: string,
    actorName: string = 'Command Controller'
  ) {
    const now = new Date().toISOString();
    let updatedTouristId = '';

    this.emergencies = this.emergencies.map((emg) => {
      if (emg.id === emergencyId) {
        updatedTouristId = emg.touristId;
        const timeline = [
          ...emg.timeline,
          {
            status,
            timestamp: now,
            note: note || `Status transitioned to ${status}`,
            actor: actorName,
          },
        ];

        const updates: Partial<EmergencyIncident> = { status, timeline };
        if (status === 'ACKNOWLEDGED' && !emg.acknowledgedAt) updates.acknowledgedAt = now;
        if (status === 'DISPATCHED' && !emg.dispatchedAt) updates.dispatchedAt = now;
        if (status === 'ON_SITE' && !emg.arrivedAt) updates.arrivedAt = now;
        if (status === 'RESOLVED' && !emg.resolvedAt) updates.resolvedAt = now;

        return { ...emg, ...updates };
      }
      return emg;
    });

    if (status === 'RESOLVED' && updatedTouristId) {
      this.updateTourist(updatedTouristId, { safetyStatus: 'SAFE' });
      this.addNotification({
        recipientRole: 'TOURIST',
        recipientId: updatedTouristId,
        title: `🟢 Emergency ${emergencyId} Resolved`,
        message: `Your emergency has been safely resolved by our on-site response team. Stay safe!`,
        type: 'RESOLVED',
        link: '/tourist/history',
      });
    }

    this.addAuditLog({
      actor: actorName,
      actorRole: 'ADMIN',
      action: `STATUS_${status}`,
      entity: 'Emergency',
      entityId: emergencyId,
      ip: '192.168.10.45',
      details: note || `Emergency status updated to ${status}`,
    });

    this.save();
  }

  public deployForce(emergencyId: string, teamId: string, actorName: string = 'Command Controller') {
    const team = this.teams.find((t) => t.id === teamId);
    if (!team) return;

    const now = new Date().toISOString();

    // Update team
    this.teams = this.teams.map((t) =>
      t.id === teamId
        ? {
            ...t,
            availability: 'RESPONDING' as const,
            activeEmergencyId: emergencyId,
          }
        : t
    );

    // Update emergency
    let touristId = '';
    this.emergencies = this.emergencies.map((emg) => {
      if (emg.id === emergencyId) {
        touristId = emg.touristId;
        return {
          ...emg,
          status: 'DISPATCHED' as const,
          dispatchedAt: now,
          assignedTeamId: team.id,
          assignedTeamName: team.name,
          assignedTeamType: team.type,
          timeline: [
            ...emg.timeline,
            {
              status: 'DISPATCHED',
              timestamp: now,
              note: `Dispatched unit ${team.name} (${team.type}) under officer ${team.officerInCharge}. ETA ${team.etaMinutes || 4} mins.`,
              actor: actorName,
            },
          ],
        };
      }
      return emg;
    });

    // Notify Tourist
    if (touristId) {
      this.addNotification({
        recipientRole: 'TOURIST',
        recipientId: touristId,
        title: `🔵 Response Team Dispatched`,
        message: `${team.name} is en route to your location. ETA ~${team.etaMinutes || 4} minutes. Help is on the way!`,
        type: 'DEPLOYMENT',
        link: '/tourist/history',
      });
    }

    // Add Audit Log
    this.addAuditLog({
      actor: actorName,
      actorRole: 'ADMIN',
      action: 'FORCE_DEPLOYED',
      entity: 'Emergency',
      entityId: emergencyId,
      ip: '192.168.10.45',
      details: `Unit ${team.name} (${team.id}) dispatched to emergency ${emergencyId}.`,
    });

    this.save();
  }

  // Alerts
  public addAlert(alert: Omit<SafetyAlert, 'id'>) {
    const newId = `ALT-${Math.floor(300 + Math.random() * 700)}`;
    const newAlert: SafetyAlert = { ...alert, id: newId, createdAt: new Date().toISOString() };
    this.alerts = [newAlert, ...this.alerts];

    this.addNotification({
      recipientRole: 'ALL',
      title: `⚠️ ${newAlert.title}`,
      message: `${newAlert.description.slice(0, 100)}...`,
      type: 'ALERT',
      link: '/tourist/alerts',
    });

    this.addAuditLog({
      actor: alert.publishedBy,
      actorRole: 'ADMIN',
      action: 'ALERT_CREATED',
      entity: 'SafetyAlert',
      entityId: newId,
      ip: '192.168.10.20',
      details: `Created ${alert.severity} alert "${alert.title}" for area ${alert.locationName}.`,
    });

    this.save();
  }

  // Notifications
  public addNotification(notif: Omit<SystemNotification, 'id' | 'timestamp' | 'read'>) {
    const newNotif: SystemNotification = {
      ...notif,
      id: `NOTIF-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
    };
    this.notifications = [newNotif, ...this.notifications];
    this.save();
  }

  public markNotificationAsRead(id: string) {
    this.notifications = this.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    this.save();
  }

  // Audit Logs
  public addAuditLog(log: Omit<AuditLog, 'id' | 'timestamp'>) {
    const now = new Date();
    const formatted = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0]}`;
    const newLog: AuditLog = {
      ...log,
      id: `LOG-${Math.floor(9000 + Math.random() * 1000)}`,
      timestamp: formatted,
      ipAddress: log.ip || '10.0.0.1',
      userId: log.entityId || 'USR-0000',
    };
    this.logs = [newLog, ...this.logs];
    this.save();
  }
}

export const stateStore = new StateStore();

// Abstracted Reusable Services per Architecture Mandate
export const authService = {
  loginAsTourist: async (emailOrPhone: string): Promise<UserSession> => {
    const tourists = stateStore.getTourists();
    const matched = tourists.find((t) => t.email.toLowerCase() === emailOrPhone.toLowerCase() || t.phone === emailOrPhone);
    const tourist = matched || tourists[0];
    const session: UserSession = {
      id: tourist.userId,
      name: tourist.fullName,
      email: tourist.email,
      phone: tourist.phone,
      role: 'TOURIST',
      avatar: tourist.avatar,
      touristProfileId: tourist.id,
      token: `jwt-tourist-${Date.now()}`,
    };
    stateStore.setCurrentUser(session);
    return session;
  },
  loginAsAdmin: async (adminId: string): Promise<UserSession> => {
    const session: UserSession = {
      ...ADMIN_USER_SESSION,
      adminId: adminId || ADMIN_USER_SESSION.adminId,
    };
    stateStore.setCurrentUser(session);
    return session;
  },
  logout: async () => {
    stateStore.setCurrentUser(null);
  },
  getCurrentUser: () => stateStore.getCurrentUser(),
  switchRole: (role: 'TOURIST' | 'ADMIN') => {
    if (role === 'ADMIN') {
      stateStore.setCurrentUser(ADMIN_USER_SESSION);
    } else {
      const firstTourist = stateStore.getTourists()[0];
      stateStore.setCurrentUser({
        id: firstTourist.userId,
        name: firstTourist.fullName,
        email: firstTourist.email,
        phone: firstTourist.phone,
        role: 'TOURIST',
        avatar: firstTourist.avatar,
        touristProfileId: firstTourist.id,
      });
    }
  },
};

export const touristService = {
  getAll: () => stateStore.getTourists(),
  getById: (id: string) => stateStore.getTourists().find((t) => t.id === id),
  register: (profile: TouristProfile) => stateStore.addTourist(profile),
  update: (id: string, updates: Partial<TouristProfile>) => stateStore.updateTourist(id, updates),
  verify: (id: string) => stateStore.updateTourist(id, { verificationStatus: 'VERIFIED' }),
  suspend: (id: string) => stateStore.updateTourist(id, { verificationStatus: 'SUSPENDED' }),
};

export const locationService = {
  updateLocation: (touristId: string, location: LocationCoordinates) =>
    stateStore.updateTouristLocation(touristId, location),
  toggleConsent: (touristId: string, consent: boolean) =>
    stateStore.updateTourist(touristId, { locationConsent: consent }),
};

export const emergencyService = {
  getAll: () => stateStore.getEmergencies(),
  getActive: () => stateStore.getEmergencies().filter((e) => e.status !== 'RESOLVED' && e.status !== 'CANCELLED'),
  getById: (id: string) => stateStore.getEmergencies().find((e) => e.id === id),
  getByTouristId: (touristId: string) => stateStore.getEmergencies().filter((e) => e.touristId === touristId),
  createSOS: (touristId: string, type: EmergencyType, description: string, priority: EmergencyPriority = 'HIGH', location?: LocationCoordinates) =>
    stateStore.createEmergency(touristId, type, description, priority, location),
  updateStatus: (emergencyId: string, status: EmergencyStatus, note?: string, actor?: string) =>
    stateStore.updateEmergencyStatus(emergencyId, status, note, actor),
};

export const deploymentService = {
  getTeams: () => stateStore.getTeams(),
  getAvailableTeams: () => stateStore.getTeams().filter((t) => t.availability === 'AVAILABLE'),
  deploy: (emergencyId: string, teamId: string, actor?: string) =>
    stateStore.deployForce(emergencyId, teamId, actor),
};

export const alertService = {
  getAll: () => stateStore.getAlerts(),
  getActive: () => stateStore.getAlerts().filter((a) => a.active),
  create: (alert: Omit<SafetyAlert, 'id'>) => stateStore.addAlert(alert),
};

export const notificationService = {
  getForUser: (role: 'TOURIST' | 'ADMIN', touristId?: string) => {
    return stateStore.getNotifications().filter((n) => {
      if (n.recipientRole === 'ALL') return true;
      if (n.recipientRole === role) {
        if (role === 'TOURIST' && n.recipientId) return n.recipientId === touristId;
        return true;
      }
      return false;
    });
  },
  markRead: (id: string) => stateStore.markNotificationAsRead(id),
};

export const auditService = {
  getAll: () => stateStore.getLogs(),
  log: (log: Omit<AuditLog, 'id' | 'timestamp'>) => stateStore.addAuditLog(log),
};
