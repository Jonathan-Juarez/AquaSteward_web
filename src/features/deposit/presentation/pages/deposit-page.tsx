import { useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { DepositStatusCard, DepositStatusCardSkeleton } from '../components/deposit-status-card';
import { useDeposits } from '../hooks/useDeposits';
import { useRealTimeData } from '../hooks/useDepositRealTime';
import styles from './deposit-page.module.css';

// Página de listado y administración de depósitos en tarjetas responsivas
export function DepositPage() {
  const navigate = useNavigate();
  const { deposits, isLoading } = useDeposits();
  const realTimeData = useRealTimeData();

  return (
    <section>
      <div className="table-header-actions">
        <header className="page-header mb-0">
          <h2>Depósitos</h2>
          <p>Administra tus depósitos y consulta su estado.</p>
        </header>
        <ButtonFormat variant="primary" onClick={() => navigate('/deposit/new')}><AppIcon.add /> Agregar depósito</ButtonFormat>
      </div>

      {isLoading ? (
        <div className={styles.depositsGrid}>
          {[0, 1, 2].map((idx) => <DepositStatusCardSkeleton key={idx} showAction />)}
        </div>
      ) : deposits.length === 0 ? (
        <ContainerFormat variant="primary"><p className="table-empty">No tienes depósitos registrados.</p></ContainerFormat>
      ) : (
        <div className={styles.depositsGrid}>
          {deposits.map((deposit) => {
            const id = deposit.id || deposit._id || '';
            return (
              <DepositStatusCard
                key={id}
                title={deposit.name}
                deposit={deposit}
                realTime={realTimeData[deposit.ip || id]}
                action={<ButtonFormat variant="secondary" fullWidth onClick={() => navigate(`/deposit/${id}`)}>Ver detalle</ButtonFormat>}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
