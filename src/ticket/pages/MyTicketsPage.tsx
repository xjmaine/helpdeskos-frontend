import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { Spinner } from '@/global/components/Spinner';
import { EmptyState } from '@/global/components/EmptyState';
import { Pagination } from '@/global/components/Pagination';
import { toast } from '@/global/components/Toast';
import { TicketCard } from '../components/TicketCard';
import { TicketFilters } from '../components/TicketFilters';
import { getMyTickets } from '../api/ticketApi';
import { ROUTES } from '@/global/constants/routes';
import type { TicketSummary, TicketStatus } from '@/global/types';

export function MyTicketsPage() {
  const [tickets, setTickets]   = useState<TicketSummary[]>([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [status, setStatus]     = useState('');
  const [search, setSearch]     = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMyTickets({
        page, size: 12,
        status: (status as TicketStatus) || undefined,
      });
      setTickets(data.content);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to load tickets.');
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(0); }, [status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">My Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track the status of issues you've submitted
          </p>
        </div>
        <Link to={ROUTES.SUBMIT_TICKET} className="self-start sm:self-auto">
          <Button size="sm" className="sm:size-md">
            <Plus size={16} />
            New ticket
          </Button>
        </Link>
      </div>

      <TicketFilters
        search={search}
        status={status}
        category=""
        priority=""
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onCategoryChange={() => {}}
        onPriorityChange={() => {}}
        onSearchSubmit={e => e.preventDefault()}
      />

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" className="text-brand-600" />
        </div>
      ) : tickets.length === 0 ? (
        <EmptyState
          message="You haven't submitted any tickets yet."
          action={
            <Link to={ROUTES.SUBMIT_TICKET}>
              <Button size="sm">Submit your first ticket</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}