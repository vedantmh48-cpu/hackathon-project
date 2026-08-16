import { FamilyCircle, FamilyMember, LocationCoordinates, SafetyStatus } from '../types';

const STORAGE_KEY = 'tss_family_circles_v1';

class FamilyCircleStore {
  private circles: FamilyCircle[];

  constructor() {
    this.circles = this.load();
  }

  private load(): FamilyCircle[] {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      if (item) return JSON.parse(item);
    } catch (e) {
      console.error('Failed to load family circles', e);
    }
    return [];
  }

  private save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.circles));
    } catch (e) {
      console.error('Failed to save family circles', e);
    }
  }

  // Get all circles for a user
  getCirclesForUser(userId: string): FamilyCircle[] {
    return this.circles.filter(
      (c) => c.createdBy === userId || c.members.some((m) => m.id === userId)
    );
  }

  // Get a circle by ID
  getCircleById(circleId: string): FamilyCircle | undefined {
    return this.circles.find((c) => c.id === circleId);
  }

  // Create a new family circle
  createCircle(name: string, createdBy: string, creatorMember: FamilyMember): FamilyCircle {
    const newCircle: FamilyCircle = {
      id: `FC-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      createdBy,
      members: [creatorMember],
      createdAt: new Date().toISOString(),
      inviteCode: this.generateInviteCode(),
    };
    this.circles = [newCircle, ...this.circles];
    this.save();
    return newCircle;
  }

  // Add a member to a circle
  addMember(circleId: string, member: FamilyMember): FamilyCircle | undefined {
    const circle = this.circles.find((c) => c.id === circleId);
    if (!circle) return undefined;
    if (circle.members.some((m) => m.id === member.id)) return circle;
    circle.members = [...circle.members, member];
    this.save();
    return circle;
  }

  // Remove a member from a circle
  removeMember(circleId: string, memberId: string): FamilyCircle | undefined {
    const circle = this.circles.find((c) => c.id === circleId);
    if (!circle) return undefined;
    circle.members = circle.members.filter((m) => m.id !== memberId);
    this.save();
    return circle;
  }

  // Update a member's location
  updateMemberLocation(circleId: string, memberId: string, location: LocationCoordinates): FamilyCircle | undefined {
    const circle = this.circles.find((c) => c.id === circleId);
    if (!circle) return undefined;
    circle.members = circle.members.map((m) =>
      m.id === memberId
        ? { ...m, currentLocation: location, lastActive: 'Just now' }
        : m
    );
    this.save();
    return circle;
  }

  // Update a member's safety status
  updateMemberSafetyStatus(circleId: string, memberId: string, status: SafetyStatus): FamilyCircle | undefined {
    const circle = this.circles.find((c) => c.id === circleId);
    if (!circle) return undefined;
    circle.members = circle.members.map((m) =>
      m.id === memberId ? { ...m, safetyStatus: status } : m
    );
    this.save();
    return circle;
  }

  // Join a circle by invite code
  joinCircleByCode(inviteCode: string, member: FamilyMember): FamilyCircle | undefined {
    const circle = this.circles.find((c) => c.inviteCode === inviteCode);
    if (!circle) return undefined;
    return this.addMember(circle.id, member);
  }

  // Delete a circle
  deleteCircle(circleId: string): boolean {
    const before = this.circles.length;
    this.circles = this.circles.filter((c) => c.id !== circleId);
    this.save();
    return this.circles.length < before;
  }

  // Generate a unique invite code
  private generateInviteCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }
}

export const familyCircleStore = new FamilyCircleStore();

export const familyCircleService = {
  getCirclesForUser: (userId: string) => familyCircleStore.getCirclesForUser(userId),
  getCircleById: (circleId: string) => familyCircleStore.getCircleById(circleId),
  createCircle: (name: string, createdBy: string, creatorMember: FamilyMember) =>
    familyCircleStore.createCircle(name, createdBy, creatorMember),
  addMember: (circleId: string, member: FamilyMember) =>
    familyCircleStore.addMember(circleId, member),
  removeMember: (circleId: string, memberId: string) =>
    familyCircleStore.removeMember(circleId, memberId),
  updateMemberLocation: (circleId: string, memberId: string, location: LocationCoordinates) =>
    familyCircleStore.updateMemberLocation(circleId, memberId, location),
  updateMemberSafetyStatus: (circleId: string, memberId: string, status: SafetyStatus) =>
    familyCircleStore.updateMemberSafetyStatus(circleId, memberId, status),
  joinCircleByCode: (inviteCode: string, member: FamilyMember) =>
    familyCircleStore.joinCircleByCode(inviteCode, member),
  deleteCircle: (circleId: string) => familyCircleStore.deleteCircle(circleId),
};