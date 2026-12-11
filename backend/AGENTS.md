# Backend (Laravel)

## Stack y estado del proyecto

- PHP `^8.3`; Laravel `^13.17` en `composer.json`, resuelto como Laravel 13.46.0 en `composer.lock`.
- Dependencias de aplicación: Laravel Sanctum `^4.0` y Laravel Tinker `^3.0`.
- Base de datos de la aplicación: PostgreSQL mediante la conexión `pgsql` de Laravel.
- Laravel Pint está entre las dependencias de desarrollo. El backend no incluye Vite ni recursos frontend.

El backend está en una etapa inicial: existen los modelos `User`, `Contact`, `ContactPhones`, `ContactEmails` y `ContactTypes`, además del controlador base y el proveedor de servicios, pero no hay controladores de dominio, servicios ni recursos API implementados. No trates directorios vacíos como patrones ya adoptados.

## Organización y convenciones observadas

- `routes/api.php`: rutas API; actualmente solo `GET /user`, que requiere `auth:sanctum`.
- `bootstrap/app.php`: registra rutas API/consola y `/up`; las excepciones para rutas `api/*` se devuelven como JSON.
- `app/Models/User.php`: modelo Eloquent autenticable, con `HasFactory` y `Notifiable`, asignación masiva mediante el atributo `#[Fillable]`, ocultación mediante `#[Hidden]` y contraseña con cast `hashed`.
- `database/migrations/`, `database/factories/` y `database/seeders/`: esquema, fábricas y datos iniciales.

Sigue el estilo Laravel/PHP ya presente y PSR-4 (`App\\` → `app/`, `Tests\\` → `tests/`). Coloca rutas HTTP en el archivo apropiado; incorpora Requests, Resources, Services o Policies solo cuando el comportamiento lo justifique y siguiendo los ejemplos existentes si aparecen. No muevas lógica a una capa nueva por anticipado.

## Base de datos y migraciones

- PostgreSQL es la base de datos de la aplicación. Usa las migraciones de Laravel para mantener el esquema y sus claves foráneas e índices.
- Prefiere operaciones de esquema portables de Laravel. Si una necesidad requiere SQL o una función específica de PostgreSQL, documenta esa dependencia.

## Autenticación e integración

Sanctum está instalado (`laravel/sanctum`) y existe la migración `personal_access_tokens`. `POST /api/login` valida credenciales de usuarios existentes, crea un token Sanctum sin expiración y lo entrega únicamente en una cookie `HttpOnly`; `POST /api/logout` revoca el token actual y borra la cookie. `GET /api/user` requiere `auth:sanctum` y acepta la cookie o un bearer token. La cookie persistente se renueva en solicitudes autenticadas; el navegador puede aplicar sus propios límites o eliminar cookies. Las solicitudes mutables del navegador verifican `Origin` contra `SANCTUM_STATEFUL_DOMAINS`.

El frontend debe enviar credenciales de cookie en solicitudes a la API y consultar `GET /api/user` al iniciar para recuperar el usuario. No guardar la credencial en Zustand ni exponer el token en respuestas o registros. Al ampliar la integración, configurar y verificar los dominios stateful, CORS y protección CSRF según los dominios reales de frontend y backend.

## Política sobre pruebas

- No ejecutar comandos de pruebas.
- No crear, modificar ni generar pruebas, archivos de prueba, configuración de pruebas ni artefactos o informes de pruebas.
