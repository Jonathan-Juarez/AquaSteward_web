// DTOs para solicitudes y respuestas del módulo de notificaciones
export interface RegisterTokenDto { fcmToken: string; }
export interface MarkAsReadDto { notificationId?: string; }

