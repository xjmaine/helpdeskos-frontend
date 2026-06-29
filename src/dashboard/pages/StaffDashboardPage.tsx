import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Clock, CheckCircle, XCircle, Plus } from 'lucide-react';
import { Spinner } from '@/global/components/Spinner';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { StatCard } from '../components/StatCard';
import { getStaffDashboard } from '../api/dashboardApi';
import { useAuthStore } from '@/global/store/authStore';
import { ROUTES } from '@/global/constants/routes';
import type { StaffDashboard } from '@/global/types';

export function StaffDashboardPage() {
  const user = useAuthStore(s => s.user);
  const [data, setData]       = useState<StaffDashboard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStaffDashboard()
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
            Here's an overview of your tickets
          </p>
        </div>
        <Link to={ROUTES.SUBMIT_TICKET} className="self-start sm:self-auto">
          <Button size="sm" className="sm:size-md">
            <Plus size={16} />
            New ticket
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon={Ticket} label="Total Submitted" value={data.totalSubmitted} />
        <StatCard icon={Clock} label="Open" value={data.openTickets} color="amber" />
        <StatCard icon={CheckCircle} label="Resolved" value={data.resolvedTickets} color="emerald" />
        <StatCard icon={XCircle} label="Closed" value={data.closedTickets} />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Need help with something?
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Submit a new ticket and we'll route it to the right IT expert automatically.
        </p>
        <Link to={ROUTES.SUBMIT_TICKET}>
          <Button>Submit a ticket</Button>
        </Link>
      </div>
    </div>
  );
}