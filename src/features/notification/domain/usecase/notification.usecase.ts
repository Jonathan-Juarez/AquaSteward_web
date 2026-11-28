import type { NotificationItem } from '../entities/notification.entity';
import type { NotificationRepository } from '../repositories/notification.repository';

// Casos de uso de notificaciones agrupados por cohesión funcional
export const NotificationUseCases = (repository: NotificationRepository) => ({
  getNotifications: (): Promise<NotificationItem[]> => repository.getNotifications(),
  markAsRead: (notificationId?: string): Promise<void> => repository.markAsRead(notificationId),
  deleteNotification: (id: string): Promise<void> => repository.deleteNotification(id),
  deleteAllNotifications: (): Promise<void> => repository.deleteAllNotifications(),
  registerToken: (fcmToken: string): Promise<void> => repository.registerToken(fcmToken),
  unregisterToken: (fcmToken: string): Promise<void> => repository.unregisterToken(fcmToken),
});

