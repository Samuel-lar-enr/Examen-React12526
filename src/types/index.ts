// ============================================================
// TIPOS DEL DOMINIO — PS4 Nexus
// Se te proporciona este fichero completo. No tienes que crearlo.
// ============================================================

// === ENTIDADES ===

/** Un juego del catálogo PS4 */
export interface Game {
  id: number;
  title: string;
  cover: string;        // URL de la portada (puede ser relativa al backend)
  size: string;         // Ej: "45 GB"
  firmware: string;     // Firmware mínimo. Ej: "9.00"
  description: string;
  cusa: string;         // Código identificador del juego. Ej: "CUSA-12345"
  is_favorite: number | boolean;
}

/** Detalle de un juego (respuesta de GET /games/:id) */
export type GameDetail = Game;

// === RESPUESTAS DEL BACKEND ===

/** Respuesta paginada de GET /games */
export interface GamesResponse {
  games: Game[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/** Respuesta genérica de operaciones: favoritos, eliminar... */
export interface MessageResponse {
  message: string;
}

// === AUTH ===

/** Datos del usuario autenticado */
export interface User {
  id: number;
  username: string;
  email: string;
}

/** Respuesta de POST /auth/login */
export interface AuthResponse {
  user: User;
  token: string;
}
