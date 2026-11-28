import { apiClient } from "../../../../core/network/api_client";
import type { Deposit } from "../../domain/entities/deposit.entity";
import type { CreateDepositDto, UpdateDepositDto } from "../models/deposit.dto";

// Fuente de datos de red para depósitos (/api/deposit) usando apiClient.
export const DepositDataSource = {
  // Petición HTTP GET /api/deposit/getDeposits
  getDeposits: (): Promise<Deposit[]> =>
    apiClient.get<Deposit[]>("/api/deposit/getDeposits"),

  // Petición HTTP POST /api/deposit/createDeposit
  createDeposit: (dto: CreateDepositDto): Promise<Deposit> =>
    apiClient.post<Deposit>("/api/deposit/createDeposit", dto),

  // Petición HTTP PUT /api/deposit/updateDeposit/:id
  updateDeposit: (id: string, dto: UpdateDepositDto): Promise<Deposit> =>
    apiClient.put<Deposit>(`/api/deposit/updateDeposit/${id}`, dto),

  // Petición HTTP DELETE /api/deposit/deleteDeposit/:id
  deleteDeposit: (id: string): Promise<void> =>
    apiClient.delete<void>(`/api/deposit/deleteDeposit/${id}`),
};
