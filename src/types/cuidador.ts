/**
 * Contrato canônico do Cuidador (ADR-012).
 * O backend (Spring Boot) devolve exatamente este formato em GET /api/cuidadores.
 */

/** Os únicos status válidos. Qualquer outro valor é erro de contrato. */
export const STATUS_CUIDADOR = ['Presente', 'Faltou', 'Folga', 'Cobertura'] as const;

export type StatusCuidador = (typeof STATUS_CUIDADOR)[number];

export interface Cuidador {
  id: number;
  nome: string;
  status: StatusCuidador;
  turno: string;
  quarto: string;
  telefone: string;
}