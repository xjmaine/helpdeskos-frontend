import { Badge } from '@/global/components/Badge';
import { TICKET_STATUS_LABELS, TICKET_STATUS_COLORS } from '@/global/constants/ticketEnums';
import type { TicketStatus } from '@/global/types';

interface Props {
  status: TicketStatus;
}

export function TicketStatusBadge({ status }: Props) {
  return (
    <Badge className={TICKET_STATUS_COLORS[status]}>
      {TICKET_STATUS_LABELS[status]}
    </Badge>
  );
}