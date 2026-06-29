export const ROUTES = {
  LANDING:                 '/',
  LOGIN:                   '/login',
  REGISTER:                '/register',
  VERIFY_EMAIL:            '/verify-email',
  FORGOT_PASSWORD:         '/forgot-password',
  RESET_PASSWORD:          '/reset-password',
  ACCEPT_INVITATION:       '/accept-invitation',
  DASHBOARD:               '/dashboard',
  SUBMIT_TICKET:           '/tickets/new',
  MY_TICKETS:              '/tickets/my',
  ASSIGNED_TICKETS:        '/tickets/assigned',
  ALL_TICKETS:             '/tickets',
  TICKET_DETAIL:           '/tickets/:id',
  PROFILE:                 '/profile',
  EDIT_PROFILE:            '/profile/edit',
  CHANGE_PASSWORD:         '/profile/password',
  SESSIONS:                '/profile/sessions',
  USER_MANAGEMENT:         '/users',
  NOTIFICATIONS:           '/notifications',
  NOTIFICATION_PREFERENCES:'/notifications/preferences',
  ASSIGNMENT_RULES:        '/assignment-rules',
  ESCALATIONS:             '/escalations',
} as const;

export type AppRoute = typeof ROUTES[keyof typeof ROUTES];

export const buildTicketDetailRoute = (id: string): string =>
  ROUTES.TICKET_DETAIL.replace(':id', id);