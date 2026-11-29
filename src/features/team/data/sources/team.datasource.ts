import { apiClient } from '../../../../core/network/api_client';
import type { TeamInvitation, TeamMember } from '../../domain/entities/team_member.entity';
import type { InviteMemberDto, UpdateMemberRoleDto } from '../models/team.dto';

// Fuente de datos de red para equipo (/api/team)
export const TeamDataSource = {
  getMembers: (depositId: string): Promise<TeamMember[]> => apiClient.get<TeamMember[]>(`/api/team/${depositId}`),
  inviteMember: (depositId: string, dto: InviteMemberDto): Promise<void> => apiClient.post<void>(`/api/team/${depositId}/invite`, dto),
  updateMemberRole: (depositId: string, userId: string, dto: UpdateMemberRoleDto): Promise<void> => apiClient.put<void>(`/api/team/${depositId}/members/${userId}`, dto),
  removeMember: (depositId: string, userId: string): Promise<void> => apiClient.delete<void>(`/api/team/${depositId}/members/${userId}`),
  getInvitations: (): Promise<TeamInvitation[]> => apiClient.get<TeamInvitation[]>('/api/team/invitations'),
  acceptInvitation: (depositId: string): Promise<void> => apiClient.put<void>(`/api/team/${depositId}/accept`, {}),
  rejectInvitation: (depositId: string): Promise<void> => apiClient.delete<void>(`/api/team/${depositId}/reject`),
  leaveTeam: (depositId: string): Promise<void> => apiClient.delete<void>(`/api/team/${depositId}/leave`),
};
