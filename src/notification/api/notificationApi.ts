import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  ApiResponse, PagedResponse,
  Notification, NotificationPreference, UpdateNotificationPreferenceRequest,
} from '@/global/types';

export interface NotificationPageResult {
  notifications: PagedResponse<Notification>;
  unreadCount:   number;
}

export interface GetNotificationsParams {
  unreadOnly?: boolean;
  page?:       number;
  size?:       number;
}

export const getNotifications = async (
  params: GetNotificationsParams = {}
): Promise<NotificationPageResult> => {
  const res = await axiosInstance.get<ApiResponse<NotificationPageResult>>(
    ENDPOINTS.NOTIFICATIONS.BASE, { params }
  );
  return res.data.data;
};

export const markRead = async (id: string): Promise<void> => {
  await axiosInstance.put(ENDPOINTS.NOTIFICATIONS.READ(id));
};

export const markAllRead = async (): Promise<void> => {
  await axiosInstance.put(ENDPOINTS.NOTIFICATIONS.READ_ALL);
};

export const deleteNotification = async (id: string): Promise<void> => {
  await axiosInstance.delete(ENDPOINTS.NOTIFICATIONS.BY_ID(id));
};

export const deleteAllNotifications = async (): Promise<void> => {
  await axiosInstance.delete(ENDPOINTS.NOTIFICATIONS.BASE);
};

export const getPreferences = async (): Promise<NotificationPreference> => {
  const res = await axiosInstance.get<ApiResponse<NotificationPreference>>(
    ENDPOINTS.NOTIFICATIONS.PREFERENCES
  );
  return res.data.data;
};

export const updatePreferences = async (
  data: UpdateNotificationPreferenceRequest
): Promise<NotificationPreference> => {
  const res = await axiosInstance.put<ApiResponse<NotificationPreference>>(
    ENDPOINTS.NOTIFICATIONS.PREFERENCES, data
  );
  return res.data.data;
};