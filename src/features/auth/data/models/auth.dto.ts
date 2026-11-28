// DTOs (Data Transfer Objects) para peticiones de autenticación (/api/auth)

export interface SignInDto {
  email: string;
  password: string;
}

export interface SignUpDto {
  name: string;
  last_name?: string;
  email: string;
  password: string;
}

export interface SendOtpDto {
  email: string;
}

export interface VerifyOtpDto {
  email: string;
  otp: string;
}

export interface RestorePasswordDto {
  email: string;
  password: string;
}

export interface UpdateUserDto {
  id: string;
  name?: string;
  last_name?: string;
}

export interface DeleteUserDto {
  email: string;
}
