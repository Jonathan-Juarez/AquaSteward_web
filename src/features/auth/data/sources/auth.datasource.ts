import { apiClient } from '../../../../core/network/api_client';
import type { AuthSession, User } from '../../domain/entities/auth.entity';
import type { RestorePasswordDto, SendOtpDto, SignInDto, SignUpDto, UpdateUserDto, VerifyOtpDto } from '../models/auth.dto';

// Fuente de datos de red para autenticación (/api/auth) usando apiClient y DTOs
export const AuthDataSource = {
  // Petición HTTP POST /api/auth/send-otp
  sendOtp: (dto: SendOtpDto): Promise<{ message?: string }> => apiClient.post<{ message?: string }>("/api/auth/send-otp", { email: dto.email.trim() }),

  // Petición HTTP POST /api/auth/verify-otp
  verifyOtp: (dto: VerifyOtpDto): Promise<{ verified: boolean }> => apiClient.post<{ verified: boolean }>("/api/auth/verify-otp", { email: dto.email.trim(), otp: dto.otp.trim() }),

  // Petición HTTP POST /api/auth/signup
  signUp: (dto: SignUpDto): Promise<User> => apiClient.post<User>("/api/auth/signup", dto),

  // Petición HTTP POST /api/auth/signin
  signIn: (dto: SignInDto): Promise<AuthSession> => apiClient.post<AuthSession>("/api/auth/signin", dto),

  // Petición HTTP PUT /api/auth/restore-password
  restorePassword: (dto: RestorePasswordDto): Promise<{ message: string }> => apiClient.put<{ message: string }>("/api/auth/restore-password", dto),

  // Petición HTTP PUT /api/auth/update-user
  updateUser: (dto: UpdateUserDto): Promise<User> => apiClient.put<User>("/api/auth/update-user", { id: dto.id, data: { name: dto.name, last_name: dto.last_name }, name: dto.name, last_name: dto.last_name }),

  // Petición HTTP DELETE /api/auth/delete-user
  deleteUser: (email: string): Promise<{ message: string }> => apiClient.delete<{ message: string }>("/api/auth/delete-user", { email }),
};
