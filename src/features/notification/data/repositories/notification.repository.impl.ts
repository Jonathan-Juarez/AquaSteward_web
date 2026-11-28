import type { NotificationItem } from '../../domain/entities/notification.entity';
import type { NotificationRepository } from '../../domain/repositories/notification.repository';
import { NotificationDataSource } from '../sources/notification.datasource';

// Implementación del repositorio de notificaciones con la fuente de datos HTTP
export class NotificationRepositoryImpl implements NotificationRepository {
  getNotifications(): Promise<NotificationItem[]> { return NotificationDataSource.getNotifications(); }
  markAsRead(notificationId?: string): Promise<void> { return NotificationDataSource.markAsRead(notificationId ? { notificationId } : {}); }
  deleteNotification(id: string): Promise<void> { return NotificationDataSource.deleteNotification(id); }
  deleteAllNotifications(): Promise<void> { return NotificationDataSource.deleteAllNotifications(); }
  registerToken(fcmToken: string): Promise<void> { return NotificationDataSource.registerToken({ fcmToken }); }
  unregisterToken(fcmToken: string): Promise<void> { return NotificationDataSource.unregisterToken({ fcmToken }); }
}

