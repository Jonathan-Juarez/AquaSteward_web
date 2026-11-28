import { useCallback, useEffect, useState } from 'react';
import { DepositRepositoryImpl } from '../../data/repositories/deposit.repository.impl';
import type { Deposit } from '../../domain/entities/deposit.entity';
import { DepositUseCases } from '../../domain/usecase/deposit.usecase';
import type { CreateDepositDto, UpdateDepositDto } from '../../data/models/deposit.dto';

const depositUseCases = DepositUseCases(new DepositRepositoryImpl());

// Hook sencillo para gestionar depósitos en la UI
export function useDeposits() {
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getDeposits = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await depositUseCases.getDeposits();
      setDeposits(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los depósitos');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createDeposit = async (dto: CreateDepositDto) => {
    setIsLoading(true);
    setError(null);
    try {
      const created = await depositUseCases.createDeposit(dto);
      setDeposits((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear depósito');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const updateDeposit = async (id: string, dto: UpdateDepositDto) => {
    setIsLoading(true);
    setError(null);
    try {
      const updated = await depositUseCases.updateDeposit(id, dto);
      setDeposits((prev) => prev.map((d) => (d.id === id || d._id === id ? updated : d)));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar depósito');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteDeposit = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await depositUseCases.deleteDeposit(id);
      setDeposits((prev) => prev.filter((d) => d.id !== id && d._id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar depósito');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    depositUseCases.getDeposits()
      .then((data) => {
        if (isMounted) setDeposits(data);
      })
      .catch((err) => {
        if (isMounted) setError(err instanceof Error ? err.message : 'Error al cargar los depósitos');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return { deposits, isLoading, error, getDeposits, createDeposit, updateDeposit, deleteDeposit };
}
