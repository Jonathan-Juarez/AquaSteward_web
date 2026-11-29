import type { TeamInvitation, TeamMember, TeamRole } from '../entities/team_member.entity';
import type { TeamRepository } from '../repositories/team.repository';

// Casos de uso de equipo agrupados por cohesión funcional
export const TeamUseCases = (repository: TeamRepository) => ({
  getMembers: (depositId: string): Promise<TeamMember[]> => repository.getMembers(depositId),
  inviteMember: (depositId: string, email: string, role: Exclude<TeamRole, 'owner'>): Promise<void> => repository.inviteMember(depositId, email, role),
  updateMemberRole: (depositId: string, userId: string, role: Exclude<TeamRole, 'owner'>): Promise<void> => repository.updateMemberRole(depositId, userId, role),
  removeMember: (depositId: string, userId: string): Promise<void> => repository.removeMember(depositId, userId),
  getInvitations: (): Promise<TeamInvitation[]> => repository.getInvitations(),
  acceptInvitation: (depositId: string): Promise<void> => repository.acceptInvitation(depositId),
  rejectInvitation: (depositId: string): Promise<void> => repository.rejectInvitation(depositId),
  leaveTeam: (depositId: string): Promise<void> => repository.leaveTeam(depositId),
});
