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
