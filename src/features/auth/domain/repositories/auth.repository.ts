import type { AuthSession, User } from '../entities/auth.entity';
import type { RestorePasswordDto, SendOtpDto, SignInDto, SignUpDto, UpdateUserDto, VerifyOtpDto } from '../../data/models/auth.dto';

// Contrato de operaciones de autenticación.
export interface AuthRepository {
  sendOtp(dto: SendOtpDto): Promise<{ message?: string }>;
  verifyOtp(dto: VerifyOtpDto): Promise<boolean>;
  signIn(dto: SignInDto): Promise<AuthSession>;
  signUp(dto: SignUpDto): Promise<User>;
  restorePassword(dto: RestorePasswordDto): Promise<{ message: string }>;
  updateUser(dto: UpdateUserDto): Promise<User>;
  deleteUser(email: string): Promise<{ message: string }>;
  getCurrentUser(): User | null;
  logout(): void;
}
