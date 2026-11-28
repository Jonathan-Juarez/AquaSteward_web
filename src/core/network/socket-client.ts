import { io, type Socket } from 'socket.io-client';

export const SOCKET_URL: string =
    import.meta.env.VITE_API_URL ||
    (typeof window !== 'undefined' ? window.location.origin : '');

export type SensorParameter = 'level' | 'ph' | 'turbidity';

export type SensorDataCallback = (
    deviceId: string,
    parameter: SensorParameter,
    value: number
) => void;

// Servicio centralizado de WebSocket con Socket.IO para recepción de sensores en tiempo real
class SocketService {
    private socket: Socket | null = null;
    private listeners: Set<SensorDataCallback> = new Set();

    // Conecta al backend mediante Socket.IO solo cuando se solicita (ej. al entrar a la vista)
    public connect(): void {
        if (this.socket?.connected) return;

        if (!this.socket) {
            this.socket = io(SOCKET_URL, {
                transports: ['websocket', 'polling'],
                autoConnect: false,
            });

            this.setupListeners();
        }

        this.socket.connect();
    }

    // Configura los eventos emitidos por el backend
    private setupListeners(): void {
        if (!this.socket) return;

        this.socket.on('connect', () => {
            // Conexión exitosa con el servidor Socket.IO
        });

        this.socket.on('disconnect', () => {
            // Desconectado del servidor Socket.IO
        });

        this.socket.on('error', (error) => {
            console.error('Socket.IO error:', error);
        });

        this.listenSensor('deposit_level_update', 'litros', 'level');
        this.listenSensor('deposit_ph_update', 'ph', 'ph');
        this.listenSensor('deposit_turbidity_update', 'ntu', 'turbidity');
    }

    // Escucha un evento de sensor y extrae el identificador del dispositivo y su valor
    private listenSensor(event: string, key: string, parameter: SensorParameter): void {
        this.socket?.on(event, (data: Record<string, unknown>) => {
            if (!data) return;
            const deviceId = (data.device_id ?? data.ip) as string | undefined;
            const rawValue = data[key];
            const value = typeof rawValue === 'number' ? rawValue : Number(rawValue);

            if (deviceId && !Number.isNaN(value)) {
                this.notify(deviceId, parameter, value);
            }
        });
    }

    // Permite a los componentes y hooks de React suscribirse a los datos recibidos
    public subscribe(callback: SensorDataCallback): () => void {
        this.listeners.add(callback);
        return () => {
            this.listeners.delete(callback);
        };
    }

    // Notifica a los escuchadores registrados
    private notify(deviceId: string, parameter: SensorParameter, value: number): void {
        this.listeners.forEach((callback) => callback(deviceId, parameter, value));
    }

    // Se une a una sala de socket por IP en caso de tener varios kits
    public subscribeTo(ip: string): void {
        this.socket?.emit('subscribe_to_ip', { ip });
    }

    // Desconecta el cliente socket
    public disconnect(): void {
        this.socket?.disconnect();
    }
}

export const socketService = new SocketService();