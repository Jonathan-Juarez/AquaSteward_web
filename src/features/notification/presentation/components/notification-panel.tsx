import { useState } from 'react';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { DialogFormat } from '../../../../core/components/dialog-format';
import { TabBarFormat } from '../../../../core/components/tab-bar-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { useNotifications } from '../hooks/useNotifications';
import { useTeam } from '../../../team/presentation/hooks/useTeam';
import type { NotificationItem } from '../../domain/entities/notification.entity';
import styles from './notification-panel.module.css';

type FilterId = 'todas' | 'nivel' | 'ph' | 'turbidez' | 'equipo';
const ROLE_LABELS: Record<string, string> = { owner: 'Propietario', admin: 'Administrador', analyst: 'Analista' };
const FILTERS: { id: FilterId; label: string; words?: string[] }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'nivel', label: 'Nivel', words: ['nivel', 'distancia', 'hc-sr04', 'litro'] },
  { id: 'ph', label: 'pH', words: ['ph'] },
  { id: 'turbidez', label: 'Turbidez', words: ['turbid', 'ts300b'] },
  { id: 'equipo', label: 'Equipo', words: ['equipo', 'invit', 'rol', 'miembro'] },
];

const match = (n: NotificationItem, id: FilterId) => {
  const words = FILTERS.find((f) => f.id === id)?.words;
  if (!words) return true;
  const text = `${n.type || ''} ${n.title || ''} ${n.message || ''}`.toLowerCase();
  return words.some((w) => text.includes(w));
};

const formatDate = (val?: string | Date) => {
  const d = val ? new Date(val) : null;
  return d && !isNaN(d.getTime()) ? d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
};

const getIcon = (n: NotificationItem) => {
  if (match(n, 'ph')) return <AppIcon.ph color="var(--color-parameter-ph)" />;
  if (match(n, 'turbidez')) return <AppIcon.water color="var(--color-parameter-turbidity)" />;
  if (match(n, 'nivel')) return <AppIcon.waterDrop color="var(--color-parameter-aqua)" />;
  if (match(n, 'equipo')) return <AppIcon.team color="var(--color-primary)" />;
  return <AppIcon.notification color="var(--color-primary)" />;
};

type NotificationPanelProps = ReturnType<typeof useNotifications>;

// Ventana de notificaciones e invitaciones en un solo contenedor
export function NotificationPanel({ notifications, isLoading, error, markAsRead, deleteNotification, deleteAllNotifications }: NotificationPanelProps) {
  const { invitations, isLoading: isTeamLoading, error: teamError, respondInvitation } = useTeam();
  const [filter, setFilter] = useState<FilterId>('todas');
  const [confirmClear, setConfirmClear] = useState(false);
  const [feedback, setFeedback] = useState('');

  const tabs = FILTERS.map((f) => {
    const extra = f.id === 'todas' || f.id === 'equipo' ? invitations.length : 0;
    return { id: f.id, label: `${f.label} (${notifications.filter((n) => match(n, f.id)).length + extra})` };
  });

  const shownInvitations = filter === 'todas' || filter === 'equipo' ? invitations : [];
  const shownNotifications = notifications.filter((n) => match(n, filter));
  const empty = shownInvitations.length === 0 && shownNotifications.length === 0;

  return (
    <ContainerFormat variant="primary" className={styles.panel}>
      <div className="row-between">
        <div><h3>Notificaciones</h3><p>Alertas recientes e invitaciones</p></div>
        <div className={styles.rowActions}>
          <ButtonFormat variant="icon" onClick={async () => { if (await markAsRead()) setFeedback('Todas marcadas como leídas.'); }} disabled={!notifications.some((n) => n.state === 'activa') || isLoading} title="Marcar todas leídas"><AppIcon.doneAll /></ButtonFormat>
          <ButtonFormat variant="icon" onClick={() => setConfirmClear(true)} disabled={notifications.length === 0 || isLoading} title="Eliminar todas"><AppIcon.delete /></ButtonFormat>
        </div>
      </div>

      <TabBarFormat tabs={tabs} activeTab={filter} onChange={(id) => setFilter(id as FilterId)} />

      <SnackBarFormat message={error || teamError || feedback} type={error || teamError ? 'error' : 'success'} />

      {(isLoading || isTeamLoading) && empty ? (
        <div className={styles.emptyState}><p>Cargando notificaciones...</p></div>
      ) : empty ? (
        <div className={styles.emptyState}><p>No hay notificaciones.</p></div>
      ) : (
        <div className={styles.list}>
          {shownInvitations.map((inv) => (
            <div key={inv.deposit_id} className={`${styles.row} ${styles.unread}`}>
              <AppIcon.team color="var(--color-primary)" />
              <div className={styles.rowBody}>
                <p className="font-semibold">Invitación a {inv.deposit_name}</p>
                <p>Rol asignado: {ROLE_LABELS[inv.role] || inv.role}</p>
              </div>
              <div className={styles.rowActions}>
                <ButtonFormat variant="secondary" disabled={isTeamLoading} onClick={async () => { if (await respondInvitation(inv.deposit_id, false)) setFeedback('Invitación rechazada.'); }}>Rechazar</ButtonFormat>
                <ButtonFormat variant="primary" disabled={isTeamLoading} onClick={async () => { if (await respondInvitation(inv.deposit_id, true)) setFeedback('Invitación aceptada.'); }}>Aceptar</ButtonFormat>
              </div>
            </div>
          ))}

          {shownNotifications.map((n) => (
            <div key={n.id} className={`${styles.row} ${n.state === 'activa' ? styles.unread : ''}`}>
              {getIcon(n)}
              <div className={styles.rowBody}>
                <p className="font-semibold">{n.title}</p>
                <p>{n.message}</p>
                <p>{formatDate(n.date)}</p>
              </div>
              <div className={styles.rowActions}>
                {n.state === 'activa' && <ButtonFormat variant="icon" onClick={() => markAsRead(n.id)} title="Marcar como leída"><AppIcon.done /></ButtonFormat>}
                <ButtonFormat variant="icon" onClick={() => deleteNotification(n.id)} title="Eliminar"><AppIcon.delete /></ButtonFormat>
              </div>
            </div>
          ))}
        </div>
      )}

      <DialogFormat
        open={confirmClear}
        danger
        title="Eliminar notificaciones"
        message="¿Seguro que deseas eliminar todas las notificaciones recibidas?"
        confirmLabel="Eliminar todas"
        icon={<AppIcon.delete />}
        isLoading={isLoading}
        onConfirm={async () => { setConfirmClear(false); if (await deleteAllNotifications()) setFeedback('Notificaciones eliminadas.'); }}
        onCancel={() => setConfirmClear(false)}
      />
    </ContainerFormat>
  );
}

export default NotificationPanel;
