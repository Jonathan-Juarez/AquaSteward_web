import { useNavigate } from 'react-router-dom';
import { useDeposits } from '../hooks/useDeposits';
import { DepositForm } from '../components/deposit_form';
import styles from './details_deposit-page.module.css';

// Pantalla para agregar un nuevo depósito de agua
export function AddDepositPage() {
  const navigate = useNavigate();
  const { createDeposit, isLoading, error } = useDeposits();

  const handleCreate = async (dto: any) => {
    const created = await createDeposit(dto);
    if (created) {
      const id = created.id || created._id;
      navigate(id ? `/deposit/${id}` : '/deposit');
      return true;
    }
    return false;
  };

  return (
    <section>
      {/* Migas de pan */}
      <div className={styles.breadcrumb}>
        <span className={styles.breadcrumbLink} onClick={() => navigate('/deposit')}>Depósitos</span>
        <span>/</span>
        <span>Nuevo depósito</span>
      </div>

      <header className="page-header">
        <h2>Agregar depósito</h2>
        <p>Configura las dimensiones físicas, sensores y ubicación del nuevo depósito.</p>
      </header>

      <DepositForm
        submitLabel="Crear depósito"
        isLoading={isLoading}
        error={error}
        onSubmit={handleCreate}
      />
    </section>
  );
}

export default AddDepositPage;
