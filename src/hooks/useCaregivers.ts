import { useState, useEffect } from 'react';
import caregiversData from '../mocks/Caregive.json';
import type { Cuidador } from '../types/cuidador';

// O JSON não carrega tipos: aqui afirmamos que ele segue o contrato.
const cargaInicial = caregiversData as Cuidador[];

export function useCaregivers() {
  const [cuidadores, setCuidadores] = useState<Cuidador[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Simula o "fetch" buscando dados de uma API externa
  useEffect(() => {
    const fetchCuidadores = async () => {
      setLoading(true);
      // Simula delay de 1.2 segundos de rede
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setCuidadores(cargaInicial);
      setLoading(false);
    };

    fetchCuidadores();
  }, []);

  const simularFaltaDoCarlos = () => {
    setCuidadores((prev) =>
      prev.map((cuidador) =>
        cuidador.id === 3 ? { ...cuidador, status: 'Faltou' } : cuidador
      )
    );
  };

  return {
    cuidadores,
    loading,
    simularFaltaDoCarlos,
  };
}