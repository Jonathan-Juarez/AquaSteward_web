import { useEffect, useState } from 'react';
import { socketService } from '../../../../core/network/socket-client';
import type { Deposit } from '../../domain/entities/deposit.entity';

export interface RealTimeSensorValues {
  level: number;
  ph: number;
  turbidity: number;
  isLive: boolean;
}

const EMPTY_VALUES: RealTimeSensorValues = { level: 0, ph: 0, turbidity: 0, isLive: false };

// Caché en memoria a nivel de módulo para conservar lecturas al cambiar de pantalla
const sensorCache: Record<string, RealTimeSensorValues> = {};
let isCacheListening = false;

function ensureCacheListener() {
  socketService.connect();
  if (isCacheListening) return;
  isCacheListening = true;
  socketService.subscribe((deviceId, parameter, value) => {
    const current = sensorCache[deviceId] || EMPTY_VALUES;
    sensorCache[deviceId] = { ...current, [parameter]: value, isLive: true };
  });
}

const getCached = (id: string, ip: string): RealTimeSensorValues => sensorCache[ip] || sensorCache[id] || EMPTY_VALUES;

// Limpia el caché en memoria y desconecta el socket al cerrar o expirar sesión
export function clearRealTimeCache() {
  Object.keys(sensorCache).forEach((k) => delete sensorCache[k]);
  socketService.disconnect();
}

// Hook reactivo para sincronizar las lecturas en tiempo real de un depósito específico
export function useDepositRealTime(deposit?: Deposit | null): RealTimeSensorValues {
  const depositId = deposit?.id || deposit?._id || '';
  const depositIp = deposit?.ip || '';
  const depositKey = `${depositId}_${depositIp}`;

  const [currentKey, setCurrentKey] = useState(depositKey);
  const [sensors, setSensors] = useState<RealTimeSensorValues>(() => getCached(depositId, depositIp));

  if (currentKey !== depositKey) {
    setCurrentKey(depositKey);
    setSensors(getCached(depositId, depositIp));
  }

  useEffect(() => {
    if (!depositId && !depositIp) return;
    ensureCacheListener();
    if (depositIp) socketService.subscribeTo(depositIp);
    setSensors(getCached(depositId, depositIp));

        return socketService.subscribe((deviceId) => {
          if (deviceId === depositIp || deviceId === depositId) {
            setSensors(getCached(depositId, depositIp));
          }
        });
      }, [depositId, depositIp]);

    return sensors;
  }

// Hook para acceder al mapa global de valores en tiempo real de todos los depósitos
export function useRealTimeData() {
    const [realTimeData, setRealTimeData] = useState<Record<string, RealTimeSensorValues>>(() => ({ ...sensorCache }));

    useEffect(() => {
      ensureCacheListener();
      setRealTimeData({ ...sensorCache });
      return socketService.subscribe(() => setRealTimeData({ ...sensorCache }));
    }, []);

    return realTimeData;
  }
