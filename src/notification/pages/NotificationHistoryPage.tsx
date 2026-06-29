import { useState, useEffect, useCallback } from 'react';
import { CheckCheck, Trash2 } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { Spinner } from '@/global/components/Spinner';
import { EmptyState } from '@/global/components/EmptyState';
import { Pagination } from '@/global/components/Pagination';
import { toast } from '@/global/components/Toast';
import { NotificationItem } from '../components/NotificationItem';
import {
  getNotifications, markRead, markAllRead, deleteAllNotifications,
} from '../api/notificationApi';
import { useNotificationStore } from '@/global/store/notificationStore';
import type { Notification } from '@/global/types';

export function NotificationHistoryPage() {
  const setUnreadCount = useNotificationStore(s => s.setUnreadCount);
  const [items, setItems]     = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage]       = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [unreadOnly, setUnreadOnly] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNotifications({ page, size: 20, unreadOnly });
      setItems(data.notifications.content);
      setTotalPages(data.notifications.totalPages);
      setUnreadCount(data.unreadCount);
    } catch {
      toast.error('Failed to load notifications.');
    } finally {
      setLoading(false);
    }
  }, [page, unreadOnly, setUnreadCount]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(0); }, [unreadOnly]);

  const handleRead = async (id: string) => {
    try {
      await markRead(id);
      setItems(items.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch {
      toast.error('Failed to mark as read.');
    }
  };

  const handleMarkAll = async () => {
    try {
      await markAllRead();
      setItems(items.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read.');
    } catch {
      toast.error('Failed to mark all as read.');
    }
  };

  const handleClearAll = async () => {
    if (!confirm('Clear all notifications? This cannot be undone.')) return;
    try {
      await deleteAllNotifications();
      setItems([]);
      toast.success('Notifications cleared.');
    } catch {
      toast.error('Failed to clear notifications.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">
            Stay up to date with ticket activity
          </p>
        </div>
        <div className="flex gap-2 self-start sm:self-auto">
          <Button variant="secondary" size="sm" onClick={handleMarkAll}>
            <CheckCheck size={14} />
            Mark all read
          </Button>
          <Button variant="ghost" size="sm" onClick={handleClearAll}>
            <Trash2 size={14} />
            Clear all
          </Button>
        </div>
      </div>

      {/* Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setUnreadOnly(false)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
            ${!unreadOnly ? 'bg-brand-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
        >
          All
        </button>
        <button
          onClick={() => setUnreadOnly(true)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
            ${unreadOnly ? 'bg-brand-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
        >
          Unread
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" className="text-brand-600" />
          </div>
        ) : items.length === 0 ? (
          <EmptyState message="No notifications to show." />
        ) : (
          <div className="divide-y divide-gray-50">
            {items.map(n => (
              <NotificationItem key={n.id} notification={n} onRead={handleRead} />
            ))}
          </div>
        )}
        <div className="px-4 border-t border-gray-50">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}