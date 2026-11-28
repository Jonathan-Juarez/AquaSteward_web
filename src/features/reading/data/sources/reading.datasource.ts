import { apiClient } from '../../../../core/network/api_client';
import type { ExportReading, Reading, ReportStats } from '../../domain/entities/reading.entity';
import type { ExportReadingsDto, GetReadingsDto, GetReportStatsDto } from '../models/reading.dto';

// Fuente de datos de red para lecturas y reportes (/api/reading)
export const ReadingDataSource = {
  // Petición HTTP GET /api/reading/:depositId/sensor/:sensorType?filter=Dia|Semana|Mes
    getReadings: ({ depositId, sensorType, filter }: GetReadingsDto): Promise<Reading[]> =>
apiClient.get<Reading[]>(`/api/reading/${depositId}/sensor/${sensorType}?filter=${filter}`),

  // Petición HTTP GET /api/reading/:depositId/export?sensors=...&filter=Dia|Semana|Mes
    exportReadings: ({ depositId, sensorTypes, filter }: ExportReadingsDto): Promise<ExportReading[]> =>
      apiClient.get<ExportReading[]>(`/api/reading/${depositId}/export?sensors=${sensorTypes.join(',')}&filter=${filter}`),

      // Petición HTTP GET /api/reading/:depositId/report-stats?filter=Dia|Semana|Mes
        getReportStats: ({ depositId, filter }: GetReportStatsDto): Promise<ReportStats> =>
          apiClient.get<ReportStats>(`/api/reading/${depositId}/report-stats?filter=${filter}`),
};
