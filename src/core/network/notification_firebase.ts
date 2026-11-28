// Configuración e inicialización de Firebase Cloud Messaging para web
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, type MessagePayload } from 'firebase/messaging';

// Inicializa Firebase y el servicio de mensajería
const app = initializeApp(JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG));
const messaging = getMessaging(app);

// Obtiene el token FCM del navegador (pide permiso automáticamente)
export const requestFcmToken = () => getToken(messaging, { vapidKey: import.meta.env.VITE_KEY }).catch(() => null);

// Escucha notificaciones entrantes con la pestaña abierta
export const onForegroundMessage = (cb: (p: MessagePayload) => void) => onMessage(messaging, cb);