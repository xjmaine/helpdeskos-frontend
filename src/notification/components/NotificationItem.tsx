import {
  Ticket, UserCheck, AlertTriangle, CheckCircle,
  RotateCcw, XCircle, MessageSquare, Shield, Key, Monitor, Mail,
} from 'lucide-react';
import { formatRelative } from '@/global/utils/dateUtils';
import { buildTicketDetailRoute } from '@/global/constants/routes';
import { useNavigate } from 'react-router-dom';
import type { Notification, NotificationType } from '@/global/types';

interface Props {
  notification: Notification;
  onRead:       (id: string) => void;
}

const ICONS: Record<NotificationType, React.ReactNode> = {
  TICKET_SUBMITTED:        <Ticket size={16} />,
  TICKET_ASSIGNED:         <UserCheck size={16} />,
  TICKET_IN_PROGRESS:      <Ticket size={16} />,
  TICKET_RESOLVED:         <CheckCircle size={16} />,
  TICKET_ESCALATED:        <AlertTriangle size={16} />,
  TICKET_REOPENED:         <RotateCcw size={16} />,
  TICKET_CLOSED:           <XCircle size={16} />,
  TICKET_COMMENTED:        <MessageSquare size={16} />,
  ACCOUNT_SUSPENDED:       <Shield size={16} />,
  ACCOUNT_ACTIVATED:       <Shield size={16} />,
  ROLE_CHANGED:            <Shield size={16} />,
  PASSWORD_CHANGED:        <Key size={16} />,
  PASSWORD_RESET_REQUESTED:<Key size={16} />,
  LOGIN_NEW_DEVICE:        <Monitor size={16} />,
  INVITATION_SENT:         <Mail size={16} />,
};

const COLORS: Record<NotificationType, string> = {
  TICKET_SUBMITTED:        'bg-blue-100 text-blue-600',
  TICKET_ASSIGNED:         'bg-indigo-100 text-indigo-600',
  TICKET_IN_PROGRESS:      'bg-amber-100 text-amber-600',
  TICKET_RESOLVED:         'bg-emerald-100 text-emerald-600',
  TICKET_ESCALATED:        'bg-red-100 text-red-600',
  TICKET_REOPENED:         'bg-orange-100 text-orange-600',
  TICKET_CLOSED:           'bg-gray-100 text-gray-600',
  TICKET_COMMENTED:        'bg-gray-100 text-gray-600',
  ACCOUNT_SUSPENDED:       'bg-red-100 text-red-600',
  ACCOUNT_ACTIVATED:       'bg-emerald-100 text-emerald-600',
  ROLE_CHANGED:            'bg-violet-100 text-violet-600',
  PASSWORD_CHANGED:        'bg-gray-100 text-gray-600',
  PASSWORD_RESET_REQUESTED:'bg-amber-100 text-amber-600',
  LOGIN_NEW_DEVICE:        'bg-blue-100 text-blue-600',
  INVITATION_SENT:         'bg-violet-100 text-violet-600',
};

export function NotificationItem({ notification, onRead }: Props) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!notification.isRead) onRead(notification.id);
    if (notification.referenceType === 'TICKET' && notification.referenceId) {
      navigate(buildTicketDetailRoute(notification.referenceId));
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full flex items-start gap-3 px-4 py-3.5 text-left
                 transition-colors duration-150 hover:bg-gray-50
                 ${!notification.isRead ? 'bg-brand-50/40' : ''}`}
    >
      <div className={`w-9 h-9 rounded-full flex items-center justify-center
                       shrink-0 ${COLORS[notification.type]}`}>
        {ICONS[notification.type]}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm ${!notification.isRead
            ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
            {notification.title}
          </p>
          {!notification.isRead && (
            <span className="w-2 h-2 rounded-full bg-brand-600 shrink-0 mt-1.5" />
          )}
        </div>
        <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">
          {notification.message}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {formatRelative(notification.createdAt)}
        </p>
      </div>
    </button>
  );
}