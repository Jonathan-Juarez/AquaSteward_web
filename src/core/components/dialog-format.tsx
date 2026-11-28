import { useEffect } from 'react';
import { ButtonFormat } from './button-format';
import { ContainerFormat } from './container-format';
import styles from './dialog-format.module.css';

export interface DialogFormatProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

// Diálogo emergente reutilizable para confirmaciones de acciones críticas
export function DialogFormat({ open, title, message, confirmLabel = 'Confirmar', cancelLabel = 'Cancelar', danger = false, isLoading = false, icon, onConfirm, onCancel }: DialogFormatProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !isLoading) onCancel(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, isLoading, onCancel]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={() => !isLoading && onCancel()} role="dialog" aria-modal="true" aria-label={title}>
      <ContainerFormat variant="primary" className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div className="col-gap">
          <div className={styles.header}>
            {icon && <div className={`${styles.iconBox} ${danger ? styles.iconBoxDanger : ''}`}>{icon}</div>}
            <h3>{title}</h3>
          </div>
          <p>{message}</p>
          <div className="row-end">
            <ButtonFormat variant="secondary" onClick={onCancel} disabled={isLoading}>{cancelLabel}</ButtonFormat>
            <ButtonFormat variant={danger ? 'danger' : 'primary'} onClick={onConfirm} isLoading={isLoading}>{confirmLabel}</ButtonFormat>
          </div>
        </div>
      </ContainerFormat>
    </div>
  );
}
