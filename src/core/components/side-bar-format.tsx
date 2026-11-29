import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NotificationPanel } from '../../features/notification/presentation/components/notification-panel';
import { useNotifications } from '../../features/notification/presentation/hooks/useNotifications';
import { AppIcon } from '../theme/app_icon';
import styles from './side-bar-format.module.css';

export interface SideBarItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const mainItems: SideBarItem[] = [
  { path: "/dashboard", label: "Inicio", icon: <AppIcon.dashboard /> },
  { path: "/deposit", label: "Depósitos", icon: <AppIcon.deposit /> },
];

// Barra lateral de navegación con ventana flotante de notificaciones
export function SideBarFormat() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showAlerts, setShowAlerts] = useState(false);
  const notificationState = useNotifications();
  const unreadCount = notificationState.notifications.filter((n) => n.state === 'activa').length;

  // Cierra la ventana flotante al navegar o presionar Escape
  useEffect(() => { setShowAlerts(false); }, [location.pathname]);
  useEffect(() => {
    if (!showAlerts) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShowAlerts(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showAlerts]);

  const renderItem = (item: SideBarItem) => {
    const isActive = !showAlerts && (location.pathname === item.path || location.pathname.startsWith(`${item.path}/`));
    return (
      <button key={item.path} type="button" onClick={() => navigate(item.path)} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
        {item.icon}
        <span className={styles.label}>{item.label}</span>
      </button>
    );
  };

  return (
    <>
      <aside className={styles.sidebar} aria-label="Navegación lateral de la aplicación">
        <button className={styles.brand} type="button" onClick={() => navigate("/")} aria-label="Ir a la página principal">
          <img src="/logo_C_AquaSteward.webp" alt="AquaSteward" className={styles.brandLogo} />
        </button>

        <nav className={styles.nav}>
          {mainItems.map(renderItem)}
          <button type="button" onClick={() => setShowAlerts((v) => !v)} className={`${styles.navItem} ${showAlerts ? styles.active : ''}`}>
            <span className={styles.iconWrap}>
              <AppIcon.notification />
              {unreadCount > 0 && <span className={styles.badge}>{unreadCount > 99 ? '99+' : unreadCount}</span>}
            </span>
            <span className={styles.label}>Alertas</span>
          </button>
        </nav>

        <div className={styles.footer}>
          <button type="button" onClick={() => navigate("/profile")} className={`${styles.navItem} ${!showAlerts && location.pathname === "/profile" ? styles.active : ''}`} aria-label="Perfil y preferencias">
            <AppIcon.profile />
            <span className={styles.label}>Perfil</span>
          </button>
        </div>
      </aside>

      {/* Ventana flotante de notificaciones sin salir de la pantalla actual */}
      {showAlerts && (
        <>
          <div className={styles.alertsBackdrop} onClick={() => setShowAlerts(false)} />
          <div className={styles.alertsPopover} role="dialog" aria-label="Notificaciones">
            <NotificationPanel {...notificationState} />
          </div>
        </>
      )}
    </>
  );
}
