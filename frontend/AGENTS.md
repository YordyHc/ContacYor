# Frontend (Next.js)

## Estructura y estado

- Next.js 16.5.1, React 19.3.1 y TypeScript `^5`; TanStack Query y Axios.
- App Router en `src/app/`. `/login` renderiza `LoginPage`; `/` renderiza `ContactsPage` dentro del grupo `(admin)`, que verifica la sesión con `useCurrentUser`. `/admin` también renderiza `ContactsPage`.
- `LoginPage` renderiza un formulario conectado a la mutación `useLogin`; `ContactsPage` sigue siendo placeholder. No activar estilos ni apariencia de UI todavía.
- Código organizado en `src/components/`, `src/hooks/`, `src/services/` y `src/lib/`. El alias `@/*` apunta a `src/*`.
- `QueryProvider` en el layout raíz proporciona TanStack Query. La autenticación ya consume su hook; los hooks y servicios de contactos aún no están conectados a componentes.

## API

La API Laravel vive en `../backend`. `src/lib/ApiConfig.js` lee `NEXT_PUBLIC_API_URL`; Axios envía cookies HttpOnly de Sanctum. El formulario comunica errores de autenticación del backend. CORS permite `http://localhost:3000` en desarrollo; coordina CORS y `SANCTUM_STATEFUL_DOMAINS` con cualquier otro origen. Los endpoints de contactos están protegidos.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.
