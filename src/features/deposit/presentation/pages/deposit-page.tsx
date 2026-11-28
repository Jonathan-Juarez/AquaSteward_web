import { useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { useDeposits } from '../hooks/useDeposits';
import { useRealTimeData } from '../hooks/useDepositRealTime';

// Página de listado y administración de depósitos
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

      <ContainerFormat variant="primary">
        <div className="table-container">
          <table className="app-table">
            <thead>
              <tr><th>Depósito</th><th>Nivel</th><th>pH</th><th>Turbidez</th><th>Conexión</th><th /></tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6} className="table-empty">Cargando depósitos...</td></tr>
              ) : deposits.length === 0 ? (
                <tr><td colSpan={6} className="table-empty">No tienes depósitos registrados.</td></tr>
              ) : (
                deposits.map((deposit) => {
                  const id = deposit.id || deposit._id || '';
                  const live = realTimeData[deposit.ip || id];
                  const isLive = Boolean(live?.isLive);
                  return (
                    <tr key={id}>
                      <td className="font-semibold">{deposit.name}</td>
                      <td>{isLive && live.level > 0 ? `${live.level}%` : '--'}</td>
                      <td>{isLive && live.ph > 0 ? `${live.ph}` : '--'}</td>
                      <td>{isLive && live.turbidity > 0 ? `${live.turbidity} NTU` : '--'}</td>
                      <td><span className={`status-badge ${isLive ? 'status-online' : 'status-offline'}`}><span className="status-dot" /> {isLive ? 'Activo' : 'Inactivo'}</span></td>
                      <td><ButtonFormat variant="ghost" onClick={() => navigate(`/deposit/${id}`)}>Ver detalle</ButtonFormat></td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </ContainerFormat>
    </section>
  );
}

export default DepositPage;
