export type NotificationType =
  | 'TICKET_SUBMITTED'
  | 'TICKET_ASSIGNED'
  | 'TICKET_IN_PROGRESS'
  | 'TICKET_RESOLVED'
  | 'TICKET_ESCALATED'
  | 'TICKET_REOPENED'
  | 'TICKET_CLOSED'
  | 'TICKET_COMMENTED'
  | 'ACCOUNT_SUSPENDED'
  | 'ACCOUNT_ACTIVATED'
  | 'ROLE_CHANGED'
  | 'PASSWORD_CHANGED'
  | 'PASSWORD_RESET_REQUESTED'
  | 'LOGIN_NEW_DEVICE'
  | 'INVITATION_SENT';

export type ReferenceType = 'TICKET' | 'USER' | 'ESCALATION';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  referenceId: string | null;
  referenceType: ReferenceType | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export interface NotificationPreference {
  id: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
  quietHoursStart: string | null;
  quietHoursEnd: string | null;
  preferences: string | null;
}

export interface UpdateNotificationPreferenceRequest {
  emailEnabled?: boolean;
  pushEnabled?: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
  preferences?: string;
}