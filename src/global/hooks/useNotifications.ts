import { useEffect, useState } from 'react';
import { useNotificationStore } from '../store/notificationStore';
import { getNotifications } from '../../notification/api/notificationApi';
import { handleApiError } from '../utils/errorUtils';

interface UseNotificationsResult {
  loading: boolean;
  error: string | null;
}

export const useNotifications = (): UseNotificationsResult => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { setNotifications, setUnreadCount } = useNotificationStore();

  useEffect(() => {
    let cancelled = false;

    getNotifications({ page: 0, size: 10 })
      .then((data) => {
        if (cancelled) return;
        setNotifications(data.notifications.content);
        setUnreadCount(data.unreadCount);
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        const appError = handleApiError(err, 'Failed to load notifications');
        setError(appError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { loading, error };
};