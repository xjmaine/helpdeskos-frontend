import { useEffect, useState, useCallback } from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { Badge } from '@/global/components/Badge';
import { Spinner } from '@/global/components/Spinner';
import { EmptyState } from '@/global/components/EmptyState';
import { Pagination } from '@/global/components/Pagination';
import { toast } from '@/global/components/Toast';
import { EscalationReviewModal } from '../components/EscalationReviewModal';
import { getEscalations, resolveEscalation } from '../api/escalationApi';
import { formatRelative } from '@/global/utils/dateUtils';
import { buildTicketDetailRoute } from '@/global/constants/routes';
import { Link } from 'react-router-dom';
import type { Escalation, EscalationStatus } from '@/global/types';

const STATUS_COLORS: Record<EscalationStatus, string> = {
  OPEN:     'bg-red-100 text-red-700 ring-red-600/20',
  REVIEWED: 'bg-amber-100 text-amber-700 ring-amber-600/20',
  RESOLVED: 'bg-emerald-100 text-emerald-700 ring-emerald-600/20',
};

export function EscalationsPage() {
  const [escalations, setEscalations] = useState<Escalation[]>([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filter, setFilter]     = useState<EscalationStatus | ''>('OPEN');
  const [reviewing, setReviewing] = useState<Escalation | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getEscalations({
        page, size: 15,
        status: filter || undefined,
      });
      setEscalations(data.content);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to load escalations.');
    } finally {
      setLoading(false);
    }
  }, [page, filter]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(0); }, [filter]);

  const handleResolve = async (escalation: Escalation) => {
    try {
      await resolveEscalation(escalation.id);
      toast.success('Escalation resolved.');
      load();
    } catch {
      toast.error('Failed to resolve escalation.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Escalations</h1>
        <p className="text-sm text-gray-500 mt-1">
          Tickets escalated by IT experts requiring your attention
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {(['OPEN', 'REVIEWED', 'RESOLVED', ''] as const).map(s => (
          <button
            key={s || 'all'}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
              ${filter === s
                ? 'bg-brand-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200'}`}
          >
            {s === '' ? 'All' : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" className="text-brand-600" />
        </div>
      ) : escalations.length === 0 ? (
        <EmptyState message="No escalations to review." />
      ) : (
        <>
          <div className="space-y-3">
            {escalations.map(escalation => (
              <div key={escalation.id}
                   className="bg-white rounded-2xl border border-gray-100
                             shadow-sm p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <Link
                      to={buildTicketDetailRoute(escalation.ticket.id)}
                      className="text-xs font-mono text-brand-600 hover:underline"
                    >
                      {escalation.ticket.referenceNumber}
                    </Link>
                    <h3 className="text-sm font-semibold text-gray-900 mt-1">
                      {escalation.ticket.title}
                    </h3>
                  </div>
                  <Badge className={STATUS_COLORS[escalation.status]}>
                    {escalation.status}
                  </Badge>
                </div>

                <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 mb-3">
                  {escalation.reason}
                </p>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">
                    Escalated by <strong className="text-gray-600">
                      {escalation.escalatedBy.fullName}
                    </strong>{' '}
                    · {formatRelative(escalation.createdAt)}
                  </p>

                  {escalation.status === 'OPEN' && (
                    <Button size="sm" onClick={() => setReviewing(escalation)}>
                      Review
                    </Button>
                  )}
                  {escalation.status === 'REVIEWED' && (
                    <Button size="sm" variant="secondary"
                            onClick={() => handleResolve(escalation)}>
                      <CheckCircle size={14} />
                      Mark resolved
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <EscalationReviewModal
        open={!!reviewing}
        onClose={() => setReviewing(null)}
        onDone={load}
        escalation={reviewing}
      />
    </div>
  );
}