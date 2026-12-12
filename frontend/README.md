# Frontend - ContacYor

Interfaz web de ContacYor, construida con Next.js y React. Consume la API Laravel ubicada en `../backend`; no tiene una base de datos propia ni un comando de ejecución desde la raíz del repositorio.

## Requisitos

- Node.js 20.9 o superior.
- npm.
- El backend disponible en la URL configurada para poder iniciar sesión y cargar datos.

PostgreSQL y PHP son requisitos del backend, no de esta aplicación frontend. Consulta [../backend/README.md](../backend/README.md) para instalarlo.

## Instalación

Ejecuta estos comandos desde `frontend/`:

```powershell
npm ci
Copy-Item .env.example .env.local
```

`npm ci` instala las versiones indicadas por `package-lock.json`. Si ya existe `.env.local`, edítalo en lugar de volver a copiar el ejemplo. Configura la dirección del backend:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

La variable `NEXT_PUBLIC_API_URL` se incorpora al código del navegador; úsala solo para la URL pública de la API, nunca para secretos. Si frontend o backend usan otro host o puerto, coordina esta dirección con `CORS_ALLOWED_ORIGINS` y `SANCTUM_STATEFUL_DOMAINS` del backend.

## Ejecución

### Desarrollo

Con el backend iniciado, desde `frontend/` ejecuta:

```powershell
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Al modificar `.env.local`, reinicia el servidor de desarrollo para que Next.js cargue la nueva configuración.

### Producción local

```powershell
npm run build
npm run start
```

`start` sirve la compilación creada por `build`. La URL `NEXT_PUBLIC_API_URL` debe estar definida también al generar la compilación.

### Análisis de código

```powershell
npm run lint
```

## Stack y dependencias

Versiones declaradas en `package.json`:

| Dependencia | Versión | Uso |
| --- | --- | --- |
| Next.js | `16.5.1` | Framework web y App Router. |
| React / React DOM | `19.3.1` | Componentes e interfaz. |
| TypeScript | `^5` | Tipado y configuración del proyecto. |
| Tailwind CSS | `4.3.3` | Estilos utilitarios. |
| TanStack Query | `^5.108.7` | Consultas, mutaciones y caché del estado remoto. |
| Axios | `^1.22.0` | Solicitudes HTTP a Laravel. |
| Framer Motion | `^15.0.2` | Animaciones de interfaz, incluido el menú móvil. |
| React Icons | `^5.7.0` | Iconos de la interfaz. |

Entre las herramientas de desarrollo están ESLint 10, `eslint-config-next`, los tipos de React y Node, y `@tailwindcss/turbopack`. El código combina archivos JavaScript/JSX con TypeScript/TSX; `tsconfig.json` permite JavaScript (`allowJs`) y el alias `@/*` apunta a `src/*`.

## Estructura del código

| Ruta | Contenido |
| --- | --- |
| `src/app/layout.tsx` | Layout raíz, metadatos, estilos globales y proveedor de TanStack Query. |
| `src/app/(auth)/` | Layout de autenticación y página `/login`. |
| `src/app/(admin)/` | Layout de administración y páginas de contactos, papelera y usuarios. Los paréntesis indican grupos de rutas y no aparecen en la URL. |
| `src/components/` | Componentes reutilizables como botones, formularios, tarjetas, tablas, paginación, modales y búsqueda. |
| `src/hooks/` | Hooks de autenticación y consultas/mutaciones de contactos y usuarios; también incluye el debounce de búsqueda. |
| `src/services/` | Funciones que solicitan datos de autenticación, contactos y usuarios a la API. |
| `src/lib/` | Configuración de la URL de API y creación del cliente de TanStack Query. |
| `public/` | Imágenes, iconos y otros recursos estáticos. |

Rutas de página actuales:

| URL | Función |
| --- | --- |
| `/login` | Inicio de sesión. |
| `/`, `/contacts` y `/admin` | Listado y administración de contactos. |
| `/trash` | Contactos inactivos; permite reactivarlos o eliminarlos permanentemente. |
| `/users` | Listado paginado y creación de usuarios para administradores. |

## Aspectos técnicos

- **Acceso a la API:** `src/lib/ApiConfig.js` construye las URL desde `NEXT_PUBLIC_API_URL`. `src/services/ApiServicios.js` centraliza las solicitudes Axios y envía credenciales de cookie (`withCredentials: true`).
- **Datos remotos:** `QueryProvider` hace disponible TanStack Query desde el layout raíz. Los hooks de `src/hooks/` mantienen consultas y mutaciones separadas de los componentes; al cambiar datos invalidan las listas relacionadas para refrescar la vista.
- **Búsqueda y paginación:** contactos se buscan por DNI, nombre y apellidos; usuarios por nombre o correo. La API pagina los resultados y `useDebouncedValue` espera 300 ms antes de aplicar cambios de búsqueda.
- **Autenticación:** el layout administrativo consulta `GET /api/user` para recuperar al usuario tras recargar y redirige a `/login` si no hay sesión. La ruta `/users` también comprueba el rol `admin` en la interfaz para navegación; la autorización real debe aplicarla siempre el backend.
- **Diseño adaptable:** contactos y papelera usan tarjetas en pantallas pequeñas y tablas en pantallas grandes. El menú administrativo cambia a una navegación móvil animada.
- **Cookies y seguridad:** la sesión utiliza la cookie `HttpOnly` de Sanctum; el frontend no necesita leer ni guardar el token en `localStorage`. Usa HTTPS en producción y configura CORS y `SANCTUM_STATEFUL_DOMAINS` para los dominios reales.

Para consultar rutas, parámetros y cuerpos de solicitud, revisa [../backend/docs/endpoints.md](../backend/docs/endpoints.md).

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm ci` | Instala dependencias según el lockfile. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la compilación de producción. |
| `npm run start` | Sirve la compilación de producción. |
| `npm run lint` | Ejecuta ESLint. |
