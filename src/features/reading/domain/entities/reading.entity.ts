// Lectura de sensor para visualización en gráficas y tablas
export interface Reading {
  id?: string;
  timestamp?: string;
  hour?: number;
  day?: number;
  value: number;
}

// Estructura para exportación CSV / Excel
export interface ExportReading {
  timestamp: string;
  value: number;
  unit: string;
  sensorType: string;
  depositName: string;
}

// Resumen general para reportes (/api/reading/:depositId/report-stats)
export interface ReportStats {
  compliance: { sensorType: string; percentage: number; totalReadings: number; inRange: number }[];
  alerts: {
    totalAlerts: number;
    countByType: Record<string, number>;
    alerts: { id?: string; _id?: string; date: string; type: string; description: string; triggerValue?: number | null }[];
  };
}
