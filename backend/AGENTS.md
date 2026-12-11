# Backend (Laravel)

## Stack y estado del proyecto

- PHP `^8.3`; Laravel `^13.17` en `composer.json`, resuelto como Laravel 13.46.0 en `composer.lock`.
- Dependencias de aplicación: Laravel Sanctum `^4.0` y Laravel Tinker `^3.0`.
- Pruebas con PHPUnit `^12.5`; Faker, Mockery, Collision y Laravel Pint están entre las dependencias de desarrollo.
- La suite usa SQLite en memoria (`phpunit.xml`). El proyecto también incluye el scaffolding frontend de Laravel con Vite, pero la interfaz principal vive en `../frontend`.

El backend está en una etapa inicial: hay un modelo `User`, el controlador base y el proveedor de servicios, pero no hay controladores de dominio, servicios ni recursos API implementados. No trates directorios vacíos como patrones ya adoptados.

## Organización y convenciones observadas

- `routes/web.php`: ruta `/` que devuelve la vista Blade `welcome`.
- `routes/api.php`: rutas API; actualmente solo `GET /user`, que requiere `auth:sanctum`.
- `bootstrap/app.php`: registra rutas web/API/consola y `/up`; las excepciones para rutas `api/*` se devuelven como JSON.
- `app/Models/User.php`: modelo Eloquent autenticable, con `HasFactory` y `Notifiable`, asignación masiva mediante el atributo `#[Fillable]`, ocultación mediante `#[Hidden]` y contraseña con cast `hashed`.
- `database/migrations/`, `database/factories/` y `database/seeders/`: esquema y datos de prueba. `tests/Feature` y `tests/Unit` contienen pruebas PHPUnit.

Sigue el estilo Laravel/PHP ya presente y PSR-4 (`App\\` → `app/`, `Tests\\` → `tests/`). Coloca rutas HTTP en el archivo apropiado; incorpora Requests, Resources, Services o Policies solo cuando el comportamiento lo justifique y siguiendo los ejemplos existentes si aparecen. No muevas lógica a una capa nueva por anticipado.

## Autenticación e integración

Sanctum está instalado (`laravel/sanctum`), `config/sanctum.php` contiene configuración estatal local y existe la migración `personal_access_tokens`. El guard predeterminado de `config/auth.php` es `web` con sesiones. La ruta `GET /api/user` está protegida con `auth:sanctum`.

No hay actualmente rutas de login/logout ni emisión de tokens; `User` no incorpora `HasApiTokens`. Por tanto, no afirmar que la autenticación por token o SPA esté completa ni cambiar al frontend para usar un flujo supuesto. Antes de diseñar endpoints, revisar conjuntamente el frontend y acordar el contrato. No exponer tokens ni datos de credenciales en respuestas o registros.

## Verificación

- Ejecuta `composer test` (o `php artisan test`) para la suite PHPUnit.
- Para cambios de estilo PHP, usa Laravel Pint disponible en las dependencias de desarrollo (`vendor/bin/pint --test` para comprobar).
- Añade pruebas enfocadas a rutas, validación y comportamiento que se introduzca; usa SQLite/configuración de pruebas existente.