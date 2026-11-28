import type { NotificationItem } from '../entities/notification.entity';

// Contrato de repositorio de notificaciones en la capa de dominio
export interface NotificationRepository {
  getNotifications(): Promise<NotificationItem[]>;
  markAsRead(notificationId?: string): Promise<void>;
  deleteNotification(id: string): Promise<void>;
  deleteAllNotifications(): Promise<void>;
  registerToken(fcmToken: string): Promise<void>;
  unregisterToken(fcmToken: string): Promise<void>;
}

