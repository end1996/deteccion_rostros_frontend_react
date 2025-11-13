// Usamos un tipo de unión para los estados, esto es tipado estricto
export type EstadoTramite = 'Aprobado' | 'Pendiente' | 'En Revisión' | 'Rechazado';

export interface Tramite {
  id: number;
  usuario_id: number;
  nombre_tramite: string;
  estado: EstadoTramite; // Usamos el tipo estricto
}