import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit2, Trash2, Power } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { Badge } from '@/global/components/Badge';
import { Table } from '@/global/components/Table';
import { toast } from '@/global/components/Toast';
import { AssignmentRuleModal } from '../components/AssignmentRuleModal';
import {
  getAssignmentRules, deleteAssignmentRule, updateAssignmentRule,
} from '../api/assignmentApi';
import {
  TICKET_CATEGORY_LABELS, TICKET_PRIORITY_LABELS, TICKET_PRIORITY_COLORS,
} from '@/global/constants/ticketEnums';
import type { AssignmentRule } from '@/global/types';

export function AssignmentRulesPage() {
  const [rules, setRules]     = useState<AssignmentRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState<AssignmentRule | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAssignmentRules();
      setRules(data);
    } catch {
      toast.error('Failed to load assignment rules.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleEdit = (rule: AssignmentRule) => {
    setEditing(rule);
    setModalOpen(true);
  };

  const handleNew = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleToggleActive = async (rule: AssignmentRule) => {
    try {
      await updateAssignmentRule(rule.id, { isActive: !rule.isActive });
      toast.success(rule.isActive ? 'Rule disabled.' : 'Rule enabled.');
      load();
    } catch {
      toast.error('Failed to update rule.');
    }
  };

  const handleDelete = async (rule: AssignmentRule) => {
    if (!confirm('Delete this assignment rule?')) return;
    try {
      await deleteAssignmentRule(rule.id);
      toast.success('Rule deleted.');
      load();
    } catch {
      toast.error('Failed to delete rule.');
    }
  };

  const columns = [
    {
      key: 'category',
      header: 'Category',
      render: (row: AssignmentRule) => (
        <span className="text-sm font-medium text-gray-900">
          {TICKET_CATEGORY_LABELS[row.category]}
        </span>
      ),
    },
    {
      key: 'priority',
      header: 'Min. Priority',
      render: (row: AssignmentRule) => (
        <Badge className={TICKET_PRIORITY_COLORS[row.priorityThreshold]}>
          {TICKET_PRIORITY_LABELS[row.priorityThreshold]}
        </Badge>
      ),
    },
    {
      key: 'assignTo',
      header: 'Assigned To',
      render: (row: AssignmentRule) => (
        <span className="text-sm text-gray-700">{row.assignTo.fullName}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: AssignmentRule) => (
        <Badge className={row.isActive
          ? 'bg-emerald-100 text-emerald-700 ring-emerald-600/20'
          : 'bg-gray-100 text-gray-500 ring-gray-500/20'}>
          {row.isActive ? 'Active' : 'Disabled'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (row: AssignmentRule) => (
        <div className="flex items-center gap-1 justify-end">
          <button
            onClick={() => handleToggleActive(row)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600
                       hover:bg-brand-50 transition-colors"
            title={row.isActive ? 'Disable' : 'Enable'}
          >
            <Power size={15} />
          </button>
          <button
            onClick={() => handleEdit(row)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700
                       hover:bg-gray-100 transition-colors"
            title="Edit"
          >
            <Edit2 size={15} />
          </button>
          <button
            onClick={() => handleDelete(row)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600
                       hover:bg-red-50 transition-colors"
            title="Delete"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assignment Rules</h1>
          <p className="text-sm text-gray-500 mt-1">
            Configure automatic ticket routing by category and priority
          </p>
        </div>
        <Button onClick={handleNew}>
          <Plus size={16} />
          New rule
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table
          columns={columns}
          data={rules}
          loading={loading}
          emptyMessage="No assignment rules configured yet."
        />
      </div>

      <AssignmentRuleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onDone={load}
        editing={editing}
      />
    </div>
  );
}