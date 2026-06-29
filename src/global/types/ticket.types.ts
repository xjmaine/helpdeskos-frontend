import type { UserSummary } from './user.types';

export type TicketStatus =
  | 'OPEN'
  | 'ASSIGNED'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'CLOSED'
  | 'ESCALATED'
  | 'REOPENED'
  | 'PENDING_INFO';

export type TicketCategory =
  | 'HARDWARE'
  | 'SOFTWARE'
  | 'NETWORK'
  | 'ACCOUNT'
  | 'SECURITY'
  | 'OTHER';

export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ActivityAction =
  | 'CREATED'
  | 'ASSIGNED'
  | 'REASSIGNED'
  | 'STATUS_CHANGED'
  | 'COMMENTED'
  | 'ESCALATED'
  | 'RESOLVED'
  | 'CLOSED'
  | 'REOPENED'
  | 'ATTACHMENT_ADDED'
  | 'PENDING_INFO_REQUESTED';

export interface TicketSummary {
  id: string;
  referenceNumber: string;
  title: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  location: string | null;
  room: string | null;
  submittedBy: UserSummary;
  assignedTo: UserSummary | null;
  createdAt: string;
  updatedAt: string;
}

export interface Ticket extends TicketSummary {
  description: string;
  reopenReason: string | null;
  resolvedAt: string | null;
  closedAt: string | null;
  autoClosed: boolean;
}

export interface CreateTicketRequest {
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  location?: string;
  room?: string;
}

export interface AssignTicketRequest {
  userId: string;
  reason?: string;
}

export interface UpdateTicketStatusRequest {
  status: TicketStatus;
  note?: string;
}

export interface ResolveTicketRequest {
  resolutionNotes: string;
  timeSpentMinutes: number;
}

export interface EscalateTicketRequest {
  reason: string;
}

export interface ReopenTicketRequest {
  reason: string;
}

export interface ConfirmResolutionRequest {
  satisfactionRating: number;
}

export interface TicketComment {
  id: string;
  author: UserSummary;
  content: string;
  internal: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AddCommentRequest {
  content: string;
  internal: boolean;
}

export interface TicketAttachment {
  id: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  createdAt: string;
}

export interface TicketActivity {
  id: string;
  actor: UserSummary;
  action: ActivityAction;
  oldValue: string | null;
  newValue: string | null;
  note: string | null;
  createdAt: string;
}