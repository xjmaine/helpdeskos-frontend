import type { TicketStatus, TicketCategory, TicketPriority } from '../types';

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  OPEN:         'Open',
  ASSIGNED:     'Assigned',
  IN_PROGRESS:  'In Progress',
  RESOLVED:     'Resolved',
  CLOSED:       'Closed',
  ESCALATED:    'Escalated',
  REOPENED:     'Reopened',
  PENDING_INFO: 'Pending Info',
};

export const TICKET_STATUS_COLORS: Record<TicketStatus, string> = {
  OPEN:         'bg-blue-100 text-blue-700 ring-blue-600/20',
  ASSIGNED:     'bg-indigo-100 text-indigo-700 ring-indigo-600/20',
  IN_PROGRESS:  'bg-amber-100 text-amber-700 ring-amber-600/20',
  RESOLVED:     'bg-emerald-100 text-emerald-700 ring-emerald-600/20',
  CLOSED:       'bg-gray-100 text-gray-600 ring-gray-500/20',
  ESCALATED:    'bg-red-100 text-red-700 ring-red-600/20',
  REOPENED:     'bg-orange-100 text-orange-700 ring-orange-600/20',
  PENDING_INFO: 'bg-purple-100 text-purple-700 ring-purple-600/20',
};

export const TICKET_CATEGORY_LABELS: Record<TicketCategory, string> = {
  HARDWARE: 'Hardware',
  SOFTWARE: 'Software',
  NETWORK:  'Network',
  ACCOUNT:  'Account Management',
  SECURITY: 'Security',
  OTHER:    'Other',
};

export const TICKET_PRIORITY_LABELS: Record<TicketPriority, string> = {
  LOW:      'Low',
  MEDIUM:   'Medium',
  HIGH:     'High',
  CRITICAL: 'Critical',
};

export const TICKET_PRIORITY_COLORS: Record<TicketPriority, string> = {
  LOW:      'bg-gray-100 text-gray-700 ring-gray-500/20',
  MEDIUM:   'bg-blue-100 text-blue-700 ring-blue-600/20',
  HIGH:     'bg-amber-100 text-amber-700 ring-amber-600/20',
  CRITICAL: 'bg-red-100 text-red-700 ring-red-600/20',
};