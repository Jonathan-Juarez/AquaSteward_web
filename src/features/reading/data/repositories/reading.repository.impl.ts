import type { ExportReading, Reading, ReportStats } from '../../domain/entities/reading.entity';
import type { ReadingRepository } from '../../domain/repositories/reading.repository';
import type { ExportReadingsDto, GetReadingsDto, GetReportStatsDto } from '../models/reading.dto';
import { ReadingDataSource } from '../sources/reading.datasource';

// Implementación del repositorio de lecturas conectando la fuente de datos con el dominio
export class ReadingRepositoryImpl implements ReadingRepository {
  getReadings(dto: GetReadingsDto): Promise<Reading[]> { return ReadingDataSource.getReadings(dto) }
  exportReadings(dto: ExportReadingsDto): Promise<ExportReading[]> { return ReadingDataSource.exportReadings(dto) }
  getReportStats(dto: GetReportStatsDto): Promise<ReportStats> { return ReadingDataSource.getReportStats(dto) }
}
