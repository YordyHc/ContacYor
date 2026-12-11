# ContacYor API

Backend API construido con Laravel y PostgreSQL.

## Requisitos

- PHP 8.3 o superior
- Composer
- PostgreSQL

## Inicio

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve
```

Las rutas HTTP se registran en `routes/api.php`. El endpoint operativo `/up` confirma el estado de Laravel.

## Sesion

- `POST /api/login` recibe `email` y `password` de un usuario existente. Devuelve el usuario y establece una cookie de autenticacion `HttpOnly`; el token nunca se incluye en el cuerpo de la respuesta.
- `GET /api/user` devuelve el usuario autenticado.
- `POST /api/logout` revoca el token actual y elimina la cookie.

Las rutas protegidas aceptan la cookie o un token Sanctum `Bearer`. La cookie se conserva durante cinco anos y se renueva en solicitudes autenticadas; el token del servidor no caduca por tiempo. Los navegadores pueden aplicar sus propios limites o eliminar cookies. Las solicitudes mutables del navegador deben tener un `Origin` incluido en `SANCTUM_STATEFUL_DOMAINS`. Al conectar el frontend, habilitar solicitudes con credenciales y configurar CORS para los dominios reales; el frontend debe consultar `/api/user` para restaurar el usuario tras recargar.

## Contactos

`POST /api/contacts` requiere autenticacion y recibe `dni`, `first_name` y `last_name`. Puede incluir `photo_path`, `is_active`, arreglos opcionales `phones` (`phone`, `label`, `is_primary`), `emails` (`email`, `label`, `is_primary`) y `types` (IDs existentes de tipos de contacto). El usuario creador se toma de la sesion autenticada, no del cuerpo. La respuesta `201` contiene el contacto creado y sus relaciones.

`GET /api/contacts` lista contactos activos por defecto y devuelve paginacion Laravel (`data`, `links`, `meta`). Acepta filtros parciales y sin distinguir mayusculas/minusculas `dni`, `first_name` y `last_name`; `is_active=0` permite listar inactivos. `per_page` usa 15 por defecto y admite de 1 a 100; `page` selecciona la pagina. `GET /api/contacts/{id}` devuelve el detalle por ID, incluidos contactos inactivos; los eliminados logicamente no se exponen.

`PATCH /api/contacts/{id}` actualiza solo los campos enviados; al enviar `phones`, `emails` o `types`, reemplaza esa relacion completa (un arreglo vacio la limpia). `DELETE /api/contacts/{id}` solo desactiva el contacto (`is_active=false`) y permite reactivarlo mediante `PATCH`. `DELETE /api/contacts/{id}/permanent` elimina definitivamente el contacto y sus telefonos, correos y asignaciones de tipos.
