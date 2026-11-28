import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ContainerFormat } from '../../../../core/components/container-format';
import { TabBarFormat } from '../../../../core/components/tab-bar-format';
import { useDeposits } from '../hooks/useDeposits';
import { DEPOSIT_DETAIL_TABS, type DepositDetailTab } from '../types/dashboard.types';
import { ConfigDeposit } from '../components/config_deposit';
import { MembersDeposit } from '../../../team/presentation/pages/members_deposit';
import { ReportsDeposit } from '../components/reports_deposit';
import { LinkedKitDeposit } from '../components/linked_kit_deposit';
import styles from './details_deposit-page.module.css';

// Orquestador de la vista contextual del depósito con pestañas desacopladas
export function DetailsDepositPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { deposits, isLoading, error, updateDeposit } = useDeposits();
  const [searchParams, setSearchParams] = useSearchParams();
  const deposit = deposits.find((d) => (d.id || d._id) === id) || deposits[0];
  const visibleTabs = deposit?.role === 'analyst' ? DEPOSIT_DETAIL_TABS.filter((t) => t.id !== 'configuracion') : DEPOSIT_DETAIL_TABS;
  const tabParam = searchParams.get('tab') as DepositDetailTab;
  const activeTab: DepositDetailTab = visibleTabs.some((tab) => tab.id === tabParam) ? tabParam : (visibleTabs[0].id as DepositDetailTab);

  return (
    <section>
      {/* Migas de pan */}
      <div className={styles.breadcrumb}>
        <span className={styles.breadcrumbLink} onClick={() => navigate('/deposit')}>Depósitos</span>
        <span>/</span>
        <span>{deposit?.name || 'Detalle'}</span>
      </div>

      <header className="page-header">
        <h2>{deposit?.name || 'Detalle del depósito'}</h2>
        <p>Consulta y administración contextual</p>
      </header>

      {/* Selector de pestañas */}
      <div className="mb-24">
        <TabBarFormat tabs={visibleTabs} activeTab={activeTab} onChange={(tabId) => setSearchParams({ tab: tabId }, { replace: true })} />
      </div>

      {isLoading && !deposit ? (
        <ContainerFormat variant="primary"><div className="table-empty"><p>Cargando información del depósito...</p></div></ContainerFormat>
      ) : !deposit ? (
        <ContainerFormat variant="primary"><div className="table-empty"><p>No se encontró el depósito solicitado.</p></div></ContainerFormat>
      ) : activeTab === 'configuracion' ? (
        <ConfigDeposit key={deposit.id || deposit._id} deposit={deposit} isLoading={isLoading} error={error} onSave={updateDeposit} />
      ) : (
        <ContainerFormat variant="primary">
          {activeTab === 'miembros' && <MembersDeposit deposit={deposit} />}
          {activeTab === 'reportes' && <ReportsDeposit deposit={deposit} />}
          {activeTab === 'kit_vinculado' && <LinkedKitDeposit deposit={deposit} />}
        </ContainerFormat>
      )}
    </section>
  );
}

export default DetailsDepositPage;
