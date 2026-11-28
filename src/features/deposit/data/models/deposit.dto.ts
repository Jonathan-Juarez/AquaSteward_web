import type { Sensor } from '../../domain/entities/deposit.entity';

// DTOs (Data Transfer Objects) para peticiones de red hacia /api/deposit
export interface CreateDepositDto {
  name: string;
  ip?: string;
  capacity: number;
  installation_height: number;
  fill_gap: number;
  latitude?: number;
  longitude?: number;
  sensors?: Sensor[];
}

export interface UpdateDepositDto {
  name?: string;
  ip?: string;
  capacity?: number;
  installation_height?: number;
  fill_gap?: number;
  latitude?: number;
  longitude?: number;
  sensors?: Sensor[];
}
