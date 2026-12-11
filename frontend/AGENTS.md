# Frontend (Next.js)

## Estructura y estado

- Next.js 16.5.1, React 19.3.1 y TypeScript `^5`; TanStack Query y Axios.
- App Router en `src/app/`. `/login` renderiza `LoginPage`; `/`, `/contacts` y `/admin` renderizan `ContactsPage`; `/users` renderiza `UsersPage`. Todas las rutas de `(admin)` usan el layout que verifica la sesión con `useCurrentUser`.
- `LoginPage` renderiza un formulario conectado a la mutación `useLogin`; Contacts y Users solo muestran sus títulos. El layout admin contiene el sidebar y su acción de logout. No activar estilos ni apariencia de UI todavía.
- Código organizado en `src/components/`, `src/hooks/`, `src/services/` y `src/lib/`. El alias `@/*` apunta a `src/*`.
- `QueryProvider` en el layout raíz proporciona TanStack Query. La autenticación ya consume su hook; los hooks y servicios de contactos aún no están conectados a componentes.

## API

La API Laravel vive en `../backend`. `src/lib/ApiConfig.js` lee `NEXT_PUBLIC_API_URL`; Axios envía cookies HttpOnly de Sanctum. El formulario comunica errores de autenticación del backend. CORS permite `http://localhost:3000` en desarrollo; coordina CORS y `SANCTUM_STATEFUL_DOMAINS` con cualquier otro origen. Los endpoints de contactos están protegidos.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.
