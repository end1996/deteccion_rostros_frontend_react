import type { Usuario } from "./usuario";
import type { Tramite } from "./tramite";

// Respuesta de la API de Flask
export interface UserDataResponse {
  usuario: Usuario;
  tramites: Tramite[];
  imagen_detectada: string;
}