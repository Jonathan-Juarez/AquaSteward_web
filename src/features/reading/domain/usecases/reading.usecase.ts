import type { ExportReading, Reading, ReportStats } from '../entities/reading.entity';
import type { ReadingRepository } from '../repositories/reading.repository';
import type { ExportReadingsDto, GetReadingsDto, GetReportStatsDto } from '../../data/models/reading.dto';

// Casos de uso de lecturas agrupados por cohesión funcional
export const ReadingUseCases = (repository: ReadingRepository) => ({
  getReadings: (dto: GetReadingsDto): Promise<Reading[]> => repository.getReadings(dto),
  exportReadings: (dto: ExportReadingsDto): Promise<ExportReading[]> => repository.exportReadings(dto),
  getReportStats: (dto: GetReportStatsDto): Promise<ReportStats> => repository.getReportStats(dto),
});

