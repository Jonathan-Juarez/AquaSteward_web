// Entidades puras del dominio de depósitos

export interface Sensor {
  type: string;
  state?: boolean;
  unit?: string;
  min_value?: number;
  max_value?: number;
}

export interface Deposit {
  id?: string;
  _id?: string;
  name: string;
  ip?: string;
  capacity: number;
  installation_height: number;
  fill_gap: number;
  latitude?: number;
  longitude?: number;
  owner_id?: string;
  role?: string;
  sensors?: Sensor[];
}

export interface DepositSnapshot {
  deposit: Deposit;
  level: number;
  ph: number;
  turbidity: number;
}
