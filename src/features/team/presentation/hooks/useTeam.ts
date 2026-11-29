import { useCallback, useEffect, useState } from 'react';
import { TeamRepositoryImpl } from '../../data/repositories/team.repository.impl';
import type { TeamInvitation, TeamMember, TeamRole } from '../../domain/entities/team_member.entity';
import { TeamUseCases } from '../../domain/usecase/team.usecase';

const teamUseCases = TeamUseCases(new TeamRepositoryImpl());

type AssignableRole = Exclude<TeamRole, 'owner'>;

// Hook para gestionar los miembros de un depósito y las invitaciones pendientes en la UI
export function useTeam(depositId = '') {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [invitations, setInvitations] = useState<TeamInvitation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getMembers = useCallback(async () => {
    if (!depositId) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await teamUseCases.getMembers(depositId);
      setMembers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los miembros');
    } finally {
      setIsLoading(false);
    }
  }, [depositId]);

  const inviteMember = async (email: string, role: AssignableRole) => {
    setIsLoading(true);
    setError(null);
    try {
      await teamUseCases.inviteMember(depositId, email, role);
      await getMembers();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al enviar la invitación');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateMemberRole = async (userId: string, role: AssignableRole) => {
    setIsLoading(true);
    setError(null);
    try {
      await teamUseCases.updateMemberRole(depositId, userId, role);
      setMembers((prev) => prev.map((m) => (m.user_id === userId ? { ...m, role } : m)));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar el rol');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const removeMember = async (userId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await teamUseCases.removeMember(depositId, userId);
      setMembers((prev) => prev.filter((m) => m.user_id !== userId));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al remover el miembro');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Responde (acepta o rechaza) una invitación pendiente del usuario autenticado
  const respondInvitation = async (targetDepositId: string, accept: boolean) => {
    setIsLoading(true);
    setError(null);
    try {
      await (accept ? teamUseCases.acceptInvitation(targetDepositId) : teamUseCases.rejectInvitation(targetDepositId));
      setInvitations((prev) => prev.filter((inv) => inv.deposit_id !== targetDepositId));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al procesar la invitación');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const leaveTeam = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await teamUseCases.leaveTeam(depositId);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al abandonar el depósito');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const req = depositId
      ? teamUseCases.getMembers(depositId).then((data) => { if (isMounted) setMembers(Array.isArray(data) ? data : []); })
      : teamUseCases.getInvitations().then((data) => { if (isMounted) setInvitations(Array.isArray(data) ? data : []); });
    req
      .catch((err) => { if (isMounted) setError(err instanceof Error ? err.message : 'Error al cargar datos de equipo'); })
      .finally(() => { if (isMounted) setIsLoading(false); });
    return () => { isMounted = false; };
  }, [depositId]);

  return { members, invitations, isLoading, error, getMembers, inviteMember, updateMemberRole, removeMember, respondInvitation, leaveTeam };
}
