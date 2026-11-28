import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TabBarFormat, type TabItem } from '../../../../core/components/tab-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { AppValidators } from '../../../../core/utils/app_validators';
import styles from '../../../auth/presentation/pages/profile-page.module.css';

const SUPPORT_EMAIL = 'jonathan.juarez@ulv.edu.mx';
const HELP_TABS: TabItem[] = [{ id: 'faq', label: 'Preguntas frecuentes' }, { id: 'manual', label: 'Manual' }];

const FAQ_ITEMS = [
  { q: '1. ¿Qué significa la turbidez del agua?', a: 'La turbidez indica la cantidad de partículas presentes en el agua. Un valor alto puede afectar la calidad.' },
  { q: '2. ¿Qué significa el pH del agua?', a: 'El pH indica la acidez o alcalinidad del agua. Un valor alto puede afectar la calidad.' },
  { q: '3. ¿Por qué recibo notificaciones de nivel de agua?', a: 'Se envían alertas cuando el nivel se acerca al límite establecido en la configuración.' },
  { q: '4. ¿Cómo asigno límites y umbrales?', a: 'Asignando límites y umbrales al momento de crear o modificar un depósito.' },
  { q: '5. ¿Qué hago si no recibo notificaciones?', a: 'Verifica tu conexión y que las notificaciones estén activadas tanto en la app como en el sistema operativo.' },
  { q: '6. ¿Con qué frecuencia se actualizan las lecturas?', a: 'Los sensores envían datos en tiempo real, con un tiempo de actualización de 5 segundos.' },
];

const MANUAL_ITEMS = [
  { q: '1. Roles y Permisos del Depósito', a: 'AquaSteward organiza la colaboración según 3 roles jerárquicos:\n• Analista: Monitoreo activo. Puede visualizar lecturas, registros y alertas, consultar miembros del equipo, generar reportes y exportar registros.\n• Administrador: Incluye los permisos de Analista, más la capacidad de editar la configuración del depósito, gestionar miembros (invitar y eliminar usuarios) y administrar notificaciones.\n• Propietario: Incluye todos los permisos anteriores y es el único con facultad para eliminar el depósito.' },
  { q: '2. Cómo agregar un nuevo Depósito', a: 'Cualquier usuario puede registrar un nuevo depósito de agua:\n1. Ve a la sección Depósitos y presiona el botón de Agregar depósito.\n2. Datos Generales: Ingresa el nombre y la ubicación del depósito.\n3. Sensores: Configura los sensores instalados (Nivel, pH, Turbidez).\n4. Rangos de Alerta: Establece los límites mínimos y máximos para recibir alertas cuando los valores salgan de los parámetros de seguridad.' },
  { q: '3. Gestión de Miembros e Invitaciones', a: 'Para colaborar en la supervisión de depósitos:\n• Enviar Invitación: El Propietario o Administrador ingresa el correo del usuario y le asigna un rol (Administrador o Analista).\n• Responder Invitación: El usuario invitado recibe la notificación en la app donde puede aceptar o rechazar la solicitud.\n• Gestión de Equipo: Administradores y Propietarios pueden modificar roles o eliminar miembros desde la sección de Miembros.' },
  { q: '4. Monitoreo, Alertas y Reportes', a: 'Supervisión integral de la calidad del agua:\n• Lecturas y Registros: Consulta el estado en tiempo real y el historial de nivel, pH y turbidez.\n• Alertas: Recibe y gestiona notificaciones cuando una medida exceda los rangos configurados.\n• Reportes: Genera reportes de estado y exporta registros para análisis o auditoría.' },
];

// Pantalla unificada de soporte: preguntas frecuentes, manual y contacto
export function SupportPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'faq' | 'manual'>('faq');
  const [contact, setContact] = useState({ subject: '', message: '' });
  const [feedback, setFeedback] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(contact.subject.trim())}&body=${encodeURIComponent(contact.message.trim())}`;
    setFeedback('Abriendo tu cliente de correo para enviar el mensaje.');
    setContact({ subject: '', message: '' });
  };

  return (
    <section>
      <header className="page-header">
        <h2>Soporte y ayuda</h2>
        <p>Preguntas frecuentes, manual de usuario y contacto directo</p>
      </header>

      <SnackBarFormat message={feedback} type="success" />
      <button type="button" className={styles.backLink} onClick={() => navigate('/profile')}>← Volver a Perfil</button>

      <div className={styles.layout}>
        <ContainerFormat variant="primary">
          <div className="row-between mb-20">
            <h3>{tab === 'faq' ? 'Preguntas frecuentes' : 'Manual de usuario'}</h3>
            <TabBarFormat tabs={HELP_TABS} activeTab={tab} onChange={(id) => setTab(id as 'faq' | 'manual')} />
          </div>
          {(tab === 'faq' ? FAQ_ITEMS : MANUAL_ITEMS).map((item) => (
            <details key={item.q} className={styles.faqItem}><summary>{item.q}</summary><p className={styles.faqAnswer}>{item.a}</p></details>
          ))}
        </ContainerFormat>

        <ContainerFormat variant="primary">
          <form onSubmit={handleSend} className="col-gap">
            <div><h3>Contactar soporte</h3><p>Envía un correo directo a {SUPPORT_EMAIL}</p></div>
            <TextFieldFormat label="Asunto" maxLength={100} value={contact.subject} onChange={(e) => setContact((c) => ({ ...c, subject: e.target.value }))} validator={AppValidators.validateRequired} required />
            <TextFieldFormat multiline label="Mensaje" maxLength={1000} value={contact.message} onChange={(e) => setContact((c) => ({ ...c, message: e.target.value }))} validator={AppValidators.validateRequired} placeholder="Describe tu duda o problema..." required />
            <ButtonFormat type="submit" variant="primary" fullWidth><AppIcon.email /> Enviar</ButtonFormat>
          </form>
        </ContainerFormat>
      </div>
    </section>
  );
}

export default SupportPage;
