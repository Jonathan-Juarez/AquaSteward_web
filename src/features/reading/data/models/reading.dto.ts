export type SensorFilter = "Dia" | "Semana" | "Mes";

export type SensorTypeCode = "HC-SR04" | "PH-4502C" | "TS300B";

// DTOs para peticiones hacia /api/reading
export interface GetReadingsDto {
  depositId: string;
  sensorType: SensorTypeCode;
  filter: SensorFilter;
}

export interface ExportReadingsDto {
  depositId: string;
  sensorTypes: SensorTypeCode[];
  filter: SensorFilter;
}

export interface GetReportStatsDto {
  depositId: string;
  filter: SensorFilter;
}
