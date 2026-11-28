import type { Deposit } from '../../domain/entities/deposit.entity';
import type { DepositRepository } from '../../domain/repositories/deposit.repository';
import type { CreateDepositDto, UpdateDepositDto } from '../models/deposit.dto';
import { DepositDataSource } from '../sources/deposit.datasource';

// Implementación del repositorio de depósitos conectando la fuente de datos con el dominio
export class DepositRepositoryImpl implements DepositRepository {
  getDeposits(): Promise<Deposit[]> { return DepositDataSource.getDeposits() }
  createDeposit(dto: CreateDepositDto): Promise<Deposit> { return DepositDataSource.createDeposit(dto) }
  updateDeposit(id: string, dto: UpdateDepositDto): Promise<Deposit> { return DepositDataSource.updateDeposit(id, dto) }
  deleteDeposit(id: string): Promise<void> { return DepositDataSource.deleteDeposit(id) }
}