import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { SideBarFormat } from './core/components/side-bar-format';
import { SiteHeader } from './core/components/site-header';
import { useAuth } from './features/auth/presentation/hooks/useAuth';
import { ConfirmationPage } from './features/auth/presentation/pages/confirmation-page';
import { ForgotPasswordPage } from './features/auth/presentation/pages/forgot-password-page';
import { LandingPage } from './features/auth/presentation/pages/landing-page';
import { ProfilePage } from './features/auth/presentation/pages/profile-page';
import { ResetPasswordPage } from './features/auth/presentation/pages/reset-password-page';
import { SignInPage } from './features/auth/presentation/pages/signin-page';
import { SignUpPage } from './features/auth/presentation/pages/signup-page';
import { DashboardPage } from './features/deposit/presentation/pages/dashboard-page';
import { DepositPage } from './features/deposit/presentation/pages/deposit-page';
import { AddDepositPage } from './features/deposit/presentation/pages/add_deposit-page';
import { PrivacyPage } from './features/support/presentation/pages/privacy-page';
import { SupportPage } from './features/support/presentation/pages/support-page';
import './App.css';
import DetailsDepositPage from './features/deposit/presentation/pages/details_deposit-page';

// Layout público (Landing y Auth) con cabecera superior
function PublicLayout() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}

// Evita mostrar login/registro si ya existe sesión activa
function GuestGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

// Layout interno protegido (Dashboard y módulos de la app) con barra lateral
function AppLayout() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/signin" replace />;

  return (
    <div className="app-dashboard-shell">
      <SideBarFormat />
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Rutas públicas con cabecera superior */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<GuestGuard><SignInPage /></GuestGuard>} />
          <Route path="/signup" element={<GuestGuard><SignUpPage /></GuestGuard>} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Route>

        {/* Rutas internas con barra lateral y sin cabecera superior */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/deposit" element={<DepositPage />} />
          <Route path="/deposit/new" element={<AddDepositPage />} />
          <Route path="/deposit/:id" element={<DetailsDepositPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/support" element={<SupportPage />} />
        </Route>

        {/* Redirección para cualquier ruta no encontrada */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
