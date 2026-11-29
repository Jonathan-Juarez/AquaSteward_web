import type { TeamInvitation, TeamMember, TeamRole } from '../entities/team_member.entity';

// Contrato de repositorio de equipo en la capa de dominio
export interface TeamRepository {
  getMembers(depositId: string): Promise<TeamMember[]>;
  inviteMember(depositId: string, email: string, role: Exclude<TeamRole, 'owner'>): Promise<void>;
  updateMemberRole(depositId: string, userId: string, role: Exclude<TeamRole, 'owner'>): Promise<void>;
  removeMember(depositId: string, userId: string): Promise<void>;
  getInvitations(): Promise<TeamInvitation[]>;
  acceptInvitation(depositId: string): Promise<void>;
  rejectInvitation(depositId: string): Promise<void>;
  leaveTeam(depositId: string): Promise<void>;
}
