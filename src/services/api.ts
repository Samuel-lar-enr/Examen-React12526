import type {
    AuthResponse,

    Game,

    GameDetail,

    GamesResponse,

    MessageResponse,

    User,
} from "../types";

// [games]
const API_URL = import.meta.env.VITE_API_URL || "http://192.168.50.120:1496/api";

/**
 * Helper para obtener headers con token si existe
 */
function getHeaders(): HeadersInit {
    const headers: HeadersInit = {
        "Content-Type": "application/json",
    };

    // Si hay token en localStorage, añadirlo al header
    const token = localStorage.getItem("token");
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    return headers;
}

// ========================================
// USUARIOS (USERS)
//

export const authAPI = {
    async login(email: string, password: string): Promise<AuthResponse> {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({
                email: email,
                password: password
            }),
        });
        if (!response.ok) {
            throw new Error("Error al iniciar sesión");
        }
        return response.json();
    },
    async getMe(): Promise<{ user: User }> {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: getHeaders(),
        });
        if (!response.ok) {
            throw new Error("Error al obtener información del usuario");
        }
        return response.json();
    },
};

// ========================================
// JUEGOS (GAMES)
// ========================================

export const gamesAPI = {
    /**
     * Obtener todos los jeugos
     */
    async getGames(page?: number | string, limit?: number | string, search?: number | string): Promise<GamesResponse> {
        let header = "/games?"
        page ? header = `${header}&page=${page.toString().trim()}` : header = header;
        limit ? header = `${header}&limit=${limit.toString().trim()}` : header = header;
        search ? header = `${header}&search=${search.toString().trim()}` : header = header;

        const response = await fetch(`${API_URL}${header}`, {
            headers: getHeaders(),
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },

    /**
     * Obtener una empresa por ID
     */
    async getGame(id: number): Promise<GameDetail> {
        const response = await fetch(`${API_URL}/games/${id}`, {
            headers: getHeaders(),
            
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },

    /**
     * Eliminar una empresa
     */
    async deleteGame(id: number): Promise<MessageResponse> {
        const response = await fetch(`${API_URL}/games/${id}`, {
            method: "DELETE",
            headers: getHeaders(),
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },
    async getRecommendations(title:string):Promise<string> {
        const response = await fetch(`${API_URL}//ai/recommend`, {
            headers: getHeaders(),
            body: JSON.stringify({
                title: title
            }),
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },

};

export const favoritesAPI = {
    /**
     * Obtener todos los favoritos
     */
    async getFavorites(): Promise<Game[]> {
        const response = await fetch(`${API_URL}/favorites`, {
            headers: getHeaders(),
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },
    /**
   * Crear una nueva empresa
   */
    async addFavorite(gameId:number):Promise<MessageResponse>{
        const response = await fetch(`${API_URL}/favorites/${gameId}`, {
            method: "POST",
            headers: getHeaders(),
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },
    async removeFavorite(gameId:number):Promise<MessageResponse>{
        const response = await fetch(`${API_URL}/favorites/${gameId}`, {
            method: "DELETE",
            headers: getHeaders(),
        });
        if (!response.ok) {
            const error = await response
                .json()
                .catch(() => ({ message: "Error desconocido" }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    },


}