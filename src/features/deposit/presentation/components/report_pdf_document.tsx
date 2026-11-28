import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { ReportStats } from '../../../reading/domain/entities/reading.entity';
import type { Deposit } from '../../domain/entities/deposit.entity';
import { SENSOR_RANGES, type SensorTypeCode } from '../types/dashboard.types';

export interface ReportPdfOptions {
  stats: boolean;
  compliance: boolean;
  events: boolean;
  limit: number;
}

interface ReportPdfDocumentProps {
  deposit: Deposit;
  stats: ReportStats;
  charts: Record<string, string>;
  options: ReportPdfOptions;
  dateRange: string;
}

const CODES = Object.keys(SENSOR_RANGES) as SensorTypeCode[];
const ALERT_TYPES = [{ key: 'Nivel', color: '#0284C7' }, { key: 'pH', color: '#9333EA' }, { key: 'Turbidez', color: '#0D9488' }];
const COLUMNS = [{ label: 'Fecha / Hora', w: '20%' }, { label: 'Sensor', w: '12%' }, { label: 'Descripción', w: '50%' }, { label: 'Valor registrado', w: '18%' }];
const complianceColor = (p: number) => (p >= 90 ? '#22C55E' : p >= 70 ? '#F59E0B' : '#EF4444');

// Estilos propios del renderizador de PDF
const s = StyleSheet.create({
  page: { padding: 36, fontSize: 9, color: '#0F172A', fontFamily: 'Helvetica' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: '#4A90E2', marginBottom: 10 },
  title: { fontSize: 14, fontFamily: 'Helvetica-Bold', color: '#4A90E2', marginBottom: 4 },
  bold: { fontFamily: 'Helvetica-Bold' },
  muted: { fontSize: 8, color: '#475569' },
  infoBox: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8, backgroundColor: '#F5F5F5', borderRadius: 4, marginBottom: 12 },
  infoItem: { alignItems: 'center', gap: 2 },
  section: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#4A90E2', marginBottom: 6 },
  chartBlock: { marginBottom: 8 },
  chartLabel: { fontSize: 9, fontFamily: 'Helvetica-Bold', marginBottom: 2 },
  chartImg: { width: 490, height: 152, objectFit: 'contain', alignSelf: 'center' },
  complianceBox: { padding: 10, backgroundColor: '#F9FAFB', borderRadius: 6, borderWidth: 1, borderColor: '#CBD5E1' },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 3 },
  complianceName: { width: 120, fontFamily: 'Helvetica-Bold' },
  track: { flex: 1, height: 10, backgroundColor: '#E2E8F0', borderRadius: 5, marginHorizontal: 10 },
  complianceValue: { width: 45, textAlign: 'right', fontFamily: 'Helvetica-Bold' },
  kpiRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  kpi: { width: 110, alignItems: 'center', paddingVertical: 6, borderRadius: 4, borderWidth: 1, backgroundColor: '#F8FAFC' },
  kpiLabel: { fontSize: 7, color: '#475569', marginBottom: 2 },
  kpiValue: { fontSize: 11, fontFamily: 'Helvetica-Bold' },
  tableHeader: { flexDirection: 'row', backgroundColor: '#4A90E2', paddingVertical: 4 },
  tableHeaderText: { color: '#FFFFFF', fontSize: 8, fontFamily: 'Helvetica-Bold', paddingHorizontal: 4 },
  tableRow: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: '#CBD5E1', paddingVertical: 3 },
  cell: { fontSize: 7, paddingHorizontal: 4 },
  empty: { padding: 8, textAlign: 'center', fontSize: 8, color: '#475569', backgroundColor: '#F9FAFB' },
});

// Componente puro del documento PDF con páginas A4
export function ReportPdfDocument({ deposit, stats, charts, options, dateRange }: ReportPdfDocumentProps) {
  const alerts = stats.alerts.alerts.slice(0, options.limit);

  return (
    <Document title={`Reporte ${deposit.name}`}>
      {/* Página 1: Estadísticas de sensores y cumplimiento */}
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View><Text style={s.title}>AquaSteward - Reporte de Monitoreo</Text><Text style={s.bold}>Depósito: {deposit.name}</Text></View>
          <View><Text style={s.muted}>Período:</Text><Text style={s.muted}>{dateRange}</Text></View>
        </View>

        <View style={s.infoBox}>
          <View style={s.infoItem}><Text style={s.muted}>Capacidad</Text><Text style={s.bold}>{deposit.capacity} L</Text></View>
          <View style={s.infoItem}><Text style={s.muted}>Dirección MAC</Text><Text style={s.bold}>{deposit.ip || 'Sin MAC'}</Text></View>
        </View>

        {options.stats && (
          <View>
            <Text style={s.section}>Estadísticas y Tendencias de Sensores</Text>
            {CODES.map((code) => (
              <View key={code} style={s.chartBlock} wrap={false}>
                <Text style={s.chartLabel}>{SENSOR_RANGES[code].name} ({code})</Text>
                {charts[code] ? <Image src={charts[code]} style={s.chartImg} /> : <Text style={s.empty}>Sin lecturas en el periodo.</Text>}
              </View>
            ))}
          </View>
        )}

        {options.compliance && (
          <View wrap={false}>
            <Text style={s.section}>Porcentaje de Cumplimiento de Umbrales</Text>
            <View style={s.complianceBox}>
              {stats.compliance.map((c) => (
                <View key={c.sensorType} style={s.row}>
                  <Text style={s.complianceName}>{SENSOR_RANGES[c.sensorType as SensorTypeCode]?.name} ({c.sensorType})</Text>
                  <View style={s.track}><View style={{ width: `${c.percentage}%`, height: 10, borderRadius: 5, backgroundColor: complianceColor(c.percentage) }} /></View>
                  <Text style={[s.complianceValue, { color: complianceColor(c.percentage) }]}>{c.percentage}%</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </Page>

      {/* Página 2: Registro de alertas y eventos críticos */}
      {options.events && (
        <Page size="A4" style={s.page}>
          <Text style={s.section}>Registro de Eventos Críticos y Alertas</Text>
          <View style={s.kpiRow}>
            {[{ key: 'Total Alertas', value: stats.alerts.totalAlerts, color: '#1E293B' }, ...ALERT_TYPES.map((t) => ({ key: `Alertas ${t.key}`, value: stats.alerts.countByType[t.key] ?? 0, color: t.color }))].map((k) => (
              <View key={k.key} style={[s.kpi, { borderColor: k.color }]}><Text style={s.kpiLabel}>{k.key}</Text><Text style={[s.kpiValue, { color: k.color }]}>{k.value}</Text></View>
            ))}
          </View>

          {alerts.length === 0 ? <Text style={s.empty}>No se registraron eventos críticos en este período.</Text> : (
            <View>
              <View style={s.tableHeader} fixed>{COLUMNS.map((c) => <Text key={c.label} style={[s.tableHeaderText, { width: c.w }]}>{c.label}</Text>)}</View>
              {alerts.map((a, i) => {
                const cells = [new Date(a.date).toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' }), a.type, a.description, a.triggerValue != null ? String(a.triggerValue) : 'N/A'];
                return <View key={a.id || a._id || i} style={s.tableRow} wrap={false}>{cells.map((c, j) => <Text key={j} style={[s.cell, { width: COLUMNS[j].w }]}>{c}</Text>)}</View>;
              })}
            </View>
          )}
        </Page>
      )}
    </Document>
  );
}

export default ReportPdfDocument;
