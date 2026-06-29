import { Search } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Select } from '@/global/components/Select';
import {
  TICKET_STATUS_LABELS, TICKET_CATEGORY_LABELS, TICKET_PRIORITY_LABELS,
} from '@/global/constants/ticketEnums';

interface Props {
  search:        string;
  status:        string;
  category:      string;
  priority:      string;
  onSearchChange:   (v: string) => void;
  onStatusChange:   (v: string) => void;
  onCategoryChange: (v: string) => void;
  onPriorityChange: (v: string) => void;
  onSearchSubmit:   (e: React.FormEvent) => void;
}

export function TicketFilters({
  search, status, category, priority,
  onSearchChange, onStatusChange, onCategoryChange, onPriorityChange,
  onSearchSubmit,
}: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <form onSubmit={onSearchSubmit} className="flex-1 min-w-full sm:min-w-48 lg:min-w-64">
          <Input
            placeholder="Search by title or reference..."
            leftIcon={Search}
            value={search}
            onChange={e => onSearchChange(e.target.value)}
          />
        </form>

        <Select
          options={[
            { value: '', label: 'All statuses' },
            ...Object.entries(TICKET_STATUS_LABELS).map(([value, label]) => ({ value, label })),
          ]}
          value={status}
          onChange={e => onStatusChange(e.target.value)}
          className="w-full sm:w-auto"
        />

        <Select
          options={[
            { value: '', label: 'All categories' },
            ...Object.entries(TICKET_CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
          ]}
          value={category}
          onChange={e => onCategoryChange(e.target.value)}
          className="w-full sm:w-auto"
        />

        <Select
          options={[
            { value: '', label: 'All priorities' },
            ...Object.entries(TICKET_PRIORITY_LABELS).map(([value, label]) => ({ value, label })),
          ]}
          value={priority}
          onChange={e => onPriorityChange(e.target.value)}
          className="w-full sm:w-auto"
        />
      </div>
    </div>
  );
}