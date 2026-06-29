export interface StaffDashboard {
  totalSubmitted: number;
  openTickets: number;
  inProgressTickets: number;
  resolvedTickets: number;
  closedTickets: number;
  reopenedTickets: number;
}

export interface ExpertDashboard {
  assignedTickets: number;
  inProgressTickets: number;
  resolvedToday: number;
  resolvedThisWeek: number;
  escalatedTickets: number;
  avgResolutionTimeMinutes: number;
}

export interface ExpertWorkloadSummary {
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  assignedTickets: number;
  inProgressTickets: number;
  resolvedToday: number;
  avgResolutionTimeMinutes: number;
}

export interface ManagerDashboard {
  totalTickets: number;
  openTickets: number;
  assignedTickets: number;
  inProgressTickets: number;
  resolvedTickets: number;
  closedTickets: number;
  escalatedTickets: number;
  resolvedToday: number;
  avgResolutionTimeMinutes: number;
  ticketsByCategory: Record<string, number>;
  ticketsByPriority: Record<string, number>;
  ticketsByStatus: Record<string, number>;
  teamWorkload: ExpertWorkloadSummary[];
}