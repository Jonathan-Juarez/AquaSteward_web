import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChartFormat } from '../../../../core/components/area-chart-format';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { MapFormat } from '../../../../core/components/map-format';
import { TabBarFormat } from '../../../../core/components/tab-bar-format';
import { TankFormat } from '../../../../core/components/tank_format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { useDeposits } from '../hooks/useDeposits';
import { useDepositRealTime } from '../hooks/useDepositRealTime';
import { useReadings } from '../../../reading/presentation/hooks/useReadings';
import { METRIC_TABS, PERIOD_TABS, SENSOR_COLORS, SENSOR_UNITS, type SensorFilter, type SensorTypeCode } from '../types/dashboard.types';
import styles from './dashboard-page.module.css';

const WEEK_DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

// Página principal de Inicio: resumen contextual de depósitos, métricas y gráficas
export function DashboardPage() {
  const navigate = useNavigate();
  const [activeMetric, setActiveMetric] = useState<SensorTypeCode>('HC-SR04');
  const [activePeriod, setActivePeriod] = useState<SensorFilter>('Mes');
  const [selectedDepositId, setSelectedDepositId] = useState('');

  const { deposits, isLoading: isDepositsLoading } = useDeposits();
  const { readings, isLoading: isReadingsLoading, getReadings } = useReadings();

  const activeDepositId = selectedDepositId || deposits[0]?.id || deposits[0]?._id || '';
  const currentDeposit = deposits.find((d) => (d.id || d._id) === activeDepositId) || deposits[0];
  const realTime = useDepositRealTime(currentDeposit);
  const isLive = realTime.isLive;

  useEffect(() => {
    if (activeDepositId) getReadings({ depositId: activeDepositId, sensorType: activeMetric, filter: activePeriod });
  }, [activeDepositId, activeMetric, activePeriod, getReadings]);

  const findSensor = (type: SensorTypeCode) => currentDeposit?.sensors?.find((s) => s.type === type);
  const levelSensor = findSensor('HC-SR04');
  const phSensor = findSensor('PH-4502C');
  const turbiditySensor = findSensor('TS300B');

  const parameters = [
    { label: 'Volumen', icon: <AppIcon.waterDrop color="#4A90E2" />, value: isLive && currentDeposit?.capacity ? `${((currentDeposit.capacity * realTime.level) / 100).toFixed(1)} / ${currentDeposit.capacity} L` : '-- L' },
    { label: 'Acidez / alcalinidad', icon: <AppIcon.ph />, value: isLive && realTime.ph > 0 ? `${realTime.ph} pH` : '-- pH' },
    { label: 'Turbidez', icon: <AppIcon.water />, value: isLive && realTime.turbidity > 0 ? `${realTime.turbidity} NTU` : '-- NTU' },
  ];

  const infoSections = [
    {
      title: 'Medidas',
      rows: [
        { label: 'Capacidad', value: currentDeposit?.capacity ? `${currentDeposit.capacity} L` : '-- L' },
        { label: 'Altura', value: currentDeposit?.installation_height ? `${currentDeposit.installation_height} cm` : '-- cm' },
        { label: 'Espacio del sensor', value: currentDeposit?.fill_gap ? `${currentDeposit.fill_gap} cm` : '-- cm' },
      ],
    },
    {
      title: 'Umbrales configurados',
      rows: [
        { label: 'Nivel', value: levelSensor ? `${levelSensor.min_value ?? 0} - ${levelSensor.max_value ?? 100} %` : '-- %' },
        { label: 'pH', value: phSensor ? `${phSensor.min_value ?? 0} - ${phSensor.max_value ?? 14} pH` : '-- pH' },
        { label: 'Turbidez', value: turbiditySensor ? `0 - ${turbiditySensor.max_value ?? 0} NTU` : '-- NTU' },
      ],
    },
  ];

  return (
    <section>
      <header className="page-header"><h2>Inicio</h2><p>Monitoreo y calidad del agua en tiempo real</p></header>

      <div className={styles.topBar}>
        <div className={styles.selectorGroup}>
          <p>Depósito de agua:</p>
          <select value={activeDepositId} onChange={(e) => setSelectedDepositId(e.target.value)} className="app-select font-semibold" aria-label="Seleccionar depósito" disabled={isDepositsLoading && deposits.length === 0}>
            {deposits.length === 0 ? (
              <option value="">{isDepositsLoading ? 'Cargando depósitos...' : 'Sin depósitos'}</option>
            ) : (
              deposits.map((d) => { const id = d.id || d._id || ''; return <option key={id} value={id}>{d.name}</option>; })
            )}
          </select>
        </div>
        <ButtonFormat variant="secondary" disabled={!activeDepositId} onClick={() => navigate(`/deposit/${activeDepositId}`)}><AppIcon.settings /> Gestionar depósito</ButtonFormat>
      </div>

      <div className={styles.dashboardGrid}>
        {/* Fila 1: Resumen de métricas e información del depósito */}
        <div className={styles.overviewRow}>
          <ContainerFormat variant="primary">
            <div className={styles.metricsDisplay}>
              <div className={styles.statusHeader}>
                <h3>Estado actual</h3>
                <span className={`status-badge ${isLive ? 'status-online' : 'status-offline'}`}><span className="status-dot" /> {isLive ? 'Activo' : 'Inactivo'}</span>
              </div>

              <div className={styles.tankColumn}>
                <TankFormat nivel={isLive ? realTime.level : 0} capacidadLitros={currentDeposit?.capacity || 100} compact />
              </div>

              <div className={styles.parametersGroup}>
                {parameters.map((param) => (
                  <div key={param.label} className={styles.parameterItem}>
                    <div className={styles.parameterIconBox}>{param.icon}</div>
                    <div><h3>{param.value}</h3><p>{param.label}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </ContainerFormat>

          <ContainerFormat variant="primary">
            <h3>Información del depósito</h3>
            <div className="col-gap">
              {infoSections.map((section) => (
                <div key={section.title} className={styles.infoGroup}>
                  <h4>{section.title}</h4>
                  {section.rows.map((row) => (
                    <div key={row.label} className={styles.infoRow}><span>{row.label}</span><span className="font-semibold">{row.value}</span></div>
                  ))}
                </div>
              ))}
            </div>
          </ContainerFormat>
        </div>

        {/* Fila 2: Gráfico histórico y ubicación del depósito */}
        <div className={styles.detailsRow}>
          <ContainerFormat variant="primary">
            <div className="row-between">
              <h3>Historial</h3>
              <div className="row-gap">
                <TabBarFormat tabs={METRIC_TABS} activeTab={activeMetric} onChange={(id) => setActiveMetric(id as SensorTypeCode)} />
                <TabBarFormat tabs={PERIOD_TABS} activeTab={activePeriod} onChange={(id) => setActivePeriod(id as SensorFilter)} />
              </div>
            </div>

            {isReadingsLoading ? (
              <div className={styles.chartContainerLoading}><p>Cargando historial...</p></div>
            ) : (
              <AreaChartFormat
                color={SENSOR_COLORS[activeMetric]}
                unit={SENSOR_UNITS[activeMetric]}
                xLabel={activePeriod === 'Dia' ? 'Horas' : 'Días'}
                data={readings}
                dataKey="value"
                xAxisKey={activePeriod === 'Dia' ? 'hour' : 'day'}
                xFormatter={(val) => (activePeriod === 'Semana' ? WEEK_DAYS[Number(val)] : String(val))}
              />
            )}

            <div className="row-end">
              <ButtonFormat variant="secondary" disabled={!activeDepositId} onClick={() => navigate(`/deposit/${activeDepositId}?tab=reportes`)}>Exportar CSV</ButtonFormat>
              <ButtonFormat variant="primary" disabled={!activeDepositId} onClick={() => navigate(`/deposit/${activeDepositId}?tab=reportes`)}>Generar reporte</ButtonFormat>
            </div>
          </ContainerFormat>

          <MapFormat latitude={currentDeposit?.latitude} longitude={currentDeposit?.longitude} name={currentDeposit?.name} />
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
