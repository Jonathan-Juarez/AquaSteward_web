import { useNavigate } from 'react-router-dom';
import { ContainerFormat } from '../../../../core/components/container-format';
import styles from '../../../auth/presentation/pages/profile-page.module.css';

interface PolicySection {
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  links?: { label: string; url: string }[];
}

const SECTIONS: PolicySection[] = [
  {
    title: '1. ¿Qué información se recopila?',
    paragraphs: ['Para proporcionar las funciones de monitoreo y gestión de agua, la aplicación recopila la siguiente información proporcionada por el usuario al registrarse y configurar el sistema:'],
    bullets: [
      { label: 'Datos de Cuenta:', text: 'Nombre completo, correo electrónico y contraseña cifrada de forma segura.' },
      { label: 'Datos de Depósitos y Dispositivos IoT:', text: 'Nombres de depósitos, dimensiones físicas, coordenadas de ubicación del depósito, límites de alertas y el identificador (dirección MAC) del kit con los sensores.' },
      { label: 'Lecturas de Calidad de Agua:', text: 'Mediciones periódicas de nivel de agua, pH y turbidez.' },
      { label: 'Datos de Equipo:', text: 'Direcciones de correo e invitaciones para colaborar con otros miembros bajo roles específicos (propietario, administrador o analista).' },
    ],
  },
  {
    title: '2. ¿Cómo se utiliza la información?',
    paragraphs: ['La información obtenida se emplea exclusivamente para el funcionamiento interno de la plataforma, específicamente para:'],
    bullets: [
      { text: 'Mostrar el estado de los depósitos de agua, tanto en tiempo real como en sus registros históricos.' },
      { text: 'Emitir notificaciones de alerta ante variaciones críticas en el nivel, pH o turbidez.' },
      { text: 'Gestionar los permisos de acceso y control de los miembros del equipo de trabajo.' },
      { text: 'Permitir la generación de reportes detallados en formatos PDF y exportaciones CSV.' },
    ],
  },
  {
    title: '3. Compartición de Datos y Prácticas de Privacidad',
    paragraphs: [
      'AquaSteward no vende, alquila ni comparte los datos personales con empresas de análisis, redes publicitarias u otros terceros para fines comerciales.',
      'Para garantizar esta privacidad, la plataforma establece las siguientes restricciones operativas:',
    ],
    bullets: [
      { text: 'No utiliza cookies de seguimiento ni herramientas para rastrear el comportamiento del usuario fuera de la aplicación.' },
      { text: 'No recopila datos de ubicación GPS precisa en tiempo real para rastreo continuo; la geolocalización del dispositivo únicamente se consulta bajo solicitud expresa del usuario para ubicar un depósito en el mapa.' },
      { text: 'No emplea tecnologías de Inteligencia Artificial (IA) orientadas a la elaboración de perfiles.' },
    ],
    links: [
      { label: 'Política de Privacidad de Firebase (Google)', url: 'https://firebase.google.com/support/privacy' },
      { label: 'Política de Privacidad de Stripe', url: 'https://stripe.com/privacy' },
    ],
  },
  {
    title: '4. Retención de Datos y Derechos del Usuario',
    paragraphs: ['Los datos personales se conservan únicamente mientras la cuenta del usuario permanezca activa. El titular de la información tiene control total sobre sus datos y cuenta con los siguientes derechos:'],
    bullets: [
      { label: 'Acceso y Actualización:', text: 'Es posible consultar o actualizar la información del perfil y de los depósitos directamente desde la configuración de la aplicación.' },
      { label: 'Eliminación de Cuenta y Datos:', text: 'El usuario puede eliminar su cuenta de manera directa y completa desde la aplicación. Alternativamente, puede enviar un correo a jonathan.juarez@ulv.edu.mx con el asunto "Eliminar cuenta" para borrar definitivamente su perfil y todo su historial.' },
    ],
  },
  {
    title: '5. Seguridad de la Información',
    paragraphs: ['Se implementan rigurosas medidas de seguridad técnicas para proteger los datos contra accesos no autorizados. Esto incluye el almacenamiento cifrado de contraseñas mediante algoritmos hash seguros (bcrypt) y comunicación cifrada en tránsito mediante protocolos seguros (HTTPS, WebSockets).'],
  },
  {
    title: '6. Publicidad',
    paragraphs: ['AquaSteward está diseñada para ser una herramienta limpia y funcional; por lo tanto, no cuenta con anuncios publicitarios de ningún tipo.'],
  },
  {
    title: '7. Cambios a esta política',
    paragraphs: ['Esta Política de Privacidad puede actualizarse o modificarse según sea necesario. Cualquier modificación significativa será notificada dentro de la aplicación y el texto actualizado se reflejará en esta misma sección.'],
  },
  {
    title: '8. Contacto',
    paragraphs: ['Para cualquier duda sobre esta Política de Privacidad o el tratamiento de los datos, el contacto es: jonathan.juarez@ulv.edu.mx.'],
  },
];

// Pantalla de Política de Privacidad integrada en el diseño global de AquaSteward
export function PrivacyPage() {
  const navigate = useNavigate();

  return (
    <section className={styles.docContainer}>
        <button type="button" className={styles.backLink} onClick={() => navigate('/')}>← Volver al inicio</button>

        <header className={styles.docHeader}>
          <h2>Política de Privacidad – AquaSteward</h2>
          <p>Última actualización: 07 de agosto de 2026</p>
        </header>

        <ContainerFormat variant="primary">
          <div className="col-gap">
            <p>Este aviso de privacidad establece el compromiso de AquaSteward con la protección de la información, explicando de manera transparente cómo se manejan, guardan y cuidan los datos personales en la plataforma.</p>

            {SECTIONS.map((sec) => (
                <div key={sec.title} className={`col-gap ${styles.docSection}`}>
                  <h3>{sec.title}</h3>
                  {sec.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                  {sec.bullets && (
                    <ul className={styles.docList}>
                      {sec.bullets.map((b) => (
                        <li key={b.text}>{b.label && <strong>{b.label} </strong>}{b.text}</li>
                      ))}
                    </ul>
                  )}
                  {sec.links && (
                    <>
                      <p>Las únicas integraciones externas de la aplicación son con Firebase Cloud Messaging (Google), utilizada estrictamente para enviar notificaciones push en tiempo real sobre alertas o cambios en depósitos compartidos, y con Stripe, encargada de procesar de forma segura los pagos y datos de envío al adquirir kits de hardware.</p>
                      <ul className={styles.docList}>
                        {sec.links.map((l) => (
                          <li key={l.url}><a className={styles.docLink} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
          ))}
              </div>
      </ContainerFormat>

        <p className="footerNote text-center">© 2026 AquaSteward – IDS.</p>
    </section>
  );
}

export default PrivacyPage;
