# Backend - ContacYor API

API REST de ContacYor, construida con Laravel 13 y PostgreSQL. El backend administra la autenticación, las reglas de negocio, la persistencia y el almacenamiento actual de fotos. La interfaz Next.js se configura por separado en [../frontend/README.md](../frontend/README.md).

## Requisitos indispensables

- PHP 8.3 o superior, con la extensión `pdo_pgsql` habilitada.
- Composer.
- PostgreSQL en ejecución y una base de datos creada para la aplicación.

Node.js no es necesario para ejecutar este backend. Se requiere por separado para desarrollar el frontend.

## Instalación y configuración local

Los siguientes comandos están escritos para PowerShell. Ejecútalos desde la carpeta `backend/`:

```powershell
Copy-Item .env.example .env
composer install
```

### 1. Crear la base de datos

Crea en PostgreSQL una base de datos, por ejemplo `contactyor`, usando pgAdmin o el cliente `psql`:

```sql
CREATE DATABASE contactyor;
```

### 2. Ajustar `.env`

Antes de generar la clave y ejecutar migraciones, abre `.env` y sustituye los valores de ejemplo por los de tu equipo:

| Variables | Configuración local |
| --- | --- |
| `APP_NAME`, `APP_URL` | Nombre de la aplicación y URL del backend; por ejemplo `ContacYor` y `http://localhost:8000`. |
| `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | Usa `pgsql`, el host/puerto de PostgreSQL, el nombre de la base creada y credenciales válidas. El `.env.example` usa `contactyor` como base de datos, `localhost:5432` y valores de usuario/contraseña que debes revisar. |
| `SEED_USER_NAME`, `SEED_USER_EMAIL`, `SEED_USER_PASSWORD` | Datos del primer usuario administrador que creará el seeder. Reemplaza todos los ejemplos y elige una contraseña fuerte. |
| `CORS_ALLOWED_ORIGINS` | Origen autorizado para el frontend; localmente suele ser `http://localhost:3000`. |
| `SANCTUM_STATEFUL_DOMAINS` | Host y puerto del frontend, sin protocolo; por ejemplo `localhost:3000`. Si usas `127.0.0.1`, inclúyelo también y permite ese origen en CORS. |

El archivo de ejemplo configura PostgreSQL (`DB_CONNECTION=pgsql`), `SESSION_DRIVER=file`, `SESSION_LIFETIME=120` y `CACHE_STORE=file`. Mantén `APP_DEBUG=true` solo en desarrollo; en producción establece `APP_ENV=production`, `APP_DEBUG=false`, usa HTTPS y revisa `APP_URL`, CORS y los dominios stateful. No compartas ni subas `.env`, `APP_KEY`, contraseñas de base de datos o credenciales de seed al repositorio.

### 3. Generar la clave, migrar y cargar datos iniciales

```powershell
php artisan key:generate
php artisan migrate
php artisan db:seed
```

`key:generate` crea la `APP_KEY` que Laravel usa para cifrar datos, incluida la credencial que se guarda en la cookie de autenticación. No la cambies en una instalación existente sin planificarlo: los datos cifrados con la clave anterior dejarían de poder descifrarse.

`DatabaseSeeder` ejecuta, en orden, `RolSeeder`, `UserSeeder` y `ContactTypeSeeder`:

- `RolSeeder` crea los roles `admin` y `user`.
- `UserSeeder` crea o actualiza el administrador con `SEED_USER_NAME`, `SEED_USER_EMAIL` y `SEED_USER_PASSWORD`. Debes definir un email válido y una contraseña no vacía antes de sembrar. No se debe usar la contraseña de ejemplo en producción.
- `ContactTypeSeeder` crea o actualiza los tipos `Cliente` y `Proveedor`.

El usuario inicial queda asociado al rol `admin`, con permisos para listar y crear usuarios. Mantén protegidos los valores `SEED_USER_*`, ya que el seeder puede volver a ejecutarse.

### 4. Habilitar las URL públicas de las fotos

Las imágenes se guardan actualmente en el disco público local del backend. Crea el enlace simbólico de Laravel una vez, después de configurar la aplicación:

```powershell
php artisan storage:link
```

Esto enlaza `public/storage` con `storage/app/public`, donde las fotos se guardan bajo `contacts/`. El endpoint de carga valida imágenes JPG/JPEG, PNG o WebP, entre 1 KB y 5 MB, y con dimensiones de 100×100 a 4096×4096 píxeles. La foto se carga por su endpoint propio; no se asigna `photo_path` directamente al crear o actualizar un contacto. El almacenamiento actual no es Cloudinary.

### 5. Iniciar y comprobar el backend

```powershell
php artisan serve --host=127.0.0.1 --port=8000
```

La API queda disponible en `http://127.0.0.1:8000`; el endpoint operativo es `http://127.0.0.1:8000/up`. Para listar rutas API desde otra terminal abierta en `backend/`:

```powershell
php artisan route:list --path=api
```

## Estructura principal

| Ruta | Responsabilidad |
| --- | --- |
| `routes/api.php` | Rutas de autenticación, usuarios, tipos de contacto y contactos. |
| `app/Http/Controllers/Api/` | Coordinación de solicitudes API. |
| `app/Http/Requests/` | Validación de datos entrantes. |
| `app/Http/Resources/` | Forma de las respuestas JSON. |
| `app/Http/Middleware/` | Lectura de la cookie Sanctum y validación del origen de solicitudes mutables. |
| `app/Models/` | Modelos Eloquent y relaciones con la base de datos. |
| `app/Policies/UserPolicy.php` | Autorización de operaciones administrativas de usuarios. |
| `app/Services/ContactService.php` | Creación, búsqueda, actualización, activación y borrado de contactos; manejo de fotos. |
| `app/Support/AuthenticationCookie.php` | Creación y eliminación de la cookie de autenticación. |
| `database/migrations/` | Esquema, claves foráneas e índices. |
| `database/seeders/` | Roles, primer administrador y tipos de contacto iniciales. |
| `config/` y `bootstrap/app.php` | Configuración de Laravel, CORS, Sanctum, archivos y registro de rutas. |

Las migraciones son la fuente del esquema; usa migraciones nuevas para cambiar la base de datos en lugar de modificar manualmente el esquema de una instalación activa.

## Lógica de negocio importante

- El DNI del contacto es único y debe tener exactamente 8 dígitos. El nombre es obligatorio (máximo 100 caracteres) y los apellidos también (máximo 150).
- Cada contacto debe tener al menos un teléfono o un correo electrónico, y al menos un tipo de contacto. Puede guardar varios de cada uno, con etiqueta e indicador de dato principal. Los tipos se relacionan muchos-a-muchos; teléfonos y correos, uno-a-muchos.
- Los teléfonos admiten hasta 9 caracteres; los correos deben tener formato válido. No se permiten valores duplicados dentro de la misma lista enviada.
- Las búsquedas y filtros se ejecutan en el backend y los listados son paginados. Contactos muestra activos por defecto; se puede consultar el estado inactivo mediante filtros.
- El usuario que crea un contacto se determina desde la autenticación, no desde un campo recibido del cliente.
- `PATCH /api/contacts/{id}` actualiza solo los campos enviados. Si se envía `phones`, `emails` o `types`, se reemplaza esa relación completa; por eso un arreglo vacío puede quitar teléfonos o correos, pero no se puede dejar al contacto sin ambos ni sin tipos.
- `DELETE /api/contacts/{id}` desactiva el contacto (`is_active=false`) y existe una operación separada para reactivarlo. `DELETE /api/contacts/{id}/permanent` elimina definitivamente el contacto y sus relaciones y borra su foto local. Aunque el modelo incluye soporte para `deleted_at`, la operación normal de papelera se basa en `is_active`, no en un borrado lógico.

La desactivación permite retirar un contacto de los listados habituales sin perderlo, mientras que la eliminación permanente queda explícita. Los detalles de cada ruta, parámetros y respuestas están en [docs/endpoints.md](docs/endpoints.md).

## Roles y autorización

La aplicación tiene los roles `admin` y `user`. El rol `admin` puede listar y crear usuarios; el rol `user` está destinado a las operaciones de contactos. Las rutas de contactos y tipos de contacto requieren autenticación, pero no se restringen a administradores. La API aplica estas reglas en las rutas y políticas, no en la interfaz por sí sola.

## Autenticación y duración de sesión

Hay dos duraciones distintas que no deben confundirse:

- **Sesión Laravel convencional:** el `.env.example` usa `SESSION_DRIVER=file` y `SESSION_LIFETIME=120`, es decir, 120 minutos de inactividad para sesiones que usen ese mecanismo. Esta configuración no define la duración de la sesión de autenticación del frontend.
- **Autenticación web actual:** `POST /api/login` crea un token Sanctum sin expiración temporal configurada y lo entrega cifrado dentro de una cookie `HttpOnly` llamada `contacyor_auth`. La cookie se configura para cinco años y se renueva en solicitudes autenticadas. `GET /api/user` recupera el usuario después de recargar la aplicación; `POST /api/logout` revoca el token actual y elimina la cookie.

La cookie usa `SameSite=Lax` por defecto y `Secure` en producción, salvo que se configure explícitamente de otra forma. Las rutas protegidas también aceptan tokens Sanctum `Bearer`. La duración prolongada hace persistente la autenticación, pero debe revisarse antes de un despliegue con usuarios reales; conviene establecer expiración y política de revocación adecuadas.

## Seguridad y configuración de integración

- Laravel almacena contraseñas con hash; el modelo de usuario oculta la contraseña y `remember_token` en sus respuestas.
- El login está limitado a seis intentos por minuto. Las solicitudes se validan con Form Requests y las operaciones de usuarios se autorizan por rol.
- Las solicitudes mutables desde navegador deben incluir un `Origin` permitido por `SANCTUM_STATEFUL_DOMAINS`. CORS permite credenciales y debe incluir solo los orígenes reales del frontend.
- El frontend debe enviar credenciales de cookie y consultar `GET /api/user` para restaurar el usuario. Configura ambos proyectos para el mismo host: cambiar entre `localhost` y `127.0.0.1` puede afectar cookies, CORS y dominios stateful.
- En producción usa HTTPS, `APP_DEBUG=false`, secretos únicos y protegidos, y una política de expiración para los tokens. No registres ni expongas tokens.
- El `.env.example` configura `MAIL_MAILER=log`; no hay envío real de correo ni flujo de restablecimiento conectado actualmente. Para añadir recuperación de contraseña, usa un enlace de un solo uso y con caducidad; no envíes contraseñas en texto claro.
- Las colas se configuran con `QUEUE_CONNECTION=database`, y las migraciones incluyen la tabla de trabajos. Si se agregan tareas encoladas, habrá que ejecutar un worker; el correo no se envía actualmente por esa cola.

Para cualquier origen adicional del frontend, actualiza y verifica en conjunto `CORS_ALLOWED_ORIGINS` y `SANCTUM_STATEFUL_DOMAINS`.
