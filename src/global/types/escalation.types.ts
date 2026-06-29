import type { TicketSummary } from './ticket.types';
import type { UserSummary } from './user.types';

export type EscalationStatus = 'OPEN' | 'REVIEWED' | 'RESOLVED';

export interface Escalation {
  id: string;
  ticket: TicketSummary;
  escalatedBy: UserSummary;
  escalatedTo: UserSummary;
  reason: string;
  status: EscalationStatus;
  reviewedAt: string | null;
  createdAt: string;
}

export interface ReviewEscalationRequest {
  reassignToUserId?: string;
  handlePersonally?: boolean;
  notes?: string;
}