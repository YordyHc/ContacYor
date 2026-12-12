# ContacYor

## Alcance y arquitectura actual

El repositorio contiene dos aplicaciones independientes; no hay un workspace raíz, un paquete compartido ni un proceso de compilación común:

- `backend/`: aplicación PHP con Laravel 13.46.0 (resuelto en `composer.lock`), requiere PHP `^8.3`.
- `frontend/`: aplicación Next.js 16.5.1 con React 19.3.1, TypeScript `^5`, Tailwind CSS, Framer Motion y React Icons.

Cada aplicación tiene sus propios manifiestos y comandos. El backend usa PostgreSQL como base de datos de la aplicación; su esquema se define mediante migraciones Laravel en `backend/database/migrations/`. El backend registra rutas API, consola y health check en `backend/bootstrap/app.php`; la API incluye autenticación Sanctum y operaciones de contactos, usuarios y tipos de contacto.

El frontend usa el App Router de Next.js (`frontend/src/app/`) y TanStack Query, disponible globalmente mediante `QueryProvider`. El formulario de autenticación consume `useLogin`; las listas de contactos, papelera y usuarios consumen sus hooks de consulta y servicios. La búsqueda de contactos se pagina en la API y busca por DNI, nombre y apellido; usuarios busca por nombre y correo.

## Comunicación y autenticación entre aplicaciones

Sanctum está instalado en Laravel y existe la migración de `personal_access_tokens`. `POST /api/login` emite una cookie `HttpOnly`; `POST /api/logout` la revoca y `GET /api/user` consulta la sesión. Las rutas de contactos requieren autenticación. El frontend configura la base de API mediante `NEXT_PUBLIC_API_URL`, Axios envía credenciales de cookie y TanStack Query gestiona la sesión de autenticación y las listas. CORS permite `http://localhost:3000` para desarrollo; coordinar CORS y dominios stateful para cualquier origen adicional.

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
