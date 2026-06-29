import {
  PlusCircle, UserPlus, RefreshCw, Edit3, MessageSquare,
  AlertTriangle, CheckCircle, XCircle, RotateCcw, Paperclip, HelpCircle,
} from 'lucide-react';
import { formatDateTime } from '@/global/utils/dateUtils';
import type { TicketActivity, ActivityAction } from '@/global/types';

interface Props {
  activities: TicketActivity[];
}

const ICONS: Record<ActivityAction, React.ReactNode> = {
  CREATED:                 <PlusCircle size={14} />,
  ASSIGNED:                <UserPlus size={14} />,
  REASSIGNED:              <RefreshCw size={14} />,
  STATUS_CHANGED:          <Edit3 size={14} />,
  COMMENTED:               <MessageSquare size={14} />,
  ESCALATED:               <AlertTriangle size={14} />,
  RESOLVED:                <CheckCircle size={14} />,
  CLOSED:                  <XCircle size={14} />,
  REOPENED:                <RotateCcw size={14} />,
  ATTACHMENT_ADDED:        <Paperclip size={14} />,
  PENDING_INFO_REQUESTED:  <HelpCircle size={14} />,
};

const COLORS: Record<ActivityAction, string> = {
  CREATED:                 'bg-blue-100 text-blue-600',
  ASSIGNED:                'bg-indigo-100 text-indigo-600',
  REASSIGNED:              'bg-indigo-100 text-indigo-600',
  STATUS_CHANGED:          'bg-gray-100 text-gray-600',
  COMMENTED:               'bg-gray-100 text-gray-600',
  ESCALATED:               'bg-red-100 text-red-600',
  RESOLVED:                'bg-emerald-100 text-emerald-600',
  CLOSED:                  'bg-gray-100 text-gray-600',
  REOPENED:                'bg-orange-100 text-orange-600',
  ATTACHMENT_ADDED:        'bg-purple-100 text-purple-600',
  PENDING_INFO_REQUESTED:  'bg-amber-100 text-amber-600',
};

function describeAction(activity: TicketActivity): string {
  const actor = activity.actor.fullName;
  switch (activity.action) {
    case 'CREATED':          return `${actor} created this ticket`;
    case 'ASSIGNED':         return `${actor} assigned this ticket to ${activity.newValue}`;
    case 'REASSIGNED':       return `${actor} reassigned this ticket to ${activity.newValue}`;
    case 'STATUS_CHANGED':   return `${actor} changed status from ${activity.oldValue} to ${activity.newValue}`;
    case 'COMMENTED':        return `${actor} added a comment`;
    case 'ESCALATED':        return `${actor} escalated this ticket`;
    case 'RESOLVED':         return `${actor} marked this ticket as resolved`;
    case 'CLOSED':           return `${actor} closed this ticket`;
    case 'REOPENED':         return `${actor} reopened this ticket`;
    case 'ATTACHMENT_ADDED': return `${actor} added an attachment`;
    default:                 return `${actor} updated this ticket`;
  }
}

export function TicketActivityTimeline({ activities }: Props) {
  if (activities.length === 0) {
    return <p className="text-sm text-gray-400 text-center py-6">No activity yet.</p>;
  }

  return (
    <div className="relative">
      <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gray-100" />
      <ul className="space-y-5">
        {activities.map(activity => (
          <li key={activity.id} className="flex gap-3 relative">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center
                            shrink-0 z-10 ${COLORS[activity.action]}`}>
              {ICONS[activity.action]}
            </div>
            <div className="flex-1 min-w-0 pt-1">
              <p className="text-sm text-gray-700">
                {describeAction(activity)}
              </p>
              {activity.note && (
                <p className="text-xs text-gray-500 mt-1 bg-gray-50 rounded-lg
                              px-3 py-2">
                  {activity.note}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-1">
                {formatDateTime(activity.createdAt)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}