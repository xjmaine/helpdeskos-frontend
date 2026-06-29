import { useEffect, useState } from 'react';
import {
  Ticket, Clock, CheckCircle, AlertTriangle, XCircle, UserCheck,
} from 'lucide-react';
import { Spinner } from '@/global/components/Spinner';
import { toast } from '@/global/components/Toast';
import { StatCard } from '../components/StatCard';
import { CategoryChart } from '../components/CategoryChart';
import { PriorityChart } from '../components/PriorityChart';
import { WorkloadTable } from '../components/WorkloadTable';
import { getManagerDashboard } from '../api/dashboardApi';
import type { ManagerDashboard } from '@/global/types';

export function ManagerDashboardPage() {
  const [data, setData]       = useState<ManagerDashboard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getManagerDashboard()
      .then(setData)
      .catch(() => toast.error('Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" className="text-brand-600" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Team Overview</h1>
        <p className="text-sm text-gray-500 mt-1">
          Organization-wide helpdesk performance
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <StatCard icon={Ticket} label="Total" value={data.totalTickets} />
        <StatCard icon={Clock} label="Open" value={data.openTickets} color="amber" />
        <StatCard icon={UserCheck} label="Assigned" value={data.assignedTickets} color="violet" />
        <StatCard icon={CheckCircle} label="Resolved" value={data.resolvedTickets} color="emerald" />
        <StatCard icon={AlertTriangle} label="Escalated" value={data.escalatedTickets} color="red" />
        <StatCard icon={XCircle} label="Closed" value={data.closedTickets} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CategoryChart data={data.ticketsByCategory} />
        <PriorityChart data={data.ticketsByPriority} />
      </div>

      <WorkloadTable data={data.teamWorkload} />
    </div>
  );
}