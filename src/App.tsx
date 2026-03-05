// TODO: Implementa aquí el Router con BrowserRouter, los Providers y las rutas.
// Este fichero es el punto de entrada de la aplicación (Apartado 6).

import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ErrorBoundary from "./components/ErrorBoundary";
import { Suspense, use } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import FavoritesPage from "./Pages/FavoritesPage";
import GamesPage from "./Pages/GamesPage";
import GameDetailPage from "./Pages/GameDetailPage";
import NotFoundPage from "./Pages/NotFoundPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthContext } from "./context/AuthContext";

export default function App() {
  const {  isAuthenticated } = use(AuthContext)
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/favoritos"
          element={
            <ErrorBoundary>
              <Suspense fallback={<LoadingSpinner />}>
                <ProtectedRoute isAllowed={isAuthenticated} >
                <FavoritesPage />
                </ProtectedRoute>
              </Suspense>
            </ErrorBoundary>
          }
        />
        <Route
          path="/games/:id"
          element={
            <ErrorBoundary>
              <Suspense fallback={<LoadingSpinner />}>
              <ProtectedRoute isAllowed={isAuthenticated} >
                <GameDetailPage />
              </ProtectedRoute>
              </Suspense>
            </ErrorBoundary>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
