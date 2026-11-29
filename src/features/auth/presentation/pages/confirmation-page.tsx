import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppValidators } from '../../../../core/utils/app_validators';
import { type ConfirmationFlowState, useAuth } from '../hooks/useAuth';

// Pantalla de confirmación de código OTP y culminación del flujo de registro o recuperación
export function ConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as ConfirmationFlowState) || {};
  const { confirmOtp, sendOtp, isLoading, error, success } = useAuth();
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);

  // Redirige al inicio de sesión si no hay correo en el estado de navegación
  useEffect(() => {
    if (!state.email) { navigate("/signin", { replace: true }) }
  }, [state.email, navigate]);

  const updateDigit = (index: number, value: string) => {
    const next = [...digits];
    next[index] = value;
    setDigits(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await confirmOtp(digits.join(""), state)) {
      navigate(state.flow === "reset_password" ? "/reset-password" : "/dashboard", { replace: true, state: { email: state.email } });
    } else {
      setDigits(["", "", "", ""]);
    }
  };

  return (
    <ContainerFormat isAuth>
      <header className="form-header">
        <h2>Confirmar Código</h2>
        <p>Ingresa el código de 4 dígitos enviado a {state.email}</p>
      </header>

      {error && <SnackBarFormat message={error} type="error" />}
      {success && <SnackBarFormat message={success} type="success" />}

      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-content-horizontal">
          {digits.map((digit, index) => (
            <TextFieldFormat key={index} value={digit} maxLength={1} autoFocus={index === 0} disabled={isLoading} onChange={(e) => updateDigit(index, e.target.value)} validator={AppValidators.validateRequired} />
          ))}
        </div>

        <ButtonFormat type="submit" variant="primary" fullWidth isLoading={isLoading}>Confirmar</ButtonFormat>

        <div className="form-footer">
          <p>¿No recibiste el código?</p>
          <ButtonFormat type="button" variant="ghost" onClick={() => { setDigits(["", "", "", ""]); if (state.email) sendOtp(state.email, true); }} disabled={isLoading}>Reenviar</ButtonFormat>
        </div>
      </form >
    </ContainerFormat >
  );
}

export default ConfirmationPage;
