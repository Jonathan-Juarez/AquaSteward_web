# AquaSteward Web

AquaSteward es un sistema que resuelve la problemática de la mala gestión del agua, tanto en su desperdicio como en su calidad (pH y la turbidez). El monitoreo no lo realiza solo, sino que se le ofrece al usuario la capacidad de trabajar en conjunto con otros individuos mediante sus dispositivos móviles y acceso a internet, cada uno con un rol determinado (analista, administrador y propietario), por lo que el usuario objetivo no presenta limitaciones de edad o nivel educativo para su uso básico. Sin embargo, para el uso avanzado, es necesario que el usuario tenga conocimientos sobre la ciencia de datos y un nivel educativo medio superior en adelante.

## Aplicaciones
- **Frontend (Web):** Cliente app web desarrollado con React, TypeScript y Vite enfocado en el monitoreo de depósitos, analítica en pantalla completa y enlace de descarga de la aplicación móvil.
- **Backend:** Servidor API REST y WebSockets (Socket.IO) para las lecturas de sensores en tiempo real.

## Estado Actual
- Configuración inicial del proyecto con React 19, TypeScript y Vite.
- Estructura base del proyecto basada en funcionalidades (core y features).
- Implementación de la Landing Page con accesos de navegación y enlace de descarga de la aplicación móvil.

### Por realizar:
- Implementación de formularios de inicio de sesión y registro de usuarios.
- Panel de monitoreo de depósitos en tiempo real.
- Gráficas de tendencias históricas.
- Exportación de reportes en formato PDF y CSV.

## Requisitos
- **Node.js:** Versión recomendada 22.x LTS, probada con la v22.22.0.
- **npm:** Versión recomendada 11.x, probada con la v11.6.2.
- **Navegador web:** Para la visualización de la aplicación web.

## Instalación
Clonar el repositorio y ubicarse en el directorio del cliente web:

```bash
cd c:\aqua_steward_web\web
npm install
```

## Variables de ambiente
Crear un archivo .env en la raíz del proyecto web (c:\aqua_steward_web\web\.env) tomando como base el siguiente formato:

```env
# URL de la API
URL=https://aquasteward.apps.isdapps.uk
```

## Ejecución en desarrollo
Para levantar el servidor de desarrollo local con recarga rápida en caliente (HMR):

```bash
npm run dev
```

El servidor estará disponible por defecto en: http://localhost:5173.

## Comprobación funcional
1. Abrir el navegador en http://localhost:5173.
2. Verificar que se visualice la cabecera con el nombre **AquaSteward**.
3. Confirmar que el enlace **Instalar App** redirija correctamente a Google Play Store (https://play.google.com/store/apps/details?id=com.aquasteward.app).
4. Probar la navegación entre las vistas preliminares de *Iniciar Sesión*, *Registrarse*

## Compilación
Para generar el paquete optimizado para producción:

```bash
npm run build
```

Para ejecutar en desarollo

```bash
npm run dev
```

## Limitaciones actuales
- Los módulos de inicio de sesión funciona, pero falta el de registro para implementar el otp.
- No se cuenta aún con la conexión activa por WebSockets para la recepción continua de parámetros de sensores.
- La exportación de datos en formatos PDF y CSV está pendiente de integración en el módulo de reportes.
