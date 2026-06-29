import { useEffect, useState, useCallback } from 'react';
import { UserPlus, Search, Filter } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { Input } from '@/global/components/Input';
import { Select } from '@/global/components/Select';
import { Pagination } from '@/global/components/Pagination';
import { toast } from '@/global/components/Toast';
import { InviteUserModal } from '../components/InviteUserModal';
import { UserTable } from '../components/UserTable';
import { listUsers } from '../api/userApi';
import type { UserSummary, Role, UserStatus } from '@/global/types';

const ROLE_OPTIONS = [
  { value: '',            label: 'All roles' },
  { value: 'STAFF',       label: 'Staff' },
  { value: 'IT_EXPERT',   label: 'IT Expert' },
  { value: 'IT_MANAGER',  label: 'IT Manager' },
  { value: 'SUPER_ADMIN', label: 'Super Admin' },
];

const STATUS_OPTIONS = [
  { value: '',                    label: 'All statuses' },
  { value: 'ACTIVE',              label: 'Active' },
  { value: 'PENDING_VERIFICATION',label: 'Pending Verification' },
  { value: 'PENDING_INVITATION',  label: 'Pending Invitation' },
  { value: 'SUSPENDED',           label: 'Suspended' },
];

export function UserManagementPage() {
  const [users, setUsers]         = useState<UserSummary[]>([]);
  const [loading, setLoading]     = useState(true);
  const [showInvite, setShowInvite] = useState(false);
  const [page, setPage]           = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch]       = useState('');
  const [role, setRole]           = useState('');
  const [status, setStatus]       = useState('');
  const [searchInput, setSearchInput] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listUsers({
        page,
        size:   20,
        search: search || undefined,
        role:   (role as Role) || undefined,
        status: (status as UserStatus) || undefined,
      });
      setUsers(data.content);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to load users.');
    } finally {
      setLoading(false);
    }
  }, [page, search, role, status]);

  useEffect(() => { load(); }, [load]);

  // Reset page when filters change
  useEffect(() => { setPage(0); }, [search, role, status]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage team members and their access
          </p>
        </div>
        <Button onClick={() => setShowInvite(true)} className="self-start sm:self-auto">
          <UserPlus size={16} />
          Invite user
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-full sm:min-w-48 lg:min-w-64">
            <Input
              placeholder="Search by name or email..."
              leftIcon={Search}
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" variant="secondary" size="md">
              Search
            </Button>
          </form>

          <Select
            options={ROLE_OPTIONS}
            value={role}
            onChange={e => setRole(e.target.value)}
            className="w-full sm:w-auto"
          />
          <Select
            options={STATUS_OPTIONS}
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="w-full sm:w-auto"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <UserTable
          data={users}
          loading={loading}
          onRefresh={load}
        />
        <div className="px-4 border-t border-gray-50">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>

      {/* Invite modal */}
      <InviteUserModal
        open={showInvite}
        onClose={() => setShowInvite(false)}
        onDone={load}
      />
    </div>
  );
}