import type { Deposit } from '../entities/deposit.entity';

// Contrato formal de operaciones de depósitos en la capa de dominio.
export interface DepositRepository {
  getDeposits(): Promise<Deposit[]>;
  createDeposit(deposit: Omit<Deposit, 'id' | '_id'>): Promise<Deposit>;
  updateDeposit(id: string, deposit: Partial<Deposit>): Promise<Deposit>;
  deleteDeposit(id: string): Promise<void>;
}
