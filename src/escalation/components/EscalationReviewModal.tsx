import { useEffect, useState } from 'react';
import { Modal } from '@/global/components/Modal';
import { Select } from '@/global/components/Select';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { listUsers } from '@/user/api/userApi';
import { reviewEscalation } from '../api/escalationApi';
import type { Escalation, UserSummary } from '@/global/types';

interface Props {
  open:       boolean;
  onClose:    () => void;
  onDone:     () => void;
  escalation: Escalation | null;
}

type Mode = 'reassign' | 'self';

export function EscalationReviewModal({ open, onClose, onDone, escalation }: Props) {
  const [mode, setMode]       = useState<Mode>('reassign');
  const [experts, setExperts] = useState<UserSummary[]>([]);
  const [expertId, setExpertId] = useState('');
  const [busy, setBusy]       = useState(false);

  useEffect(() => {
    if (!open) return;
    setMode('reassign');
    setExpertId('');
    listUsers({ role: 'IT_EXPERT', size: 100 })
      .then(data => setExperts(data.content))
      .catch(() => toast.error('Failed to load IT experts.'));
  }, [open]);

  const handleSubmit = async () => {
    if (!escalation) return;
    if (mode === 'reassign' && !expertId) return;

    setBusy(true);
    try {
      await reviewEscalation(escalation.id, {
        handlePersonally: mode === 'self',
        reassignToUserId: mode === 'reassign' ? expertId : undefined,
      });
      toast.success('Escalation reviewed.');
      onDone();
      onClose();
    } catch {
      toast.error('Failed to review escalation.');
    } finally {
      setBusy(false);
    }
  };

  if (!escalation) return null;

  return (
    <Modal open={open} onClose={onClose} title="Review Escalation" size="sm">
      <div className="space-y-4">
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-xs font-mono text-gray-400 mb-1">
            {escalation.ticket.referenceNumber}
          </p>
          <p className="text-sm font-semibold text-gray-900 mb-2">
            {escalation.ticket.title}
          </p>
          <p className="text-xs text-gray-500">
            Escalated by <strong>{escalation.escalatedBy.fullName}</strong>
          </p>
          <p className="text-sm text-gray-600 mt-2 bg-white rounded-lg p-3
                        border border-gray-100">
            {escalation.reason}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setMode('reassign')}
            className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-medium
                       transition-colors border
              ${mode === 'reassign'
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-gray-600 border-gray-200'}`}
          >
            Reassign
          </button>
          <button
            onClick={() => setMode('self')}
            className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-medium
                       transition-colors border
              ${mode === 'self'
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-gray-600 border-gray-200'}`}
          >
            Handle myself
          </button>
        </div>

        {mode === 'reassign' && (
          <Select
            label="Reassign to"
            options={experts.map(e => ({ value: e.id, label: e.fullName }))}
            placeholder="Select IT expert"
            value={expertId}
            onChange={e => setExpertId(e.target.value)}
          />
        )}

        <div className="flex gap-3 pt-1">
          <Button variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button
            fullWidth loading={busy}
            disabled={mode === 'reassign' && !expertId}
            onClick={handleSubmit}
          >
            Submit review
          </Button>
        </div>
      </div>
    </Modal>
  );
}