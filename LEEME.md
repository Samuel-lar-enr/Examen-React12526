# PS4 Nexus — Examen React 2026

## Lo que ya tienes

| Fichero | Descripcion |
| ------- | ----------- |
| `src/types/index.ts` | Interfaces TypeScript del dominio (Game, User, etc.) |
| `src/index.css` | Todos los estilos. Lee el comentario al inicio del fichero. |
| `src/components/ErrorBoundary.tsx` | Componente ya implementado. Usalo donde necesites. |
| `src/vite-env.d.ts` | Tipado de variables de entorno. No lo toques. |
| `.env` | URL del backend configurada. No la cambies. |
| `api.http` | Ejemplos de peticiones al backend para probar desde VSCode. |

## URL del backend

```
http://192.168.50.120:1496/api
```

## Credenciales de prueba

```
alumno@test.com   / 123456
profesor@test.com / 123456
```

## Estructura que debes crear

```
src/
├── App.tsx                          ← Router + Providers + Layout
├── services/
│   └── api.ts                       ← Apartado 1
├── context/
│   ├── AuthContext.tsx              ← Apartado 2
│   ├── GamesContext.tsx             ← Apartado 3
│   └── FavoritesContext.tsx         ← Apartado 4
├── pages/
│   ├── HomePage.tsx
│   ├── LoginPage.tsx                ← Apartado 5 (useActionState obligatorio)
│   ├── GamesPage.tsx
│   ├── GameDetailPage.tsx           ← Apartado 7 (Jarvis)
│   ├── FavoritesPage.tsx
│   └── NotFoundPage.tsx
└── components/
    ├── Navbar.tsx                   ← Apartado 6.1
    ├── ProtectedRoute.tsx           ← Apartado 6.2
    ├── Footer.tsx                   ← Apartado 6.3 (pon tu nombre y GitHub)
    ├── GameCard.tsx
    └── GameList.tsx
```

## Lee el enunciado completo en Examen-React2026-2.md
