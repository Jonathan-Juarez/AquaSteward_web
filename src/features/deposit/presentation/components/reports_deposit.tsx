import { useEffect, useRef, useState } from 'react';
import { PDFViewer, pdf } from '@react-pdf/renderer';
import { AreaChartFormat } from '../../../../core/components/area-chart-format';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import type { Reading } from '../../../reading/domain/entities/reading.entity';
import { useReadings } from '../../../reading/presentation/hooks/useReadings';
import type { Deposit } from '../../domain/entities/deposit.entity';
import { PERIOD_TABS, SENSOR_COLORS, SENSOR_RANGES, SENSOR_UNITS, type SensorFilter, type SensorTypeCode } from '../types/dashboard.types';
import { ReportPdfDocument, type ReportPdfOptions } from './report_pdf_document';
import styles from './reports_deposit.module.css';

const CODES = Object.keys(SENSOR_RANGES) as SensorTypeCode[];
const WEEK_DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const EVENT_LIMITS = [10, 25, 50, 100];
const SECTIONS = [
  { key: 'stats', label: 'Estadísticas promedio', description: 'Visualización de tendencias' },
  { key: 'compliance', label: 'Porcentaje de cumplimiento', description: 'Barras de progreso por sensor' },
  { key: 'events', label: 'Eventos críticos', description: 'Tabla detallada de registros' },
] as const;

// Convierte el SVG renderizado por AreaChartFormat a imagen PNG para incrustar en el PDF
const svgToPng = (svg: SVGSVGElement): Promise<string> => new Promise((resolve) => {
  const w = Number(svg.getAttribute('width')) || 560, h = Number(svg.getAttribute('height')) || 270;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(w));
  clone.setAttribute('height', String(h));
  clone.setAttribute('style', 'font-family: Helvetica, Arial, sans-serif;');
  const img = new window.Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = w * 2;
    canvas.height = h * 2;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(2, 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0);
    resolve(canvas.toDataURL('image/png'));
  };
  img.onerror = () => resolve('');
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`;
});

// Dispara descarga de un Blob en el navegador y escapa celdas CSV contra inyección de fórmulas
const saveBlob = (blob: Blob, name: string) => { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; a.click(); URL.revokeObjectURL(u); };
const escapeCsv = (val: unknown) => {
  const s = String(val ?? '');
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};

// Sección de reportes con vista previa interactiva y exportación CSV
export function ReportsDeposit({ deposit }: { deposit: Deposit }) {
  const depositId = deposit.id || deposit._id || '';
  const [period, setPeriod] = useState<SensorFilter>('Mes');
  const [options, setOptions] = useState<ReportPdfOptions>({ stats: true, compliance: true, events: true, limit: 50 });
  const [series, setSeries] = useState<Record<string, Reading[]> | null>(null);
  const [charts, setCharts] = useState<Record<string, string> | null>(null);
  const chartsRef = useRef<HTMLDivElement>(null);
  const { reportStats, isLoading, error, getReadings, getReportStats, exportReadings } = useReadings();

  useEffect(() => {
    let isMounted = true;
    if (!depositId) return;
    setSeries(null);
    setCharts(null);
    getReportStats({ depositId, filter: period });
    Promise.all(CODES.map((sensorType) => getReadings({ depositId, sensorType, filter: period }))).then((res) => {
      if (isMounted) setSeries(Object.fromEntries(CODES.map((c, i) => [c, res[i]])));
    });
    return () => { isMounted = false };
  }, [depositId, period, getReadings, getReportStats]);

  useEffect(() => {
    if (!series) return;
    const timer = setTimeout(async () => {
      const entries = await Promise.all(CODES.map(async (c) => {
        const svg = chartsRef.current?.querySelector(`[data-sensor="${c}"] svg.recharts-surface`) as SVGSVGElement | null;
        return [c, (series[c]?.length && svg) ? await svgToPng(svg) : ''] as const;
      }));
      setCharts(Object.fromEntries(entries));
    }, 150);
    return () => clearTimeout(timer);
  }, [series]);

  const days = { Dia: 0, Semana: 7, Mes: 30 }[period];
  const fmt = (d: Date) => d.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const end = new Date();
  const dateRange = days === 0 ? fmt(end) : `${fmt(new Date(end.getTime() - days * 86400000))} - ${fmt(end)}`;
  const fileName = `reporte_${deposit.name.toLowerCase().replace(/\s+/g, '_')}_${period}`;
  const setOption = <K extends keyof ReportPdfOptions>(key: K, value: ReportPdfOptions[K]) => setOptions((o) => ({ ...o, [key]: value }));

  const handleDownloadPdf = async () => reportStats && charts && saveBlob(await pdf(<ReportPdfDocument deposit={deposit} stats={reportStats} charts={charts} options={options} dateRange={dateRange} />).toBlob(), `${fileName}.pdf`);
  const handleExportCsv = async () => {
    const rows = await exportReadings({ depositId, sensorTypes: CODES, filter: period });
    if (rows?.length) saveBlob(new Blob([[Object.keys(rows[0]).map(escapeCsv).join(','), ...rows.map((r) => Object.values(r).map(escapeCsv).join(','))].join('\n')], { type: 'text/csv;charset=utf-8;' }), `${fileName}.csv`);
  };

  return (
    <div className={styles.reportLayout}>
      {/* Renderizado de gráficos de origen para captura a PNG */}
      {series && (
        <div ref={chartsRef} className={styles.chartsSource}>
          {CODES.map((code) => (
            <div key={code} data-sensor={code}>
              <AreaChartFormat color={SENSOR_COLORS[code]} unit={SENSOR_UNITS[code]} xLabel={period === 'Dia' ? 'Horas' : 'Días'} data={series[code] || []} dataKey="value" xAxisKey={period === 'Dia' ? 'hour' : 'day'} xFormatter={(v) => (period === 'Semana' ? WEEK_DAYS[Number(v)] : String(v))} isAnimationActive={false} />
            </div>
          ))}
        </div>
      )}

      <ContainerFormat variant="primary" className={styles.controlsCard}>
        <div>
          <h3>Reportes de {deposit.name}</h3>
          <p>Selecciona el periodo y los apartados del PDF.</p>
        </div>

        {error && <SnackBarFormat message={error} type="error" />}

        <div className="col-gap">
          <p className="font-semibold">Periodo del reporte</p>
          <select value={period} onChange={(e) => setPeriod(e.target.value as SensorFilter)} className="app-select">{PERIOD_TABS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select>
        </div>

        <div className="col-gap">
          <p className="font-semibold">Métricas y visualización</p>
          {SECTIONS.map((sec) => (
            <label key={sec.key} className="checkbox-label"><input type="checkbox" checked={options[sec.key]} onChange={(e) => setOption(sec.key, e.target.checked)} /> <span><strong>{sec.label}</strong><p>{sec.description}</p></span></label>
          ))}
        </div>

        {options.events && (
          <div className="col-gap">
            <p className="font-semibold">Cantidad de eventos críticos</p>
            <select value={options.limit} onChange={(e) => setOption('limit', Number(e.target.value))} className="app-select">{EVENT_LIMITS.map((n) => <option key={n} value={n}>{n}</option>)}</select>
          </div>
        )}

        <div className={`col-gap ${styles.actionsGroup}`}>
          <ButtonFormat variant="primary" onClick={handleDownloadPdf} disabled={!reportStats || !charts}><AppIcon.pdf /> Descargar PDF</ButtonFormat>
          <ButtonFormat variant="secondary" onClick={handleExportCsv}><AppIcon.csv /> Exportar CSV</ButtonFormat>
        </div>
      </ContainerFormat>

      {/* Visor interactivo del documento PDF */}
      {isLoading || !reportStats || !charts ? (
        <ContainerFormat variant="primary" className={styles.previewPlaceholder}><p className="table-empty">{isLoading || !charts ? 'Generando vista previa...' : 'No hay datos para el periodo.'}</p></ContainerFormat>
      ) : (
        <PDFViewer className={styles.pdfViewer} showToolbar><ReportPdfDocument deposit={deposit} stats={reportStats} charts={charts} options={options} dateRange={dateRange} /></PDFViewer>
      )}
    </div>
  );
}

export default ReportsDeposit;
