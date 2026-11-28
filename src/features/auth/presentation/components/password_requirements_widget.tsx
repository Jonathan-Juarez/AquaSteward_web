import { AppValidators } from '../../../../core/utils/app_validators';
import styles from './password_requirements_widget.module.css';

// Barra progresiva de fortaleza de contraseña
export function PasswordRequirementsWidget({ password }: { password: string }) {
  const checks = [
    { ok: AppValidators.hasMinLength(password), label: '8+ caracteres' },
    { ok: AppValidators.hasLowercase(password), label: 'minúscula' },
    { ok: AppValidators.hasUppercase(password), label: 'mayúscula' },
    { ok: AppValidators.hasNumber(password), label: 'número' },
    { ok: AppValidators.hasSpecialChar(password), label: 'símbolo' },
  ];
  const passed = checks.filter((c) => c.ok).length;
  const tone = passed <= 2 ? styles.weak : passed < 5 ? styles.medium : styles.strong;
  const missing = checks.filter((c) => !c.ok).map((c) => c.label);

  return (
    <div className={styles.wrapper}>
      <div className={styles.bars}>
        {checks.map((_, i) => <span key={i} className={`${styles.bar} ${i < passed ? tone : ''}`} />)}
      </div>
      <span className={`${styles.hint} ${passed === 5 ? styles.hintStrong : ''}`}>
        {passed === 5 ? 'Contraseña segura' : `Falta: ${missing.join(', ')}`}
      </span>
    </div>
  );
}

export default PasswordRequirementsWidget;
