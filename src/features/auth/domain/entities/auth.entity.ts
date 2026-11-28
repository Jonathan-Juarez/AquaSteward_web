// Entidades puras del dominio de autenticación

export interface AssignedDeposit {
  id?: string;
  deposit_id: string;
  role: 'admin' | 'owner' | 'analyst' | string;
  status: 'accepted' | 'pending' | 'rejected' | string;
}

export interface User {
  id?: string;
  name: string;
  last_name: string;
  email: string;
  global_role?: string;
  assigned_deposits?: AssignedDeposit[];
  token?: string;
}

export interface AuthSession {
  user: User;
  token: string;
}
