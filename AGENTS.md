# ContacYor

## Alcance y arquitectura actual

El repositorio contiene dos aplicaciones independientes; no hay un workspace raíz, un paquete compartido ni un proceso de compilación común:

- `backend/`: aplicación PHP con Laravel 13.46.0 (resuelto en `composer.lock`), requiere PHP `^8.3`.
- `frontend/`: aplicación Next.js 16.5.1 con React 19.3.1 y TypeScript `^5`.

Cada aplicación tiene sus propios manifiestos y comandos. El backend usa PostgreSQL como base de datos de la aplicación; su esquema se define mediante migraciones Laravel en `backend/database/migrations/`. El backend registra rutas web, API, consola y health check en `backend/bootstrap/app.php`. Su ruta web `/` muestra la vista Blade `welcome`; la API actual solo define `GET /api/user`, protegido por `auth:sanctum`.

El frontend usa el App Router de Next.js (`frontend/app/`). Hoy, la única página no vacía es la página inicial de ejemplo de Create Next App. Las carpetas `core/`, `features/`, `layouts/` y `shared/` y sus archivos JavaScript/JSX están presentes como espacios iniciales, pero están vacíos; no constituyen todavía capas ni funcionalidades implementadas.

## Comunicación y autenticación entre aplicaciones

Sanctum está instalado en Laravel y existe la migración de `personal_access_tokens`. La configuración de Sanctum incluye dominios stateful locales y el guard `web`; las rutas API responden en JSON según `bootstrap/app.php`. Sin embargo, la integración frontend-backend no está implementada: no hay endpoints de inicio de sesión o emisión/revocación de tokens, `App\Models\User` no usa `HasApiTokens`, y el código frontend de configuración/servicio API y login está vacío. No asumir ni documentar un flujo de cookies, bearer tokens, URL de API, CORS o contrato de datos como si ya existiera.

Al añadir una integración, verificar primero la configuración y el código vigentes en ambas aplicaciones y actualizar sus instrucciones específicas. Mantener las responsabilidades separadas: la lógica de API y persistencia pertenece al backend; la interfaz y navegación, al frontend. No introducir una capa compartida sin una solicitud y diseño explícitos.

## Reglas para cambios

- Antes de modificar una funcionalidad, inspeccionar sus rutas y consumidores en la aplicación correspondiente. Distinguir el código existente del scaffolding vacío.
- No inferir funcionalidades a partir de nombres de carpetas o archivos vacíos.
- Mantener cambios acotados a la aplicación involucrada y su documentación directamente relacionada.
- No añadir dependencias, endpoints o patrones de arquitectura sin necesidad comprobada.
- Consultar `backend/AGENTS.md` para cambios Laravel y `frontend/AGENTS.md` para cambios Next.js.

## Política sobre pruebas

- No ejecutar comandos de pruebas en `backend/` ni en `frontend/`.
- No crear, modificar ni generar pruebas, archivos de prueba, configuración de pruebas ni artefactos o informes de pruebas para ninguna de las aplicaciones.

## Mantenimiento de documentación e instrucciones

- Mantener estas instrucciones alineadas con la arquitectura real.
- Si una tarea implica cambios arquitectónicos, evaluar si es necesario actualizar AGENTS.md.
- Si se incorporan nuevas tecnologías, dependencias importantes o convenciones, evaluar la actualización del archivo correspondiente.
- No modificar AGENTS.md por cambios rutinarios o implementaciones de funcionalidades.
- Nunca actualizar las instrucciones sin verificar que el cambio realmente se haya implementado.
- Informar al desarrollador cuando una tarea requiera actualizar la documentación.
- No modificar las decisiones arquitectónicas aprobadas sin autorización.
