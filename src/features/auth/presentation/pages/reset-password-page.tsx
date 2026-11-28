import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppValidators } from '../../../../core/utils/app_validators';
import { type ConfirmationFlowState, useAuth } from '../hooks/useAuth';
import { PasswordRequirementsWidget } from '../components/password_requirements_widget';

// Pantalla para ingresar y guardar la nueva contraseña tras verificar el OTP
export function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as ConfirmationFlowState) || {};
  const { restorePassword, isLoading, error } = useAuth();
  const [password, setPassword] = useState("");

  // Redirige al inicio de sesión si no se cuenta con el correo verificado
  useEffect(() => {
    if (!state.email) { navigate("/signin", { replace: true }) }
  }, [state.email, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state.email && await restorePassword({ email: state.email, password })) { navigate("/signin", { replace: true }) }
  };

  return (
    <ContainerFormat isAuth>
      <header className="form-header">
        <h2>Nueva Contraseña</h2>
        <p>Define una contraseña segura para tu cuenta</p>
      </header>

      {error && <SnackBarFormat message={error} type="error" />}

      <form onSubmit={handleSubmit} className="form-content">
        <TextFieldFormat label="Nueva Contraseña" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} maxLength={30} validator={AppValidators.validatePassword} />

        {password.length > 0 && <PasswordRequirementsWidget password={password} />}

        <ButtonFormat type="submit" variant="primary" fullWidth isLoading={isLoading}>Guardar Contraseña</ButtonFormat>

        <div className="form-footer">
          <ButtonFormat type="button" variant="ghost" onClick={() => navigate("/signin")}>Cancelar</ButtonFormat>
        </div>
      </form>
    </ContainerFormat>
  );
}

export default ResetPasswordPage;
