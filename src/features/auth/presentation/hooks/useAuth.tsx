import { useEffect, useState } from 'react';
import { authStorage } from '../../../../core/storage/auth_storage';
import { clearRealTimeCache } from '../../../deposit/presentation/hooks/useDepositRealTime';
import { AuthRepositoryImpl } from '../../data/repositories/auth.repository.impl';
import type { RestorePasswordDto, SignInDto, UpdateUserDto } from '../../data/models/auth.dto';
import type { User } from '../../domain/entities/auth.entity';
import { AuthUseCases } from '../../domain/usecases/auth.usecase';

export interface ConfirmationFlowState {
  email?: string;
  flow?: "signup" | "reset_password";
  name?: string;
  last_name?: string;
  password?: string;
}

const authUseCases = AuthUseCases(new AuthRepositoryImpl());

// Hook de autenticación: coordina los casos de uso y expone el estado reactivo a la UI
export function useAuth() {
  const [user, setUser] = useState<User | null>(() => authUseCases.getCurrentUser());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => authStorage.onSessionExpired(() => { clearRealTimeCache(); setUser(null); }), []);

  // Ejecuta una acción asíncrona centralizando el estado de carga y errores
  const execute = async (action: () => Promise<void>): Promise<boolean> => {
    setIsLoading(true);
    setError("");
    setSuccess("");
    try {
      await action();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error inesperado");
      return false;
    } finally { setIsLoading(false) }
  };

  const signIn = (dto: SignInDto) => execute(async () => {
    const session = await authUseCases.signIn(dto);
    setUser(session.user);
  });

  const sendOtp = (email: string, showSuccess = false) => execute(async () => {
    await authUseCases.sendOtp({ email: email.trim() });
    if (showSuccess) { setSuccess(`Código de verificación reenviado a ${email.trim()}`) }
  });

  const confirmOtp = (otp: string, state: ConfirmationFlowState) => execute(async () => {
    if (!state.email) { throw new Error("Correo electrónico no especificado") }
    const isVerified = await authUseCases.verifyOtp({ email: state.email, otp: otp.trim() });
    if (!isVerified) { throw new Error("El código de verificación es incorrecto o ha expirado") }

    if (state.flow === "signup" && state.name && state.password) {
      await authUseCases.signUp({ name: state.name, last_name: state.last_name, email: state.email, password: state.password });
      const session = await authUseCases.signIn({ email: state.email, password: state.password });
      setUser(session.user);
    }
  });

  const restorePassword = (dto: RestorePasswordDto) => execute(async () => {
    await authUseCases.restorePassword(dto);
  });

  const updateUser = (dto: UpdateUserDto) => execute(async () => {
    const updated = await authUseCases.updateUser(dto);
    setUser(updated);
    setSuccess("Perfil actualizado con éxito.");
  });

  const deleteUser = (email: string) => execute(async () => {
    await authUseCases.deleteUser(email);
    clearRealTimeCache();
    setUser(null);
  });

  const logout = () => {
    authUseCases.logout();
    clearRealTimeCache();
    setUser(null);
  };

  return { user, isLoading, error, success, signIn, sendOtp, confirmOtp, restorePassword, updateUser, deleteUser, logout };
}
