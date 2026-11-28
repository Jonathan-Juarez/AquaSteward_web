import type { ExportReading, Reading, ReportStats } from '../entities/reading.entity';
import type { ExportReadingsDto, GetReadingsDto, GetReportStatsDto } from '../../data/models/reading.dto';

// Contrato formal de operaciones de lecturas en la capa de dominio
export interface ReadingRepository {
  getReadings(dto: GetReadingsDto): Promise<Reading[]>;
  exportReadings(dto: ExportReadingsDto): Promise<ExportReading[]>;
  getReportStats(dto: GetReportStatsDto): Promise<ReportStats>;
}
