import type { RestorePasswordDto, SendOtpDto, SignInDto, SignUpDto, UpdateUserDto, VerifyOtpDto } from '../../data/models/auth.dto';
import type { AuthSession, User } from '../entities/auth.entity';
import type { AuthRepository } from '../repositories/auth.repository';

// Casos de uso de autenticación
export const AuthUseCases = (repository: AuthRepository) => ({
  sendOtp: (dto: SendOtpDto): Promise<{ message?: string }> => repository.sendOtp(dto),
  verifyOtp: (dto: VerifyOtpDto): Promise<boolean> => repository.verifyOtp(dto),
  signIn: (dto: SignInDto): Promise<AuthSession> => repository.signIn(dto),
  signUp: (dto: SignUpDto): Promise<User> => repository.signUp(dto),
  restorePassword: (dto: RestorePasswordDto): Promise<{ message: string }> => repository.restorePassword(dto),
  updateUser: (dto: UpdateUserDto): Promise<User> => repository.updateUser(dto),
  deleteUser: (email: string): Promise<{ message: string }> => repository.deleteUser(email),
  getCurrentUser: (): User | null => repository.getCurrentUser(),
  logout: (): void => repository.logout(),
});
