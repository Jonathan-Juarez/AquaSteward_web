import React from 'react';
import styles from './button-format.module.css';

export type ButtonFormatVariant = "primary" | "secondary" | "outline" | "ghost" | "icon" | "danger";
export type ButtonFormatSize = "normal" | "lg";

export interface ButtonFormatProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonFormatVariant;
  size?: ButtonFormatSize;
  fullWidth?: boolean;
  isLoading?: boolean;
}

// Botón reutilizable con soporte para variantes, tamaños y estado de carga (Equivalente a button_format.dart)
export function ButtonFormat({ children, variant = "primary", size = "normal", fullWidth = false, isLoading = false, className, disabled, ...rest }: ButtonFormatProps) {
  const classNames = [
    styles.button,
    styles[variant],
    size === "lg" ? styles.lg : "",
    fullWidth ? styles.fullWidth : "",
    isLoading ? styles.loading : "",
    className || "",].filter(Boolean).join(" ");

  return (
    <button className={classNames} disabled={disabled || isLoading} {...rest}>
      {isLoading ? "Cargando..." : children}
    </button>
  );
}
