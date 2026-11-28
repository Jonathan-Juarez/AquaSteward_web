// Validador centralizado de formularios replicado de lib/core/utils/app_validators.dart
export class AppValidators {
  // Validador para campos requeridos
  static validateRequired(value?: string | null): string | null {
    return value == null || value.trim().length === 0 ? "El campo es requerido" : null;
  }

  // Validador de números
  static validateNumber(value?: string | null): string | null {
    if (value == null || value.trim().length === 0) { return "El campo es requerido" }
    const numberRegex = /^[0-9]+(\.[0-9]+)?$/;
    return !numberRegex.test(value.trim()) ? "Ingresa un número válido" : null;
  }

  // Validador de correo electrónico
  static validateEmail(value?: string | null): string | null {
    if (value == null || value.trim().length === 0) { return "El campo es requerido" }
    const emailRegex = /^[-!#$%&'*+/0-9=?A-Z^_a-z{|}~](\.?[-!#$%&'*+/0-9=?A-Z^_a-z`{|}~])*@[a-zA-Z0-9](-*\.?[a-zA-Z0-9])*\.[a-zA-Z](-?[a-zA-Z0-9])+$/;
    return !emailRegex.test(value.trim()) ? "Ingresa un correo electrónico válido" : null;
  }

  // Métodos de evaluación individual para los requisitos de contraseña
  static hasMinLength(pwd: string): boolean { return pwd.length >= 8 }
  static hasUppercase(pwd: string): boolean { return /[A-Z]/.test(pwd) }
  static hasLowercase(pwd: string): boolean { return /[a-z]/.test(pwd) }
  static hasNumber(pwd: string): boolean { return /\d/.test(pwd) }
  static hasSpecialChar(pwd: string): boolean { return /[\W_]/.test(pwd) }

  // Validador de contraseña general
  static validatePassword(value?: string | null): string | null {
    if (value == null || value.trim().length === 0) { return "El campo es requerido" }
    const isValid = AppValidators.hasMinLength(value) && AppValidators.hasLowercase(value) && AppValidators.hasUppercase(value) && AppValidators.hasNumber(value) && AppValidators.hasSpecialChar(value);
    return !isValid ? "La contraseña no cumple con los requisitos mínimos" : null;
  }

  // Validador de Dirección MAC
  static validateMac(value?: string | null): string | null {
    if (value == null || value.trim().length === 0) { return "El campo es requerido" }
    const trimmed = value.trim();
    const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
    const rawHexRegex = /^[0-9A-Fa-f]{12}$/;
    return !(macRegex.test(trimmed) || rawHexRegex.test(trimmed)) ? "Ingresa una dirección MAC válida" : null;
  }
}
