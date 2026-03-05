
import { createContext, useState, useEffect, type ReactNode } from "react";
import { favoritesAPI, gamesAPI } from "../services/api";
import type { Game } from "../types";

export interface FavoritesContextType {
    favorites: Game[],
    loading: boolean,
    fetchFavorites():Promise<void>,
    toggleFavorite(gameId: number):Promise<void>,
    isFavorite(gameId: number):boolean,

}

export const FavoritesContext = createContext<FavoritesContextType >({
    favorites: [],
    loading: false,
    fetchFavorites: async()=> {},
    toggleFavorite: async(gameId: number)=> {},
    isFavorite: (gameId: number)=> false,
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<Game[]>([]);
    const [loading, setLoading] = useState(false);

    // LEER - Pide todas los favoritos al backend
    const fetchFavorites = async () => {
        setLoading(true);
        try {
            const data = await favoritesAPI.getFavorites()
            console.log(data);
            setFavorites(data);
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Error al cargar juegos";
        } finally {
            setLoading(false);
        }
    };
    
    
    function isFavorite(gameId: number):boolean {
        let hayfav= false;
        favorites.find((f)=>{return f.id === gameId}) ? hayfav= true : hayfav= false
        return hayfav
    }
    
    
    // ELIMINAR - Envia al backend y la quita del array local
    async function toggleFavorite (gameId: number):Promise<void>{
        try {
            if (isFavorite(gameId)){
                const response = await favoritesAPI.removeFavorite(gameId);
            }else {
                const response = await favoritesAPI.addFavorite(gameId);
            }
            
            fetchFavorites()
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Error al eliminar empresa";
        }
    };

    // useEffect con [] = se ejecuta UNA vez al montar.
    // "Cuando este componente aparece, carga los favoritos del backend"
    useEffect(() => {
        fetchFavorites();
    }, []);

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                loading,
                fetchFavorites,
                toggleFavorite,
                isFavorite
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}
