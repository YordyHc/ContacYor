# Frontend (Next.js)

## Stack y estado del proyecto

- Next.js 16.5.1, React/React DOM 19.3.1 y TypeScript `^5` (versiones declaradas en `package.json`).
- Tailwind CSS 4.3.3 y `@tailwindcss/turbopack` 4.3.3; ESLint 10 con `eslint-config-next`.
- App Router en `app/`. En el estado actual, `app/page.tsx`, `app/layout.tsx` y `app/globals.css` contienen el starter de Next.js; los componentes en `.jsx` bajo `core/`, `features/`, `layouts/` y `shared/` están vacíos.

No hay una interfaz funcional de administración o login todavía. Los nombres de carpetas y archivos vacíos describen espacios de trabajo, no patrones de implementación ya establecidos. Mantén TypeScript/TSX cuando trabajes en las páginas existentes y conserva JavaScript/JSX en archivos existentes salvo que el cambio justifique una migración.

## Estructura y convenciones observadas

- `app/page.tsx`: página raíz actual.
- `app/layout.tsx`: layout raíz, metadatos, fuentes Geist y estilos globales.
- `app/globals.css`: importa Tailwind mediante `@import "tailwindcss"` y define estilos base.
- `next.config.ts`: configura opciones experimentales de Next.js y el loader CSS de Tailwind para Turbopack.
- `eslint.config.mjs`: usa las configuraciones Next.js Core Web Vitals y TypeScript.
- `tsconfig.json`: modo estricto, `allowJs: true` y alias `@/*` hacia la raíz del frontend.

Usa las convenciones del App Router para nuevas rutas y layouts. Reutiliza el alias `@/*` cuando corresponda y los estilos/utilidades Tailwind ya configurados. No añadas librerías de estado, formularios, HTTP o componentes mientras no exista una necesidad concreta y una dependencia ya adoptada.

## Backend y autenticación

La API Laravel vive en `../backend`; hoy el frontend no la consume. `app/core/config/ApiConfig.js`, `app/core/services/ApiServicios.js` y `app/features/auth/LoginPage.jsx` están vacíos. No hay URL base, cliente HTTP, login ni manejo de sesión/token implementados.

El backend tiene Sanctum instalado y `GET /api/user` requiere `auth:sanctum`, pero no ofrece actualmente endpoints de login/emisión de tokens y su modelo `User` no usa `HasApiTokens`. No asumir que existe un flujo con cookies o bearer token. Antes de implementar consumo de API, verificar el contrato backend y acordar autenticación, manejo de errores y configuración de origen/URL; coordinar cualquier cambio de contrato con `../backend/AGENTS.md`.

## Comandos y verificación

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.

Valida con el comando más acotado que cubra el cambio; ejecuta `npm run build` para cambios que afecten compilación, rutas o tipos. Añade pruebas solo cuando el proyecto incorpore un runner de pruebas y siguiendo su configuración existente.