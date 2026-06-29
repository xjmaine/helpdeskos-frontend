import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { Spinner } from '@/global/components/Spinner';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { StatCard } from '../components/StatCard';
import { getExpertDashboard } from '../api/dashboardApi';
import { useAuthStore } from '@/global/store/authStore';
import { ROUTES } from '@/global/constants/routes';
import type { ExpertDashboard } from '@/global/types';

export function ExpertDashboardPage() {
  const user = useAuthStore(s => s.user);
  const [data, setData]       = useState<ExpertDashboard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExpertDashboard()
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Welcome back, {user?.firstName}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Here's your current workload
          </p>
        </div>
        <Link to={ROUTES.ASSIGNED_TICKETS} className="self-start sm:self-auto">
          <Button variant="secondary" size="sm" className="sm:size-md">View queue</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon={Ticket} label="Assigned" value={data.assignedTickets} />
        <StatCard icon={Clock} label="In Progress" value={data.inProgressTickets} color="amber" />
        <StatCard icon={CheckCircle} label="Resolved Today" value={data.resolvedToday} color="emerald" />
        <StatCard icon={AlertTriangle} label="Escalated" value={data.escalatedTickets} color="red" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Average Resolution Time
        </h3>
        <p className="text-3xl font-bold text-gray-900 mt-2">
          {Math.round(data.avgResolutionTimeMinutes)} <span className="text-base text-gray-400 font-normal">minutes</span>
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Resolved this week: {data.resolvedThisWeek} tickets
        </p>
      </div>
    </div>
  );
}