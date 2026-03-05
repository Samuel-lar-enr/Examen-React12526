
import { createContext, useState, useEffect, type ReactNode } from "react";
import { gamesAPI } from "../services/api";
import type { Game } from "../types";

export interface GamesContextType {
    games: Game[];
    loading: boolean;
    error: string | null;
    fetchGames(page?: number | string, limit?: number | string, search?: number | string):Promise<void>;
    deleteById(id: number):Promise<void>;
}

export const GamesContext = createContext<GamesContextType>({
    games: [],
    loading: false,
    error: null,
    fetchGames: async(page?: number | string, limit?: number | string, search?: number | string) => {},
    deleteById: async (id: number) =>{},
});

export function GamesProvider({ children }: { children: ReactNode }) {
    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // LEER - Pide todos los juegos al backend
    const fetchGames = async (page?: number | string, limit?: number | string, search?: number | string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await gamesAPI.getGames(page,limit,search);
            setGames(data.games);
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Error al cargar juegos";
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    // ELIMINAR - Envia al backend y la quita del array local
    const deleteById = async (id: number): Promise<void> => {
        try {
            const response = await gamesAPI.deleteGame(id);
            // .filter devuelve un nuevo array SIN el juego eliminado
            setGames((prev) => prev.filter((c) => c.id !== id));
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Error al eliminar empresa";
            setError(message)
        }
    };

    // useEffect con [] = se ejecuta UNA vez al montar.
    // "Cuando este componente aparece, carga los juegos del backend"
    useEffect(() => {
        fetchGames();
    }, []);

    return (
        <GamesContext.Provider
            value={{
                games,
                loading,
                error,
                fetchGames,
                deleteById,
            }}
        >
            {children}
        </GamesContext.Provider>
    );
}
