# Frontend (Next.js)

## Estructura y estado

- Next.js 16.5.1, React 19.3.1 y TypeScript `^5`; TanStack Query y Axios.
- App Router en `src/app/`. `/login` renderiza `LoginPage`; `/`, `/contacts` y `/admin` renderizan `ContactsPage`; `/contacts/trash` lista contactos inactivos; `/users` renderiza `UsersPage`. Todas las rutas de `(admin)` usan el layout que verifica la sesión con `useCurrentUser`.
- `LoginPage` renderiza un formulario conectado a la mutación `useLogin`; Contacts usa TanStack Query para listar contactos, una tabla reutilizable con paginación y modales para las operaciones de contactos. Papelera permite reactivar contactos o eliminarlos permanentemente. Users aún solo muestra su título. El layout admin contiene el sidebar y su acción de logout.
- Código organizado en `src/components/`, `src/hooks/`, `src/services/` y `src/lib/`. El alias `@/*` apunta a `src/*`.
- `QueryProvider` en el layout raíz proporciona TanStack Query. La autenticación y las operaciones de contactos consumen sus hooks. El frontend consulta `GET /api/contact-types` para poblar los formularios de contacto.

## API

La API Laravel vive en `../backend`. `src/lib/ApiConfig.js` lee `NEXT_PUBLIC_API_URL`; Axios envía cookies HttpOnly de Sanctum. El formulario comunica errores de autenticación del backend. CORS permite `http://localhost:3000` en desarrollo; coordina CORS y `SANCTUM_STATEFUL_DOMAINS` con cualquier otro origen. Los endpoints de contactos están protegidos.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.
