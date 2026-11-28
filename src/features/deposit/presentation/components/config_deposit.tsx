import type { UpdateDepositDto } from '../../data/models/deposit.dto';
import type { Deposit } from '../../domain/entities/deposit.entity';
import { DepositForm } from './deposit_form';

interface ConfigDepositProps {
  deposit: Deposit;
  isLoading: boolean;
  error: string | null;
  onSave: (id: string, dto: UpdateDepositDto) => Promise<Deposit | null>;
}

// Vista contextual de configuración física, sensores y ubicación del depósito existente
export function ConfigDeposit({ deposit, isLoading, error, onSave }: ConfigDepositProps) {
  const depositId = deposit.id || deposit._id || '';

  return (
    <DepositForm
      initialDeposit={deposit}
      submitLabel="Guardar configuración"
      isLoading={isLoading}
      error={error}
      onSubmit={(dto) => onSave(depositId, dto)}
    />
  );
}

export default ConfigDeposit;
