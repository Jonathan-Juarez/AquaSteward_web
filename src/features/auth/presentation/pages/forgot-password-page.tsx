import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppValidators } from '../../../../core/utils/app_validators';
import { useAuth } from '../hooks/useAuth';

// Pantalla para solicitar la recuperación de contraseña enviando un código OTP
export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sendOtp, isLoading, error } = useAuth();
  const [email, setEmail] = useState((location.state as { email?: string })?.email || "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await sendOtp(email)) { navigate("/confirmation", { state: { email: email.trim(), flow: "reset_password" } }) }
  };

  return (
    <ContainerFormat isAuth>
      <header className="form-header">
        <h2>Recuperar Contraseña</h2>
        <p>Ingresa tu correo para recibir un código de verificación</p>
      </header>

      {error && <SnackBarFormat message={error} type="error" />}

      <form onSubmit={handleSubmit} className="form-content">
        <TextFieldFormat label="Correo Electrónico" type="email" placeholder="usuario@ejemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={40} validator={AppValidators.validateEmail} />
        <ButtonFormat type="submit" variant="primary" fullWidth isLoading={isLoading}>Enviar Código</ButtonFormat>

        <div className="form-footer">
          <ButtonFormat type="button" variant="ghost" onClick={() => navigate("/signin")}>Volver</ButtonFormat>
        </div>
      </form>
    </ContainerFormat>
  );
}

export default ForgotPasswordPage;
