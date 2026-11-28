import { useNavigate } from 'react-router-dom';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { useAuth } from '../hooks/useAuth';
import styles from './landing-page.module.css';

// Lista de características principales seleccionadas de la aplicación
const features = [
    { title: 'Gestión de depósitos', description: 'Definición de dimensiones y ubicación del depósito, y umbrales por sensor.', icon: <AppIcon.deposit /> },
    { title: 'Monitoreo en tiempo real', description: 'Visualización continua de nivel, pH y turbidez.', icon: <AppIcon.waterDrop color="var(--color-primary)" /> },
    { title: 'Historial de lecturas', description: 'Registro diario, semanal y mensual del nivel, pH y turbidez.', icon: <AppIcon.chart /> },
    { title: 'Sistema de alertas', description: 'Notificaciones inmediatas ante parámetros fuera de los rangos seguros.', icon: <AppIcon.notification /> },
    { title: 'Colaborativo', description: 'Colaboración con roles asignados y control de acceso por depósito.', icon: <AppIcon.team /> },
    { title: 'Reportes en PDF', description: 'Generación de reportes de historial, cumplimiento y registros críticos.', icon: <AppIcon.pdf /> },
    { title: 'Exportación de datos', description: 'Exportación de los datos brutos recibidos por los sensores.', icon: <AppIcon.csv /> },
];

// Catálogo de kits físicos disponibles para compra en Stripe
const kits = [
    { title: 'Kit modular', price: '$300 MXN', description: 'Configuración flexible para monitorear uno o dos parámetros específicos del agua.', image: '/kit-modular.svg', paymentUrl: 'https://buy.stripe.com/test_4gM5kFfgMbbSdnh4121Nu00', items: ['Elección de 1 o 2 sensores (nivel, pH o turbidez)'] },
    { title: 'Kit completo de monitoreo', price: '$1,000 MXN', description: 'Supervisión total y continua con los tres sensores esenciales integrados.', image: '/kit-completo.svg', paymentUrl: 'https://buy.stripe.com/test_14A7sN5Gc7ZGab55561Nu01', items: ['Sensor de nivel', 'Sensor de pH', 'Sensor de turbidez'] },
    { title: 'Kit controlado', price: '$1,500 MXN', description: 'Monitoreo completo con control de llenado y vaciado del depósito desde la aplicación.', image: '/kit-automatizacion.svg', paymentUrl: 'https://buy.stripe.com/test_9B6fZj6Kg1Biab55561Nu02', items: ['Tres sensores (nivel, pH y turbidez)', 'Control de bombas y dosificadores'] },
];

// Pantalla principal de bienvenida y presentación del sistema
export function LandingPage() {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <div className={styles.landingContainer}>
            {/* Sección principal en dos columnas */}
            <section className={styles.heroSection}>
                <div className={styles.heroGrid}>
                    <div className={styles.heroContent}>
                        <h1><span>El agua de tus depósitos, </span><span className={styles.titleBlue}>siempre bajo control.</span></h1>
                        <p className={styles.description}>Supervisa nivel, pH y turbidez en tiempo real, recibe alertas al instante y colabora con tu equipo desde cualquier lugar.</p>
                        <div className={styles.homeAction}>
                            <ButtonFormat size="lg" variant="primary" onClick={() => navigate(user ? '/dashboard' : '/signin')}>Acceder a plataforma <AppIcon.arrowRight /></ButtonFormat>
                            {!user && <ButtonFormat size="lg" variant="secondary" onClick={() => navigate('/signup')}>Crear Cuenta</ButtonFormat>}
                        </div>
                    </div>
                    <div className={styles.mockupColumn}><img src="/app-web.webp" alt="AquaSteward App" className={styles.mockupImage} /></div>
                </div>
            </section>

            {/* Características de la app */}
            <section>
                <h2 className="section-center">Características principales</h2>
                <div className={styles.featuresGrid}>
                    {features.map((item, idx) => (
                        <ContainerFormat key={item.title} variant="primary" className={`${styles.featureItem} ${idx < 3 ? styles.featureFeatured : ''}`}>
                            <div className={styles.featureIconBox}>{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </ContainerFormat>
                    ))}
                </div>
            </section>

            {/* Kits con tarjeta 3D que se voltea solo con CSS */}
            <section>
                <h2 className="section-center">Kits disponibles</h2>
                <div className={styles.kitsGrid}>
                    {kits.map((kit, idx) => (
                        <div key={kit.title} className={styles.cardContainer} tabIndex={0}>
                            <div className={styles.cardInner}>
                                <ContainerFormat variant="primary" className={`${styles.cardFace} ${idx === 1 ? styles.kitFeatured : ''}`}>
                                    <div className={styles.kitImageWrapper}><img src={kit.image} alt={kit.title} className={styles.kitImage} /></div>
                                    <h3>{kit.title}</h3>
                                    <p className="font-semibold">{kit.price}</p>
                                </ContainerFormat>

                                <div className={`${styles.cardFace} ${styles.cardBack}`}>
                                    <h3>Detalles</h3>
                                    <p>{kit.description}</p>
                                    <ul className={styles.kitFeaturesList}>
                                        {kit.items.map((item) => (<li key={item} className={styles.kitFeatureItem}><AppIcon.done color="var(--color-accent)" /><span>{item}</span></li>))}
                                    </ul>
                                    <h3>{kit.price}</h3>
                                    <ButtonFormat fullWidth variant="secondary" onClick={() => window.open(user?.email ? `${kit.paymentUrl}?prefilled_email=${encodeURIComponent(user.email)}` : kit.paymentUrl, '_blank', 'noopener,noreferrer')}>Elegir kit</ButtonFormat>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <p className="footerNote text-center">
                © 2026 AquaSteward – IDS · <button type="button" className={styles.linkBtn} onClick={() => navigate('/privacy')}>Política de privacidad</button>
            </p>
        </div>
    );
}

export default LandingPage;
