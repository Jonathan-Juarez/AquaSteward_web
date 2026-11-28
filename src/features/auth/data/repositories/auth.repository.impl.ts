import { authStorage } from '../../../../core/storage/auth_storage';
import type { AuthSession, User } from '../../domain/entities/auth.entity';
import type { AuthRepository } from '../../domain/repositories/auth.repository';
import { AuthDataSource } from '../sources/auth.datasource';
import type { RestorePasswordDto, SendOtpDto, SignInDto, SignUpDto, UpdateUserDto, VerifyOtpDto } from '../models/auth.dto';

// Implementación del repositorio de autenticación conectando DataSource y Storage
export class AuthRepositoryImpl implements AuthRepository {
  async sendOtp(dto: SendOtpDto): Promise<{ message?: string }> { return AuthDataSource.sendOtp(dto) }

  async verifyOtp(dto: VerifyOtpDto): Promise<boolean> {
    const res = await AuthDataSource.verifyOtp(dto);
    return res.verified === true;
  }

  async signIn(dto: SignInDto): Promise<AuthSession> {
    const session = await AuthDataSource.signIn(dto);
    if (session.token) { authStorage.setToken(session.token) }
    if (session.user) { authStorage.setUser(session.user) }
    return session;
  }

  async signUp(dto: SignUpDto): Promise<User> { return AuthDataSource.signUp(dto) }

  restorePassword(dto: RestorePasswordDto): Promise<{ message: string }> { return AuthDataSource.restorePassword(dto) }

  async updateUser(dto: UpdateUserDto): Promise<User> {
    const user = await AuthDataSource.updateUser(dto);
    const current = authStorage.getUser<User>();
    const merged = { ...current, ...user, token: current?.token };
    authStorage.setUser(merged);
    return merged;
  }

  async deleteUser(email: string): Promise<{ message: string }> {
    const res = await AuthDataSource.deleteUser(email);
    this.logout();
    return res;
  }

  getCurrentUser(): User | null { return authStorage.getUser<User>() }

  logout(): void { authStorage.clearSession() }
}
