import { useEffect, useRef } from 'react';
import { Client, IFrame } from '@stomp/stompjs';
import { getAccessToken } from '../utils/tokenUtils';
import { useNotificationStore } from '../store/notificationStore';
import type { Notification } from '../types';

export const useWebSocket = (userId: string | undefined): void => {
  const prependNotification = useNotificationStore(
    (s) => s.prependNotification
  );
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    if (!userId) return;

    const client = new Client({
      brokerURL: import.meta.env.VITE_WS_URL as string,
      beforeConnect: () => {
        client.connectHeaders = {
          Authorization: `Bearer ${getAccessToken() ?? ''}`,
        };
      },
      reconnectDelay: 5000,
      onConnect: (_frame: IFrame) => {
        client.subscribe('/user/queue/notifications', (message) => {
          const notification = JSON.parse(message.body) as Notification;
          prependNotification(notification);
        });
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [userId]);
};