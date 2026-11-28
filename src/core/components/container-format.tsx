import React from 'react';
import styles from './container-format.module.css';

export type ContainerVariant = "primary" | "secondary" | "default" | "contrast";

export interface ContainerFormatProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ContainerVariant; isAuth?: boolean;
}

// Envuelve el contenido en un contenedor estándar de la aplicación
export function ContainerFormat({ variant = "primary", isAuth = false, children, className, ...rest }: ContainerFormatProps) {
  const isSecondary = variant === "secondary" || variant === "contrast";

  const classNames = [
    styles.container,
    isSecondary ? styles.secondary : styles.primary,
    isAuth ? styles.auth : "",
    className || "",
  ].filter(Boolean).join(" ");

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
}
