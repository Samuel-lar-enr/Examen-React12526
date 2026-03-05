import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { FavoritesProvider } from './context/FavoritesContext.tsx';
import { BrowserRouter } from 'react-router-dom';
import { GamesProvider } from './context/GamesContext.tsx';
import { AuthProvider } from './context/AuthContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
    <>
      <AuthProvider>
      <GamesProvider>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
      </GamesProvider>
      </AuthProvider>
    </>
    </BrowserRouter>
  </StrictMode>,
);

