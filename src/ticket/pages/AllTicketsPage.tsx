import { useState, useEffect, useCallback } from 'react';
import { Spinner } from '@/global/components/Spinner';
import { EmptyState } from '@/global/components/EmptyState';
import { Pagination } from '@/global/components/Pagination';
import { toast } from '@/global/components/Toast';
import { TicketCard } from '../components/TicketCard';
import { TicketFilters } from '../components/TicketFilters';
import { getAllTickets } from '../api/ticketApi';
import type { TicketSummary, TicketStatus, TicketCategory, TicketPriority } from '@/global/types';

export function AllTicketsPage() {
  const [tickets, setTickets]   = useState<TicketSummary[]>([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [status, setStatus]     = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [search, setSearch]     = useState('');
  const [searchInput, setSearchInput] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllTickets({
        page, size: 12,
        status:   (status as TicketStatus) || undefined,
        category: (category as TicketCategory) || undefined,
        priority: (priority as TicketPriority) || undefined,
        search:   search || undefined,
      });
      setTickets(data.content);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to load tickets.');
    } finally {
      setLoading(false);
    }
  }, [page, status, category, priority, search]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(0); }, [status, category, priority, search]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">All Tickets</h1>
        <p className="text-sm text-gray-500 mt-1">
          Organization-wide ticket overview
        </p>
      </div>

      <TicketFilters
        search={searchInput}
        status={status}
        category={category}
        priority={priority}
        onSearchChange={setSearchInput}
        onStatusChange={setStatus}
        onCategoryChange={setCategory}
        onPriorityChange={setPriority}
        onSearchSubmit={handleSearchSubmit}
      />

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" className="text-brand-600" />
        </div>
      ) : tickets.length === 0 ? (
        <EmptyState message="No tickets match your filters." />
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