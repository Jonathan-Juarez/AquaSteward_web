import type { TeamInvitation, TeamMember, TeamRole } from '../../domain/entities/team_member.entity';
import type { TeamRepository } from '../../domain/repositories/team.repository';
import { TeamDataSource } from '../sources/team.datasource';

// Implementación del repositorio de equipo con la fuente de datos HTTP
export class TeamRepositoryImpl implements TeamRepository {
  getMembers(depositId: string): Promise<TeamMember[]> { return TeamDataSource.getMembers(depositId); }
  inviteMember(depositId: string, email: string, role: Exclude<TeamRole, 'owner'>): Promise<void> { return TeamDataSource.inviteMember(depositId, { email, role }); }
  updateMemberRole(depositId: string, userId: string, role: Exclude<TeamRole, 'owner'>): Promise<void> { return TeamDataSource.updateMemberRole(depositId, userId, { role }); }
  removeMember(depositId: string, userId: string): Promise<void> { return TeamDataSource.removeMember(depositId, userId); }
  getInvitations(): Promise<TeamInvitation[]> { return TeamDataSource.getInvitations(); }
  acceptInvitation(depositId: string): Promise<void> { return TeamDataSource.acceptInvitation(depositId); }
  rejectInvitation(depositId: string): Promise<void> { return TeamDataSource.rejectInvitation(depositId); }
  leaveTeam(depositId: string): Promise<void> { return TeamDataSource.leaveTeam(depositId); }
}
