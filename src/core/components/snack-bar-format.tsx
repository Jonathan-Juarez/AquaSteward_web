import { useEffect, useState } from 'react';
import styles from './snack-bar-format.module.css';

export interface SnackBarFormatProps {
  message: string;
  type?: "success" | "error" | "info";
}

// Muestra notificaciones flotantes de retroalimentación (Equivalente a snack_bar_format.dart)
export function SnackBarFormat({ message, type = "info" }: SnackBarFormatProps) {
  const [visible, setVisible] = useState(Boolean(message));

  useEffect(() => {
    setVisible(Boolean(message));
    if (!message) return;
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, [message]);

  if (!message || !visible) return null;

  return (
    <div className={`${styles.snackbar} ${styles[type]}`} role={type === "error" ? "alert" : "status"}>
      <span>{message}</span>
      <button type="button" className={styles.closeBtn} onClick={() => setVisible(false)} aria-label="Cerrar">×</button>
    </div>
  );
}
