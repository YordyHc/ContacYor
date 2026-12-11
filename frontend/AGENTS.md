# Frontend (Next.js)

## Estructura y estado

- Next.js 16.5.1, React 19.3.1 y TypeScript `^5`; TanStack Query y Axios.
- App Router en `src/app/`. `/` renderiza `LoginPage` y `/admin` renderiza `ContactsPage`.
- `LoginPage` y `ContactsPage` siguen siendo placeholders; no activar estilos ni apariencia de UI todavía.
- Código organizado en `src/components/`, `src/hooks/`, `src/services/` y `src/lib/`. El alias `@/*` apunta a `src/*`.
- Los hooks y servicios de datos existen, pero aún no están conectados a componentes.

## API

La API Laravel vive en `../backend`. `src/lib/ApiConfig.js` lee `NEXT_PUBLIC_API_URL`; Axios envía cookies HttpOnly de Sanctum. Los errores se propagan, sin ocultarlos con valores por defecto. Los endpoints de contactos están protegidos; coordina CORS y `SANCTUM_STATEFUL_DOMAINS` con los orígenes reales.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.
