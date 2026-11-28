import { useCallback, useState } from 'react';
import { ReadingRepositoryImpl } from '../../data/repositories/reading.repository.impl';
import type { Reading, ReportStats } from '../../domain/entities/reading.entity';
import { ReadingUseCases } from '../../domain/usecases/reading.usecase';
import type { ExportReadingsDto, GetReadingsDto, GetReportStatsDto } from '../../data/models/reading.dto';

const readingUseCases = ReadingUseCases(new ReadingRepositoryImpl());

// Hook sencillo para gestionar lecturas y reportes en la UI
export function useReadings() {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [reportStats, setReportStats] = useState<ReportStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getReadings = useCallback(async (dto: GetReadingsDto) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await readingUseCases.getReadings(dto);
      setReadings(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al obtener lecturas');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const exportReadings = useCallback(async (dto: ExportReadingsDto) => {
    setIsLoading(true);
    setError(null);
    try {
      return await readingUseCases.exportReadings(dto);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al exportar lecturas');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getReportStats = useCallback(async (dto: GetReportStatsDto) => {
    setIsLoading(true);
    setError(null);
    try {
      const stats = await readingUseCases.getReportStats(dto);
      setReportStats(stats);
      return stats;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al obtener estadísticas');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { readings, reportStats, isLoading, error, getReadings, exportReadings, getReportStats };
}
