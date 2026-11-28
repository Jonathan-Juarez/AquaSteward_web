// Entidades puras del dominio de notificaciones
export type NotificationState = 'activa' | 'inactiva';

export interface ReadingTrigger {
  value: number;
  date?: string | Date;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type?: string;
  date: string | Date;
  state: NotificationState;
  deposit_id?: string | null;
  reading_trigger?: ReadingTrigger;
}

