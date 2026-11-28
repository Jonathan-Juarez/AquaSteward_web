import type { Deposit } from '../../domain/entities/deposit.entity';

interface LinkedKitDepositProps {
  deposit: Deposit;
}

// Sección de consulta del dispositivo IoT y sensores vinculados al depósito
export function LinkedKitDeposit({ deposit }: LinkedKitDepositProps) {
  return (
    <div className="col-gap">
      <div>
        <h3>Kit vinculado</h3>
        <p>Sensores asociados al depósito.</p>
      </div>

      <div className="col-gap mb-20">
        <div className="row-between">
          <p className="font-semibold">Identificador del dispositivo (Mac Address)</p>
          <p>{deposit.ip || 'No disponible en datos de demostración'}</p>
        </div>

        <div className="row-between">
          <p className="font-semibold">Depósito asociado</p>
          <p>{deposit.name}</p>
        </div>

        <div>
          <p className="font-semibold mb-20">Sensores registrados</p>
          <div className="row-gap">
            {deposit.sensors && deposit.sensors.length > 0 ? (
              deposit.sensors.map((s) => {
                const label = s.type === 'HC-SR04' ? 'Nivel' : s.type === 'PH-4502C' ? 'pH' : s.type === 'TS300B' ? 'Turbidez' : s.type;
                return (
                  <span key={s.type} className={`status-badge ${s.state ? 'status-online' : 'status-offline'}`}>
                    <span className="status-dot" /> {label} ({s.state ? 'Activo' : 'Inactivo'})
                  </span>
                );
              })
            ) : (
              <span className="status-badge status-offline"><span className="status-dot" /> Sin sensores registrados</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LinkedKitDeposit;
