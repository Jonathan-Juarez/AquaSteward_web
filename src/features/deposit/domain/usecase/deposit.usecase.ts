import type { Deposit } from '../entities/deposit.entity';
import type { DepositRepository } from '../repositories/deposit.repository';

// Casos de uso de depósitos agrupados por cohesión funcional
export const DepositUseCases = (repository: DepositRepository) => ({
  getDeposits: (): Promise<Deposit[]> => repository.getDeposits(),

  createDeposit: (deposit: Omit<Deposit, 'id' | '_id'>): Promise<Deposit> => repository.createDeposit(deposit),

  updateDeposit: (id: string, deposit: Partial<Deposit>): Promise<Deposit> => repository.updateDeposit(id, deposit),

  deleteDeposit: (id: string): Promise<void> => repository.deleteDeposit(id),
});
