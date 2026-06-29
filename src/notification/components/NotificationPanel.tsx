import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCheck, Settings } from 'lucide-react';
import { Spinner } from '@/global/components/Spinner';
import { EmptyState } from '@/global/components/EmptyState';
import { useNotificationStore } from '@/global/store/notificationStore';
import { NotificationItem } from './NotificationItem';
import { getNotifications, markRead, markAllRead } from '../api/notificationApi';
import { ROUTES } from '@/global/constants/routes';
import { toast } from '@/global/components/Toast';

interface Props {
  open:    boolean;
  onClose: () => void;
}

export function NotificationPanel({ open, onClose }: Props) {
  const { notifications, unreadCount, setNotifications, setUnreadCount, markAllRead: markAllReadStore } =
    useNotificationStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    getNotifications({ page: 0, size: 15 })
      .then(data => {
        setNotifications(data.notifications.content);
        setUnreadCount(data.unreadCount);
      })
      .catch(() => toast.error('Failed to load notifications.'))
      .finally(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  const handleRead = async (id: string) => {
    try {
      await markRead(id);
      setNotifications(
        notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
      );
      setUnreadCount(Math.max(0, unreadCount - 1));
    } catch {
      toast.error('Failed to mark as read.');
    }
  };

  const handleMarkAll = async () => {
    try {
      await markAllRead();
      markAllReadStore();
    } catch {
      toast.error('Failed to mark all as read.');
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed md:absolute right-0 md:top-12 z-50
                      left-4 md:left-auto top-20 md:top-auto
                      w-auto md:w-96 max-h-[calc(100vh-6rem)] md:max-h-[32rem]
                      bg-white rounded-2xl shadow-2xl border border-gray-100
                      flex flex-col overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5
                        border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-900">
            Notifications {unreadCount > 0 && `(${unreadCount})`}
          </h3>
          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAll}
                className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600
                           hover:bg-brand-50 transition-colors"
                title="Mark all as read"
              >
                <CheckCheck size={15} />
              </button>
            )}
            <Link
              to={ROUTES.NOTIFICATION_PREFERENCES}
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600
                         hover:bg-gray-100 transition-colors"
              title="Preferences"
            >
              <Settings size={15} />
            </Link>
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {loading ? (
            <div className="flex justify-center py-12">
              <Spinner size="md" className="text-brand-600" />
            </div>
          ) : notifications.length === 0 ? (
            <EmptyState message="You're all caught up!" />
          ) : (
            notifications.map(n => (
              <NotificationItem key={n.id} notification={n} onRead={handleRead} />
            ))
          )}
        </div>

        {/* Footer */}
        <Link
          to={ROUTES.NOTIFICATIONS}
          onClick={onClose}
          className="text-center text-sm font-medium text-brand-600
                     hover:text-brand-700 py-3 border-t border-gray-100
                     transition-colors"
        >
          View all notifications
        </Link>
      </div>
    </>
  );
}