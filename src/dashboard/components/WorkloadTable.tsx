import { Table } from '@/global/components/Table';
import { getInitials } from '@/global/utils/formatUtils';
import type { ExpertWorkloadSummary } from '@/global/types';

interface Props {
  data: ExpertWorkloadSummary[];
}

export function WorkloadTable({ data }: Props) {
  const columns = [
    {
      key: 'expert',
      header: 'Expert',
      render: (row: ExpertWorkloadSummary) => (
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center
                          justify-center text-brand-700 text-xs font-bold
                          overflow-hidden shrink-0">
            {row.avatarUrl
              ? <img src={row.avatarUrl} alt="" className="w-full h-full object-cover" />
              : getInitials(row.fullName)}
          </div>
          <span className="text-sm font-medium text-gray-900">{row.fullName}</span>
        </div>
      ),
    },
    {
      key: 'assigned',
      header: 'Assigned',
      render: (row: ExpertWorkloadSummary) => (
        <span className="text-sm text-gray-600">{row.assignedTickets}</span>
      ),
    },
    {
      key: 'inProgress',
      header: 'In Progress',
      render: (row: ExpertWorkloadSummary) => (
        <span className="text-sm text-gray-600">{row.inProgressTickets}</span>
      ),
    },
    {
      key: 'resolvedToday',
      header: 'Resolved Today',
      render: (row: ExpertWorkloadSummary) => (
        <span className="text-sm font-medium text-emerald-600">
          {row.resolvedToday}
        </span>
      ),
    },
    {
      key: 'avgTime',
      header: 'Avg Resolution',
      render: (row: ExpertWorkloadSummary) => (
        <span className="text-sm text-gray-600">
          {Math.round(row.avgResolutionTimeMinutes)} min
        </span>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
                    overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50">
        <h3 className="text-sm font-semibold text-gray-900">Team Workload</h3>
      </div>
      <Table columns={columns} data={data} emptyMessage="No active experts." />
    </div>
  );
}