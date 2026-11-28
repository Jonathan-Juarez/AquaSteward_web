import { apiClient } from '../../../../core/network/api_client';
import type { NotificationItem } from '../../domain/entities/notification.entity';
import type { RegisterTokenDto, MarkAsReadDto } from '../models/notification.dto';

// Fuente de datos de red para notificaciones (/api/notifications)
export const NotificationDataSource = {
  getNotifications: (): Promise<NotificationItem[]> => apiClient.get<NotificationItem[]>('/api/notifications/getNotifications'),
  markAsRead: (dto?: MarkAsReadDto): Promise<void> => apiClient.put<void>('/api/notifications/markAsRead', dto || {}),
  deleteNotification: (id: string): Promise<void> => apiClient.delete<void>(`/api/notifications/deleteNotification/${id}`),
  deleteAllNotifications: (): Promise<void> => apiClient.delete<void>('/api/notifications/deleteAllNotifications'),
  registerToken: (dto: RegisterTokenDto): Promise<void> => apiClient.post<void>('/api/notifications/register', dto),
  unregisterToken: (dto: RegisterTokenDto): Promise<void> => apiClient.post<void>('/api/notifications/unregister', dto),
};

