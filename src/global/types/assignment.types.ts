import type { TicketCategory, TicketPriority } from './ticket.types';
import type { UserSummary } from './user.types';

export interface AssignmentRule {
  id: string;
  category: TicketCategory;
  priorityThreshold: TicketPriority;
  assignTo: UserSummary;
  createdBy: UserSummary;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentRuleRequest {
  category: TicketCategory;
  priorityThreshold: TicketPriority;
  assignToUserId: string;
}

export interface UpdateAssignmentRuleRequest {
  assignToUserId?: string;
  priorityThreshold?: TicketPriority;
  isActive?: boolean;
}