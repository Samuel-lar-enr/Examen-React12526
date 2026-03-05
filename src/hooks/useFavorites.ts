import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

/**
 * Hook personalizado para acceder al contexto de favoritos
 * Lanza error si se usa fuera del FavoritesProvider
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useCompanies debe usarse dentro de FavoritesProvider");
  }
  return context;
}
