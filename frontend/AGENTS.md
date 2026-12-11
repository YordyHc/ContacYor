# Frontend (Next.js)

## Stack y estado del proyecto

- Next.js 16.5.1, React/React DOM 19.3.1 y TypeScript `^5` (versiones declaradas en `package.json`).
- Tailwind CSS 4.3.3 y `@tailwindcss/turbopack` 4.3.3; ESLint 10 con `eslint-config-next`.
- TanStack Query (`@tanstack/react-query`) y Axios para consultas y peticiones a la API.
- App Router en `app/`. La ruta raíz muestra `features/auth/LoginPage.jsx`; todavía no hay componentes conectados a los servicios de datos.

El formulario de login es solo estructura, sin autenticación conectada. Los hooks de contactos y sus servicios están definidos pero aún no se usan desde componentes. Mantén TypeScript/TSX cuando trabajes en las páginas existentes y conserva JavaScript/JSX en archivos existentes salvo que el cambio justifique una migración.

## Estructura y convenciones observadas

- `app/page.tsx`: página raíz actual.
- `app/layout.tsx`: layout raíz, metadatos, fuentes Geist y estilos globales.
- `app/providers.tsx`: proveedor global de TanStack Query.
- `app/core/config/queryClient.js`: creación del cliente de consultas.
- `app/core/services/ApiServicios.js`: funciones Axios genéricas.
- `app/core/services/ServicesContact.js`: solicitudes a los endpoints de contactos.
- `app/core/hooks/QueryContacts.js`: hooks de consulta y mutación de contactos.
- `app/globals.css`: importa Tailwind mediante `@import "tailwindcss"` y define estilos base.
- `next.config.ts`: configura opciones experimentales de Next.js y el loader CSS de Tailwind para Turbopack.
- `eslint.config.mjs`: usa las configuraciones Next.js Core Web Vitals y TypeScript.
- `tsconfig.json`: modo estricto, `allowJs: true` y alias `@/*` hacia la raíz del frontend.

Usa las convenciones del App Router para nuevas rutas y layouts. Reutiliza el alias `@/*` cuando corresponda y los estilos/utilidades Tailwind ya configurados. No añadas librerías de estado, formularios, HTTP o componentes mientras no exista una necesidad concreta y una dependencia ya adoptada.

## Backend y autenticación

La API Laravel vive en `../backend`. `app/core/config/ApiConfig.js` lee `NEXT_PUBLIC_API_URL` del `.env`; usa la URL base terminada en `/api`. Axios está configurado con `withCredentials: true` para el flujo de cookies HttpOnly de Sanctum. Los errores Axios se propagan a los hooks; no ocultarlos con valores por defecto.

Los endpoints de contactos están protegidos por Sanctum. `ServicesContact.js` refleja GET, POST, PATCH y DELETE registrados en `../backend/routes/api.php`; las eliminaciones usan DELETE para desactivar y `/permanent` para borrar definitivamente. Configura CORS y `SANCTUM_STATEFUL_DOMAINS` para los orígenes reales antes de ejecutar solicitudes desde el navegador.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.
