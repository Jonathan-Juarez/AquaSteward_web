import type { TeamRole } from '../../domain/entities/team_member.entity';

// DTOs para solicitudes del módulo de equipo
export interface InviteMemberDto { email: string; role: Exclude<TeamRole, 'owner'>; }
export interface UpdateMemberRoleDto { role: Exclude<TeamRole, 'owner'>; }
