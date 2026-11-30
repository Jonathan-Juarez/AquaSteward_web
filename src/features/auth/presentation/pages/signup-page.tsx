import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppValidators } from '../../../../core/utils/app_validators';
import { useAuth } from '../hooks/useAuth';
import { PasswordRequirementsWidget } from '../components/password_requirements_widget';

// Página de registro con un solo objeto de estado para el formulario
export function SignUpPage() {
  const navigate = useNavigate();
  const { sendOtp, isLoading, error } = useAuth();
  const [form, setForm] = useState({ name: '', lastName: '', email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await sendOtp(form.email)) {
      navigate('/confirmation', { state: { name: form.name.trim(), last_name: form.lastName.trim(), email: form.email.trim(), password: form.password, flow: 'signup' } });
    }
  };

  return (
    <ContainerFormat isAuth>
      <header className="form-header"><h2>Crear Cuenta</h2><p>Regístrate para comenzar a monitorear tus depósitos</p></header>
      {error && <SnackBarFormat message={error} type="error" />}

      <form onSubmit={handleSubmit} autoComplete="off" className="form-content">
        <div className="form-content-horizontal">
          <TextFieldFormat label="Nombre" placeholder="Caleph" autoComplete="off" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} maxLength={20} validator={AppValidators.validateRequired} />
          <TextFieldFormat label="Apellido" placeholder="Rodríguez" autoComplete="off" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} maxLength={20} validator={AppValidators.validateRequired} />
        </div>
        <TextFieldFormat label="Correo Electrónico" type="email" placeholder="usuario@ejemplo.com" autoComplete="off" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} maxLength={40} validator={AppValidators.validateEmail} />
        <TextFieldFormat label="Contraseña" type="password" placeholder="••••••••" autoComplete="new-password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} maxLength={30} validator={AppValidators.validatePassword} />
        {form.password.length > 0 && <PasswordRequirementsWidget password={form.password} />}
        <ButtonFormat type="submit" variant="primary" fullWidth isLoading={isLoading}>Continuar</ButtonFormat>
        <div className="form-footer"><p>¿Ya tienes cuenta?</p><ButtonFormat type="button" variant="ghost" onClick={() => navigate('/signin')}>Inicia sesión</ButtonFormat></div>
      </form>
    </ContainerFormat>
  );
}

export default SignUpPage;
