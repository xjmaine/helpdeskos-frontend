export type Role =
  | 'STAFF'
  | 'IT_EXPERT'
  | 'IT_MANAGER'
  | 'SUPER_ADMIN';

export type UserStatus =
  | 'PENDING_INVITATION'
  | 'PENDING_VERIFICATION'
  | 'ACTIVE'
  | 'SUSPENDED'
  | 'DELETED';

export type Department =
  | 'IT'
  | 'FINANCE'
  | 'HR'
  | 'OPERATIONS'
  | 'ADMINISTRATION'
  | 'PROCUREMENT'
  | 'LEGAL'
  | 'OTHER';

export interface UserSummary {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  status: UserStatus;
  department: Department | null;
  avatarUrl: string | null;
  profileCompletion: number;
}

export interface UserProfile extends UserSummary {
  firstName: string;
  lastName: string;
  jobTitle: string | null;
  phoneNumber: string | null;
  location: string | null;
  profileComplete: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  jobTitle?: string;
  department?: Department;
  location?: string;
}

export interface InviteUserRequest {
  email: string;
  role: Role;
  department: Department;
}

export interface AcceptInvitationRequest {
  token: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
}

export interface ChangeRoleRequest {
  role: Role;
}

export interface SuspendUserRequest {
  reason: string;
}

export interface WorkloadResponse {
  userId: string;
  fullName: string;
  assignedTickets: number;
  inProgressTickets: number;
  resolvedToday: number;
  resolvedThisWeek: number;
  avgResolutionTimeMinutes: number;
}