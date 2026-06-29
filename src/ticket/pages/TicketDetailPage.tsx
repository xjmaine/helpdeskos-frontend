import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, MapPin, DoorOpen, User as UserIcon, Calendar, AlertTriangle,
} from 'lucide-react';
import { Spinner } from '@/global/components/Spinner';
import { Button } from '@/global/components/Button';
import { Modal } from '@/global/components/Modal';
import { Select } from '@/global/components/Select';
import { Input } from '@/global/components/Input';
import { toast } from '@/global/components/Toast';
import { TicketStatusBadge } from '../components/TicketStatusBadge';
import { TicketPriorityBadge } from '../components/TicketPriorityBadge';
import { TicketCommentThread } from '../components/TicketCommentThread';
import { TicketActivityTimeline } from '../components/TicketActivityTimeline';
import { TicketAttachments } from '../components/TicketAttachments';
import { formatDateTime } from '@/global/utils/dateUtils';
import { TICKET_CATEGORY_LABELS } from '@/global/constants/ticketEnums';
import { useAuthStore } from '@/global/store/authStore';
import { IT_STAFF_ROLES, MANAGEMENT_ROLES } from '@/global/constants/roles';
import {
  getTicketById, getComments, getAttachments, getActivity,
  updateTicketStatus, resolveTicket, escalateTicket,
  confirmResolution, reopenTicket, closeTicket, assignTicket,
} from '../api/ticketApi';
import { listUsers } from '@/user/api/userApi';
import type {
  Ticket, TicketComment, TicketAttachment, TicketActivity, UserSummary,
} from '@/global/types';

export function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useAuthStore(s => s.user);

  const [ticket, setTicket]           = useState<Ticket | null>(null);
  const [comments, setComments]       = useState<TicketComment[]>([]);
  const [attachments, setAttachments] = useState<TicketAttachment[]>([]);
  const [activity, setActivity]       = useState<TicketActivity[]>([]);
  const [loading, setLoading]         = useState(true);

  // Modals
  const [resolveOpen, setResolveOpen]   = useState(false);
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [assignOpen, setAssignOpen]     = useState(false);
  const [reopenOpen, setReopenOpen]     = useState(false);
  const [confirmOpen, setConfirmOpen]   = useState(false);

  // Form state
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [timeSpent, setTimeSpent]             = useState('');
  const [escalateReason, setEscalateReason]   = useState('');
  const [reopenReason, setReopenReason]       = useState('');
  const [rating, setRating]                   = useState('5');
  const [assigneeId, setAssigneeId]           = useState('');
  const [experts, setExperts]                 = useState<UserSummary[]>([]);
  const [busy, setBusy]                       = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const [t, c, a, act] = await Promise.all([
        getTicketById(id),
        getComments(id),
        getAttachments(id),
        getActivity(id),
      ]);
      setTicket(t);
      setComments(c.content);
      setAttachments(a);
      setActivity(act.content);
    } catch {
      toast.error('Failed to load ticket.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const isManager = user ? MANAGEMENT_ROLES.includes(user.role) : false;
  const isItStaff = user ? IT_STAFF_ROLES.includes(user.role) : false;
  const isAssignee = ticket?.assignedTo?.id === user?.id;
  const isSubmitter = ticket?.submittedBy.id === user?.id;

  const openAssignModal = async () => {
    try {
      const data = await listUsers({ role: 'IT_EXPERT', size: 100 });
      setExperts(data.content);
      setAssignOpen(true);
    } catch {
      toast.error('Failed to load experts.');
    }
  };

  const handleAssign = async () => {
    if (!id || !assigneeId) return;
    setBusy(true);
    try {
      const updated = await assignTicket(id, { userId: assigneeId });
      setTicket(updated);
      toast.success('Ticket assigned.');
      setAssignOpen(false);
      load();
    } catch {
      toast.error('Failed to assign ticket.');
    } finally {
      setBusy(false);
    }
  };

  const handleStartProgress = async () => {
    if (!id) return;
    try {
      const updated = await updateTicketStatus(id, { status: 'IN_PROGRESS' });
      setTicket(updated);
      toast.success('Ticket marked as in progress.');
      load();
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleResolve = async () => {
    if (!id || !resolutionNotes.trim() || !timeSpent) return;
    setBusy(true);
    try {
      const updated = await resolveTicket(id, {
        resolutionNotes: resolutionNotes.trim(),
        timeSpentMinutes: parseInt(timeSpent, 10),
      });
      setTicket(updated);
      toast.success('Ticket resolved.');
      setResolveOpen(false);
      load();
    } catch {
      toast.error('Failed to resolve ticket.');
    } finally {
      setBusy(false);
    }
  };

  const handleEscalate = async () => {
    if (!id || !escalateReason.trim()) return;
    setBusy(true);
    try {
      const updated = await escalateTicket(id, { reason: escalateReason.trim() });
      setTicket(updated);
      toast.success('Ticket escalated to IT Manager.');
      setEscalateOpen(false);
      load();
    } catch {
      toast.error('Failed to escalate ticket.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirm = async () => {
    if (!id) return;
    setBusy(true);
    try {
      const updated = await confirmResolution(id, {
        satisfactionRating: parseInt(rating, 10),
      });
      setTicket(updated);
      toast.success('Thanks for confirming!');
      setConfirmOpen(false);
      load();
    } catch {
      toast.error('Failed to confirm resolution.');
    } finally {
      setBusy(false);
    }
  };

  const handleReopen = async () => {
    if (!id || !reopenReason.trim()) return;
    setBusy(true);
    try {
      const updated = await reopenTicket(id, { reason: reopenReason.trim() });
      setTicket(updated);
      toast.success('Ticket reopened.');
      setReopenOpen(false);
      load();
    } catch {
      toast.error('Failed to reopen ticket.');
    } finally {
      setBusy(false);
    }
  };

  const handleClose = async () => {
    if (!id) return;
    try {
      const updated = await closeTicket(id);
      setTicket(updated);
      toast.success('Ticket closed.');
      load();
    } catch {
      toast.error('Failed to close ticket.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" className="text-brand-600" />
      </div>
    );
  }

  if (!ticket) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500
                   hover:text-gray-700 transition-colors"
      >
        <ArrowLeft size={15} />
        Back
      </button>

      {/* Header card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-mono text-gray-400 mb-1">
              {ticket.referenceNumber}
            </p>
            <h1 className="text-xl font-bold text-gray-900">{ticket.title}</h1>
          </div>
          <div className="flex gap-2 shrink-0">
            <TicketPriorityBadge priority={ticket.priority} />
            <TicketStatusBadge status={ticket.status} />
          </div>
        </div>

        <p className="text-sm text-gray-600 whitespace-pre-wrap mb-5">
          {ticket.description}
        </p>

        {/* Meta grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-sm
                        border-t border-gray-50 pt-4">
          <div className="flex items-center gap-2 text-gray-500">
            <UserIcon size={14} />
            <span>{ticket.submittedBy.fullName}</span>
          </div>
          {ticket.location && (
            <div className="flex items-center gap-2 text-gray-500">
              <MapPin size={14} />
              <span>{ticket.location}</span>
            </div>
          )}
          {ticket.room && (
            <div className="flex items-center gap-2 text-gray-500">
              <DoorOpen size={14} />
              <span>{ticket.room}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-gray-500">
            <Calendar size={14} />
            <span>{formatDateTime(ticket.createdAt)}</span>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-3">
          {TICKET_CATEGORY_LABELS[ticket.category]}
          {ticket.assignedTo && ` · Assigned to ${ticket.assignedTo.fullName}`}
        </p>

        {/* Action bar */}
        <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-gray-50">
          {isManager && ['OPEN', 'ESCALATED'].includes(ticket.status) && (
            <Button size="sm" onClick={openAssignModal}>
              {ticket.status === 'ESCALATED' ? 'Reassign' : 'Assign'} ticket
            </Button>
          )}

          {isAssignee && ticket.status === 'ASSIGNED' && (
            <Button size="sm" onClick={handleStartProgress}>
              Start working
            </Button>
          )}

          {isAssignee && ticket.status === 'IN_PROGRESS' && (
            <>
              <Button size="sm" onClick={() => setResolveOpen(true)}>
                Mark resolved
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setEscalateOpen(true)}>
                <AlertTriangle size={14} />
                Escalate
              </Button>
            </>
          )}

          {isSubmitter && ticket.status === 'RESOLVED' && (
            <>
              <Button size="sm" onClick={() => setConfirmOpen(true)}>
                Confirm resolution
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setReopenOpen(true)}>
                Reopen
              </Button>
            </>
          )}

          {isManager && ticket.status !== 'CLOSED' && (
            <Button size="sm" variant="ghost" onClick={handleClose}>
              Close ticket
            </Button>
          )}
        </div>
      </div>

      {/* Attachments */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Attachments</h3>
        <TicketAttachments
          ticketId={ticket.id}
          attachments={attachments}
          onUploaded={att => setAttachments(prev => [...prev, att])}
        />
      </div>

      {/* Comments */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Comments</h3>
        <TicketCommentThread
          ticketId={ticket.id}
          comments={comments}
          onAdded={c => setComments(prev => [...prev, c])}
        />
      </div>

      {/* Activity */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-5">Activity</h3>
        <TicketActivityTimeline activities={activity} />
      </div>

      {/* ── Modals ── */}

      <Modal open={assignOpen} onClose={() => setAssignOpen(false)} title="Assign Ticket" size="sm">
        <div className="space-y-4">
          <Select
            label="IT Expert"
            placeholder="Select expert"
            options={experts.map(e => ({ value: e.id, label: e.fullName }))}
            value={assigneeId}
            onChange={e => setAssigneeId(e.target.value)}
          />
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => setAssignOpen(false)}>
              Cancel
            </Button>
            <Button fullWidth loading={busy} disabled={!assigneeId} onClick={handleAssign}>
              Assign
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={resolveOpen} onClose={() => setResolveOpen(false)} title="Resolve Ticket" size="sm">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
              Resolution notes <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={resolutionNotes}
              onChange={e => setResolutionNotes(e.target.value)}
              placeholder="Describe how the issue was resolved..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5
                         text-sm focus:outline-none focus:ring-2
                         focus:ring-brand-500 resize-none"
            />
          </div>
          <Input
            label="Time spent (minutes)"
            type="number"
            min={1}
            required
            value={timeSpent}
            onChange={e => setTimeSpent(e.target.value)}
          />
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => setResolveOpen(false)}>
              Cancel
            </Button>
            <Button
              fullWidth loading={busy}
              disabled={!resolutionNotes.trim() || !timeSpent}
              onClick={handleResolve}
            >
              Resolve
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={escalateOpen} onClose={() => setEscalateOpen(false)} title="Escalate Ticket" size="sm">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
              Reason for escalation <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={escalateReason}
              onChange={e => setEscalateReason(e.target.value)}
              placeholder="Why does this need to go to the IT Manager?"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5
                         text-sm focus:outline-none focus:ring-2
                         focus:ring-brand-500 resize-none"
            />
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => setEscalateOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger" fullWidth loading={busy}
              disabled={!escalateReason.trim()}
              onClick={handleEscalate}
            >
              Escalate
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Confirm Resolution" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Was your issue resolved to your satisfaction?
          </p>
          <Select
            label="Satisfaction rating"
            options={[
              { value: '5', label: '5 — Very satisfied' },
              { value: '4', label: '4 — Satisfied' },
              { value: '3', label: '3 — Neutral' },
              { value: '2', label: '2 — Dissatisfied' },
              { value: '1', label: '1 — Very dissatisfied' },
            ]}
            value={rating}
            onChange={e => setRating(e.target.value)}
          />
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button fullWidth loading={busy} onClick={handleConfirm}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={reopenOpen} onClose={() => setReopenOpen(false)} title="Reopen Ticket" size="sm">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
              Why are you reopening this ticket? <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={reopenReason}
              onChange={e => setReopenReason(e.target.value)}
              placeholder="The issue has reoccurred..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5
                         text-sm focus:outline-none focus:ring-2
                         focus:ring-brand-500 resize-none"
            />
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => setReopenOpen(false)}>
              Cancel
            </Button>
            <Button
              fullWidth loading={busy}
              disabled={!reopenReason.trim()}
              onClick={handleReopen}
            >
              Reopen
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}