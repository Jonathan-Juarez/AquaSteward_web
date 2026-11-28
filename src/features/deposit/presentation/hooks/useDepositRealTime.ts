import { useEffect, useState } from 'react';
import { socketService } from '../../../../core/network/socket-client';
import type { Deposit } from '../../domain/entities/deposit.entity';

export interface RealTimeSensorValues {
  level: number;
  ph: number;
  turbidity: number;
  isLive: boolean;
}

// Hook reactivo para sincronizar las lecturas en tiempo real de un depósito específico
export function useDepositRealTime(deposit?: Deposit | null): RealTimeSensorValues {
  const depositId = deposit?.id || deposit?._id || '';
  const depositIp = deposit?.ip || '';
  const depositKey = `${depositId}_${depositIp}`;

  const [currentKey, setCurrentKey] = useState(depositKey);
  const [sensors, setSensors] = useState<RealTimeSensorValues>({
    level: 0,
    ph: 0,
    turbidity: 0,
    isLive: false,
  });

  // Limpia los valores en tiempo real inmediatamente al cambiar de depósito
  if (currentKey !== depositKey) {
    setCurrentKey(depositKey);
    setSensors({ level: 0, ph: 0, turbidity: 0, isLive: false });
  }

  useEffect(() => {
    if (!depositId && !depositIp) return;

    socketService.connect();
    if (depositIp) socketService.subscribeTo(depositIp);

    const unsubscribe = socketService.subscribe((deviceId, parameter, value) => {
      const match = deviceId === depositIp || deviceId === depositId;

      if (match) {
        setSensors((prev) => ({
          ...prev,
          [parameter]: value,
          isLive: true,
        }));
      }
    });

    return () => {
      unsubscribe();
    };
  }, [depositId, depositIp]);

  return sensors;
}

// Hook para acceder al mapa global de valores en tiempo real de todos los depósitos
export function useRealTimeData() {
  const [realTimeData, setRealTimeData] = useState<Record<string, RealTimeSensorValues>>({});

  useEffect(() => {
    socketService.connect();

    const unsubscribe = socketService.subscribe((deviceId, parameter, value) => {
      setRealTimeData((prev) => {
        const current = prev[deviceId] || { level: 0, ph: 0, turbidity: 0, isLive: false };
        return {
          ...prev,
          [deviceId]: {
            ...current,
            [parameter]: value,
            isLive: true,
          },
        };
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return realTimeData;
}
