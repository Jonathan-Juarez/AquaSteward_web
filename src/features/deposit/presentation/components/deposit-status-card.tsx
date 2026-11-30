import type { ReactNode } from 'react';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { TankFormat } from '../../../../core/components/tank_format';
import { AppIcon } from '../../../../core/theme/app_icon';
import type { Deposit } from '../../domain/entities/deposit.entity';
import type { RealTimeSensorValues } from '../hooks/useDepositRealTime';
import styles from './deposit-status-card.module.css';

interface DepositStatusCardProps {
  title: string;
  deposit?: Deposit;
  realTime?: RealTimeSensorValues;
  wideLayout?: boolean;
  action?: ReactNode;
}

// Tarjeta reutilizable con tanque animado y parámetros en tiempo real
export function DepositStatusCard({ title, deposit, realTime, wideLayout = false, action }: DepositStatusCardProps) {
  const isLive = Boolean(realTime?.isLive);
  const level = isLive ? (realTime?.level ?? 0) : 0;
  const ph = realTime?.ph ?? 0;
  const turbidity = realTime?.turbidity ?? 0;

  const parameters = [
    { label: 'Volumen', icon: <AppIcon.waterDrop color="#4A90E2" />, value: isLive && deposit?.capacity ? `${((deposit.capacity * level) / 100).toFixed(1)} / ${deposit.capacity} L` : '-- L' },
    { label: 'Acidez', icon: <AppIcon.ph />, value: isLive && ph > 0 ? `${ph} pH` : '-- pH' },
    { label: 'Turbidez', icon: <AppIcon.water />, value: isLive && turbidity > 0 ? `${turbidity} NTU` : '-- NTU' },
  ];

  return (
    <ContainerFormat variant="primary" className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <span className={`status-badge ${styles.badge} ${isLive ? 'status-online' : 'status-offline'}`}>
          <span className="status-dot" /> {isLive ? 'Activo' : 'Inactivo'}
        </span>
      </div>

      <div className={`${styles.body} ${wideLayout ? styles.dashboardBody : ''}`}>
        <div className={styles.tankBox}>
          <TankFormat nivel={level} capacidadLitros={deposit?.capacity || 100} compact />
        </div>

        <div className={styles.paramsGroup}>
          {parameters.map((param) => (
            <div key={param.label} className={styles.paramItem}>
              <div className={styles.paramIconBox}>{param.icon}</div>
              <div className={styles.paramText}>
                <h4 className={styles.paramValue}>{param.value}</h4>
                <p className={styles.paramLabel}>{param.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {action}
    </ContainerFormat>
  );
}

// Placeholder skeleton con la estructura exacta de DepositStatusCard
export function DepositStatusCardSkeleton({ wideLayout = false, showAction = false }: { wideLayout?: boolean; showAction?: boolean }) {
  return (
    <ContainerFormat variant="primary" className={styles.card}>
      <div className={styles.header}>
        <div className={`skeleton-box ${styles.skTitle}`} />
        <div className={`skeleton-pill ${styles.skBadge}`} />
      </div>

      <div className={`${styles.body} ${wideLayout ? styles.dashboardBody : ''}`}>
        <div className={styles.tankBox}>
          <div className={`skeleton-box ${styles.skTank}`} />
        </div>

        <div className={styles.paramsGroup}>
          {[0, 1, 2].map((idx) => (
            <div key={idx} className={styles.paramItem}>
              <div className={`skeleton-box ${styles.paramIconBox}`} />
              <div className={styles.skParamLines}>
                <div className={`skeleton-box ${styles.skValue}`} />
                <div className={`skeleton-box ${styles.skLabel}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAction && <ButtonFormat variant="secondary" fullWidth disabled>Ver detalle</ButtonFormat>}
    </ContainerFormat>
  );
}
