import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppValidators } from '../../../../core/utils/app_validators';
import { useAuth } from '../hooks/useAuth';

// Página de inicio de sesión con un solo objeto de estado para el formulario
export function SignInPage() {
  const navigate = useNavigate();
  const { signIn, isLoading, error } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await signIn(form)) navigate('/dashboard', { replace: true });
  };

  return (
    <ContainerFormat isAuth>
      <header className="form-header"><h2>Iniciar Sesión</h2><p>Accede al panel de monitoreo de AquaSteward</p></header>
      {error && <SnackBarFormat message={error} type="error" />}

      <form onSubmit={handleSubmit} className="form-content">
        <TextFieldFormat label="Correo Electrónico" type="email" placeholder="calephrodriguez@ejemplo.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} maxLength={40} validator={AppValidators.validateEmail} />
        <TextFieldFormat label="Contraseña" type="password" placeholder="••••••••" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} maxLength={30} validator={AppValidators.validateRequired} />
        <ButtonFormat type="submit" variant="primary" fullWidth isLoading={isLoading}>Iniciar Sesión</ButtonFormat>
        <ButtonFormat type="button" variant="ghost" onClick={() => navigate('/forgot-password')}>¿Olvidaste tu contraseña?</ButtonFormat>
        <div className="form-footer"><p>¿No tienes cuenta?</p><ButtonFormat type="button" variant="ghost" onClick={() => navigate('/signup')}>Regístrate</ButtonFormat></div>
      </form>
    </ContainerFormat>
  );
}

export default SignInPage;
