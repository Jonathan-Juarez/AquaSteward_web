import type { TabItem } from '../../../../core/components/tab-bar-format';
import type { SensorFilter, SensorTypeCode } from '../../../reading/data/models/reading.dto';

export type { SensorFilter, SensorTypeCode };

export const METRIC_TABS: TabItem[] = [
  { id: "HC-SR04", label: "Nivel" },
  { id: "PH-4502C", label: "pH" },
  { id: "TS300B", label: "Turbidez" },
];

export const PERIOD_TABS: TabItem[] = [
  { id: "Dia", label: "Día" },
  { id: "Semana", label: "Semana" },
  { id: "Mes", label: "Mes" },
];

export const SENSOR_COLORS: Record<SensorTypeCode, string> = {
  "HC-SR04": "#4A90E2",
  "PH-4502C": "#A66DD4",
  "TS300B": "#00B8D4",
};

export const SENSOR_UNITS: Record<SensorTypeCode, string> = {
  "HC-SR04": "%",
  "PH-4502C": "pH",
  "TS300B": "NTU",
};

export const SENSOR_LABELS: Record<SensorTypeCode, string> = {
  "HC-SR04": "Nivel de agua",
  "PH-4502C": "pH",
  "TS300B": "Turbidez",
};

// Campos físicos del formulario de configuración del depósito
export const DEPOSIT_FIELDS = [
  { key: 'name', label: 'Nombre del depósito', type: 'text' },
  { key: 'capacity', label: 'Capacidad (L)', type: 'number' },
  { key: 'installation_height', label: 'Altura del depósito (cm)', type: 'number' },
  { key: 'fill_gap', label: 'Espacio entre sensor y depósito lleno (cm)', type: 'number' },
] as const;

// Parámetros por sensor para umbrales: etiqueta, rango permitido, paso y valores por defecto
export const SENSOR_RANGES: Record<SensorTypeCode, { name: string; unit: string; min: number; max: number; step: number; defaultMin: number; defaultMax: number }> = {
  'HC-SR04': { name: 'Nivel', unit: '%', min: 0, max: 100, step: 1, defaultMin: 10, defaultMax: 90 },
  'PH-4502C': { name: 'pH', unit: 'pH', min: 0, max: 14, step: 0.1, defaultMin: 6.5, defaultMax: 8.5 },
  'TS300B': { name: 'Turbidez', unit: 'NTU', min: 0, max: 3000, step: 1, defaultMin: 0, defaultMax: 5 },
};

// Pestañas de filtrado para la pantalla de detalle de depósito
export const DEPOSIT_DETAIL_TABS: TabItem[] = [
  { id: "configuracion", label: "Configuración" },
  { id: "miembros", label: "Miembros" },
  { id: "reportes", label: "Reportes" },
  { id: "kit_vinculado", label: "Kit vinculado" },
];

export type DepositDetailTab =
  | "configuracion"
  | "miembros"
  | "reportes"
  | "kit_vinculado";
