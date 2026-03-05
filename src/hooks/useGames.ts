import { useContext } from "react";
import { GamesContext } from "../context/GamesContext";

/**
 * Hook personalizado para acceder al contexto de empresas
 * Lanza error si se usa fuera del CompaniesProvider
 */
export function useGames() {
  const context = useContext(GamesContext);
  if (!context) {
    throw new Error("useCompanies debe usarse dentro de CompaniesProvider");
  }
  return context;
}
