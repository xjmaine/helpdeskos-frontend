import { useState } from 'react';
import { MoreHorizontal, ShieldCheck, Ban, Trash2, RefreshCw } from 'lucide-react';
import { Badge } from '@/global/components/Badge';
import { Table } from '@/global/components/Table';
import { Modal } from '@/global/components/Modal';
import { Button } from '@/global/components/Button';
import { Input } from '@/global/components/Input';
import { toast } from '@/global/components/Toast';
import { formatDate } from '@/global/utils/dateUtils';
import { getInitials } from '@/global/utils/formatUtils';
import { ROLE_LABELS } from '@/global/constants/roles';
import { suspendUser, activateUser, deleteUser } from '../api/userApi';
import type { UserSummary } from '@/global/types';

interface Props {
  data:     UserSummary[];
  loading:  boolean;
  onRefresh: () => void;
}

const STATUS_COLORS: Record<string, string> = {
  ACTIVE:               'bg-emerald-100 text-emerald-700 ring-emerald-600/20',
  PENDING_VERIFICATION: 'bg-amber-100 text-amber-700 ring-amber-600/20',
  PENDING_INVITATION:   'bg-blue-100 text-blue-700 ring-blue-600/20',
  SUSPENDED:            'bg-red-100 text-red-700 ring-red-600/20',
  DELETED:              'bg-gray-100 text-gray-500 ring-gray-500/20',
};

export function UserTable({ data, loading, onRefresh }: Props) {
  const [suspendModal, setSuspendModal] = useState<UserSummary | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [suspending, setSuspending]     = useState(false);

  const handleSuspend = async () => {
    if (!suspendModal || !suspendReason.trim()) return;
    setSuspending(true);
    try {
      await suspendUser(suspendModal.id, { reason: suspendReason.trim() });
      toast.success('User suspended.');
      onRefresh();
      setSuspendModal(null);
      setSuspendReason('');
    } catch {
      toast.error('Failed to suspend user.');
    } finally {
      setSuspending(false);
    }
  };

  const handleActivate = async (user: UserSummary) => {
    try {
      await activateUser(user.id);
      toast.success('User activated.');
      onRefresh();
    } catch {
      toast.error('Failed to activate user.');
    }
  };

  const handleDelete = async (user: UserSummary) => {
    if (!confirm(`Delete ${user.fullName}? This cannot be undone.`)) return;
    try {
      await deleteUser(user.id);
      toast.success('User deleted.');
      onRefresh();
    } catch {
      toast.error('Failed to delete user.');
    }
  };

  const columns = [
    {
      key: 'user',
      header: 'User',
      render: (row: UserSummary) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center
                          justify-center text-brand-700 text-xs font-bold
                          overflow-hidden shrink-0">
            {row.avatarUrl
              ? <img src={row.avatarUrl} alt=""
                     className="w-full h-full object-cover" />
              : getInitials(row.fullName)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{row.fullName}</p>
            <p className="text-xs text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (row: UserSummary) => (
        <span className="text-sm text-gray-700">{ROLE_LABELS[row.role]}</span>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      render: (row: UserSummary) => (
        <span className="text-sm text-gray-600">{row.department ?? '—'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: UserSummary) => (
        <Badge className={STATUS_COLORS[row.status] ?? ''}>
          {row.status.replace(/_/g, ' ')}
        </Badge>
      ),
    },
    {
      key: 'completion',
      header: 'Profile',
      render: (row: UserSummary) => (
        <div className="flex items-center gap-2">
          <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-500 rounded-full transition-all"
              style={{ width: `${row.profileCompletion}%` }}
            />
          </div>
          <span className="text-xs text-gray-500">{row.profileCompletion}%</span>
        </div>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (row: UserSummary) => (
        <div className="flex items-center gap-1 justify-end">
          {row.status === 'ACTIVE' && (
            <button
              onClick={() => setSuspendModal(row)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-amber-600
                         hover:bg-amber-50 transition-colors"
              title="Suspend user"
            >
              <Ban size={15} />
            </button>
          )}
          {row.status === 'SUSPENDED' && (
            <button
              onClick={() => handleActivate(row)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600
                         hover:bg-emerald-50 transition-colors"
              title="Activate user"
            >
              <RefreshCw size={15} />
            </button>
          )}
          <button
            onClick={() => handleDelete(row)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600
                       hover:bg-red-50 transition-colors"
            title="Delete user"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        data={data}
        loading={loading}
        emptyMessage="No users found."
      />

      {/* Suspend Modal */}
      <Modal
        open={!!suspendModal}
        onClose={() => { setSuspendModal(null); setSuspendReason(''); }}
        title="Suspend User"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Suspending{' '}
            <strong className="text-gray-900">{suspendModal?.fullName}</strong>{' '}
            will revoke all active sessions immediately.
          </p>
          <Input
            label="Reason for suspension"
            placeholder="Describe the reason..."
            required
            value={suspendReason}
            onChange={e => setSuspendReason(e.target.value)}
          />
          <div className="flex gap-3 pt-1">
            <Button
              variant="secondary" fullWidth
              onClick={() => { setSuspendModal(null); setSuspendReason(''); }}
            >
              Cancel
            </Button>
            <Button
              variant="danger" fullWidth
              loading={suspending}
              disabled={!suspendReason.trim()}
              onClick={handleSuspend}
            >
              Suspend
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}