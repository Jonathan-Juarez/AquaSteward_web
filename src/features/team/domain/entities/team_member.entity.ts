// Invitación pendiente recibida por el usuario para colaborar en un depósito
export interface TeamInvitation {
  deposit_id: string;
  deposit_name: string;
  role: TeamRole | string;
}

// Roles asignables en un depósito.
export type TeamRole = 'owner' | 'admin' | 'analyst';

// Miembro con acceso a un depósito
export interface TeamMember {
  user_id: string;
  email: string;
  name: string;
  last_name: string;
  role: TeamRole;
  status: string;
}
