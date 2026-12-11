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
php artisan serve
```

Las rutas HTTP se registran en `routes/api.php`. El endpoint operativo `/up` confirma el estado de Laravel.

## Sesion

- `POST /api/login` recibe `email` y `password` de un usuario existente. Devuelve el usuario y establece una cookie de autenticacion `HttpOnly`; el token nunca se incluye en el cuerpo de la respuesta.
- `GET /api/user` devuelve el usuario autenticado.
- `POST /api/logout` revoca el token actual y elimina la cookie.

Las rutas protegidas aceptan la cookie o un token Sanctum `Bearer`. La cookie se conserva durante cinco anos y se renueva en solicitudes autenticadas; el token del servidor no caduca por tiempo. Los navegadores pueden aplicar sus propios limites o eliminar cookies. Las solicitudes mutables del navegador deben tener un `Origin` incluido en `SANCTUM_STATEFUL_DOMAINS`. Al conectar el frontend, habilitar solicitudes con credenciales y configurar CORS para los dominios reales; el frontend debe consultar `/api/user` para restaurar el usuario tras recargar.
