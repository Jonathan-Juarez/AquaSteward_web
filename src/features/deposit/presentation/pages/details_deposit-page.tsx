import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { DialogFormat } from '../../../../core/components/dialog-format';
import { TabBarFormat } from '../../../../core/components/tab-bar-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { useAuth } from '../../../auth/presentation/hooks/useAuth';
import { useTeam } from '../../../team/presentation/hooks/useTeam';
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
  const { user } = useAuth();
  const { deposits, isLoading, error, updateDeposit, deleteDeposit } = useDeposits();
  const [searchParams, setSearchParams] = useSearchParams();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const deposit = deposits.find((d) => (d.id || d._id) === id) || deposits[0];
  const depositId = deposit?.id || deposit?._id || '';
  const { isLoading: isTeamLoading, leaveTeam } = useTeam(depositId);
  const myId = user?.id || (user as { _id?: string })?._id;
  const isOwner = Boolean(deposit && (deposit.role === 'owner' || (!deposit.role && (!deposit.owner_id || deposit.owner_id === myId))));
  const actionLabel = isOwner ? 'Eliminar depósito' : 'Abandonar depósito';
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

      <div className="table-header-actions">
        <header className="page-header mb-0">
          <h2>{deposit?.name || 'Detalle del depósito'}</h2>
          <p>Consulta y administración contextual</p>
        </header>
        {deposit && (
          <ButtonFormat variant="danger" onClick={() => setConfirmDelete(true)}>
            {isOwner ? <AppIcon.delete color="var(--color-white)" /> : <AppIcon.logout />} {actionLabel}
          </ButtonFormat>
        )}
      </div>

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
      ) : activeTab === 'reportes' ? (
        <ReportsDeposit deposit={deposit} />
      ) : (
        <ContainerFormat variant="primary">
          {activeTab === 'miembros' && <MembersDeposit deposit={deposit} />}
          {activeTab === 'kit_vinculado' && <LinkedKitDeposit deposit={deposit} />}
        </ContainerFormat>
      )}

      <DialogFormat
        open={confirmDelete}
        danger
        title={actionLabel}
        message={isOwner ? `¿Seguro que deseas eliminar "${deposit?.name}" y todos sus registros históricos permanentemente?` : `¿Deseas salir del equipo del depósito "${deposit?.name}"?`}
        confirmLabel={actionLabel}
        icon={isOwner ? <AppIcon.delete /> : <AppIcon.logout />}
        isLoading={isLoading || isTeamLoading}
        onConfirm={async () => {
          setConfirmDelete(false);
          if (depositId && await (isOwner ? deleteDeposit(depositId) : leaveTeam())) navigate('/deposit');
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </section>
  );
}

export default DetailsDepositPage;
