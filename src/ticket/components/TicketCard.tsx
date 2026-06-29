import { Link } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import { TicketStatusBadge } from './TicketStatusBadge';
import { TicketPriorityBadge } from './TicketPriorityBadge';
import { getInitials } from '@/global/utils/formatUtils';
import { formatRelative } from '@/global/utils/dateUtils';
import { TICKET_CATEGORY_LABELS } from '@/global/constants/ticketEnums';
import { buildTicketDetailRoute } from '@/global/constants/routes';
import type { TicketSummary } from '@/global/types';

interface Props {
  ticket: TicketSummary;
}

export function TicketCard({ ticket }: Props) {
  return (
    <Link
      to={buildTicketDetailRoute(ticket.id)}
      className="block bg-white rounded-2xl border border-gray-100 p-5
                 hover:border-gray-200 hover:shadow-md transition-all duration-200"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <p className="text-xs font-mono text-gray-400 mb-1">
            {ticket.referenceNumber}
          </p>
          <h3 className="text-sm font-semibold text-gray-900 truncate">
            {ticket.title}
          </h3>
        </div>
        <div className="flex gap-2 shrink-0">
          <TicketPriorityBadge priority={ticket.priority} />
        </div>
      </div>

      {/* Tags */}
      <div className="flex items-center gap-2 mb-4">
        <TicketStatusBadge status={ticket.status} />
        <span className="text-xs text-gray-400">
          {TICKET_CATEGORY_LABELS[ticket.category]}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-gray-400
                      pt-3 border-t border-gray-50">
        <div className="flex items-center gap-3">
          {ticket.location && (
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {ticket.location}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {formatRelative(ticket.createdAt)}
          </span>
        </div>

        {ticket.assignedTo && (
          <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center
                          justify-center text-brand-700 text-[10px] font-bold
                          overflow-hidden shrink-0"
               title={ticket.assignedTo.fullName}>
            {ticket.assignedTo.avatarUrl
              ? <img src={ticket.assignedTo.avatarUrl} alt=""
                     className="w-full h-full object-cover" />
              : getInitials(ticket.assignedTo.fullName)}
          </div>
        )}
      </div>
    </Link>
  );
}