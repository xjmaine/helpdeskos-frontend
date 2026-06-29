import { Badge } from '@/global/components/Badge';
import { TICKET_PRIORITY_LABELS, TICKET_PRIORITY_COLORS } from '@/global/constants/ticketEnums';
import type { TicketPriority } from '@/global/types';

interface Props {
  priority: TicketPriority;
}

export function TicketPriorityBadge({ priority }: Props) {
  return (
    <Badge className={TICKET_PRIORITY_COLORS[priority]}>
      {TICKET_PRIORITY_LABELS[priority]}
    </Badge>
  );
}