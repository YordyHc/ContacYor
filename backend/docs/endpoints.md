# API de ContacYor

Este documento describe los endpoints registrados actualmente en `routes/api.php`.

## Base URL

```text
http://127.0.0.1:8000
```

Inicia el servidor desde `backend/`:

```bash
php artisan serve
```

Todas las rutas comienzan con `/api`.

## Usuarios sembrados para desarrollo

Al ejecutar `DatabaseSeeder`, las credenciales disponibles son las configuradas mediante `SEED_USER_EMAIL` y `SEED_USER_PASSWORD`; en el entorno actual son `admin@example.com` y `123456`.

No uses estas credenciales en produccion.

## Autenticacion

La API acepta una cookie `HttpOnly` llamada `contacyor_auth` o un token Sanctum enviado como `Authorization: Bearer <token>`.

El endpoint `POST /api/login` entrega el token solo mediante la cookie. El cuerpo no incluye el token. Las solicitudes mutables desde un navegador deben enviar el encabezado `Origin`; el origen debe aparecer en `SANCTUM_STATEFUL_DOMAINS`.

### POST /api/login

Body:

```json
{
    "email": "admin@example.com",
    "password": "123456"
}
```

Ejemplo con cookie:

```bash
curl -i -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d '{"email":"admin@example.com","password":"123456"}' \
  -c cookies.txt
```

Respuesta `200`:

```json
{
    "user": {
        "id": 1,
        "name": "yordy",
        "email": "admin@example.com",
        "email_verified_at": null
    }
}
```

Respuestas posibles:

- `422`: faltan campos o el formato de email no es valido.
- `401`: las credenciales no son validas.
- `403`: el encabezado `Origin` no esta permitido.
- `429`: se supero el limite de intentos.

### GET /api/user

Requiere autenticacion.

```bash
curl -i http://127.0.0.1:8000/api/user \
  -b cookies.txt
```

Respuesta `200`: objeto del usuario autenticado.

### POST /api/users

Requiere autenticacion y rol `admin`. Crea un usuario con uno de los roles existentes; actualmente `admin` o `user`.

Body:

```json
{
    "name": "Ana Perez",
    "email": "ana@example.com",
    "password": "password-seguro",
    "role": "user"
}
```

Ejemplo:

```bash
curl -i -X POST http://127.0.0.1:8000/api/users \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt \
  -d '{"name":"Ana Perez","email":"ana@example.com","password":"password-seguro","role":"user"}'
```

Restricciones:

- `name`: obligatorio, texto, maximo 150 caracteres.
- `email`: obligatorio, correo valido, maximo 255 caracteres y unico.
- `password`: obligatorio, texto, minimo 8 caracteres.
- `role`: obligatorio y debe coincidir con el nombre de un rol existente.

Respuesta `201`: objeto `user` con los datos del usuario y su relacion `role`. Responde `403` si el usuario autenticado no tiene rol `admin` y `422` si los datos no son validos.

### POST /api/logout

Requiere autenticacion. Revoca el token actual y elimina la cookie.

```bash
curl -i -X POST http://127.0.0.1:8000/api/logout \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt \
  -c cookies.txt
```

Respuesta `200`:

```json
{
    "message": "Sesion cerrada correctamente."
}
```

### GET /api/users

Requiere autenticacion y rol `admin`. Devuelve usuarios paginados con solo su ID, nombre, correo y rol.

Parametros opcionales:

| Parametro  | Tipo    | Restricciones                                                 |
| ---------- | ------- | ------------------------------------------------------------- |
| `search`   | string  | Maximo 150 caracteres; busca coincidencias en nombre o correo |
| `per_page` | integer | Entre 1 y 100; 15 por defecto                                 |
| `page`     | integer | Mayor o igual a 1                                             |

```bash
curl -i "http://127.0.0.1:8000/api/users?search=ana&per_page=20&page=1" \
  -b cookies.txt
```

Respuesta `200`: coleccion paginada de Laravel con los campos permitidos. Responde `403` si el usuario autenticado no tiene rol `admin` y `422` si los parametros son invalidos.

## Contactos

Todas las rutas de contactos requieren autenticacion.

### GET /api/contact-types

Devuelve los tipos de contacto disponibles, ordenados por nombre. Los IDs se usan en el campo `types` al crear o actualizar un contacto.

```bash
curl -i http://127.0.0.1:8000/api/contact-types \
  -b cookies.txt
```

Respuesta `200`:

```json
{
    "data": [
        {
            "id": 1,
            "name": "Cliente",
            "description": "Persona o empresa que recibe productos o servicios."
        }
    ]
}
```

### Forma de un contacto

```json
{
    "id": 1,
    "dni": "12345678",
    "first_name": "Ana",
    "last_name": "Perez",
    "photo_path": null,
    "photo_url": null,
    "is_active": true,
    "phones": [
        {
            "id": 1,
            "phone": "999111222",
            "label": "Movil",
            "is_primary": true
        }
    ],
    "emails": [
        {
            "id": 1,
            "email": "ana@example.com",
            "label": "Personal",
            "is_primary": true
        }
    ],
    "types": [
        {
            "id": 1,
            "name": "Cliente",
            "description": "Contacto cliente"
        }
    ]
}
```

Los arreglos `phones`, `emails` y `types` solo aparecen en respuestas cuyo recurso cargo esas relaciones. Las operaciones de crear, mostrar y actualizar cargan las relaciones.

### GET /api/contacts

Lista contactos activos por defecto.

Parametros opcionales:

| Parametro    | Tipo    | Restricciones                               |
| ------------ | ------- | ------------------------------------------- |
| `search`     | string  | Maximo 150 caracteres; coincidencia parcial en DNI, nombre y apellido         |
| `dni`        | string  | Maximo 8 caracteres; coincidencia parcial   |
| `first_name` | string  | Maximo 100 caracteres; coincidencia parcial |
| `last_name`  | string  | Maximo 150 caracteres; coincidencia parcial |
| `is_active`  | boolean | `true`/`false`, `1`/`0`, `on`/`off`         |
| `per_page`   | integer | Entre 1 y 100; 15 por defecto               |
| `page`       | integer | Mayor o igual a 1                           |

Ejemplo:

```bash
curl -i "http://127.0.0.1:8000/api/contacts?search=ana&is_active=true&per_page=20&page=1" \
  -b cookies.txt
```

El parametro `search` busca coincidencias parciales en DNI, nombre y apellido. Si el termino tiene varias palabras, cada palabra puede coincidir con cualquiera de esos campos.

Respuesta `200`: coleccion paginada de Laravel:

```json
{
    "data": [],
    "links": {
        "first": "http://127.0.0.1:8000/api/contacts?page=1",
        "last": "http://127.0.0.1:8000/api/contacts?page=1",
        "prev": null,
        "next": null
    },
    "meta": {
        "current_page": 1,
        "from": null,
        "last_page": 1,
        "per_page": 20,
        "to": null,
        "total": 0
    }
}
```

Para listar inactivos:

```bash
curl -i "http://127.0.0.1:8000/api/contacts?is_active=0" \
  -b cookies.txt
```

### GET /api/contacts/{id}

Devuelve el detalle de un contacto activo o inactivo. Los contactos eliminados logicamente no se exponen.

```bash
curl -i http://127.0.0.1:8000/api/contacts/1 \
  -b cookies.txt
```

Respuesta `200`: un objeto de contacto.

### POST /api/contacts

El usuario autenticado se registra en `created_by`; no envies este campo.

Body:

```json
{
    "dni": "12345678",
    "first_name": "Ana",
    "last_name": "Perez",
    "photo_path": null,
    "is_active": true,
    "phones": [
        {
            "phone": "999111222",
            "label": "Movil",
            "is_primary": true
        }
    ],
    "emails": [
        {
            "email": "ana@example.com",
            "label": "Personal",
            "is_primary": true
        }
    ],
    "types": [1]
}
```

Ejemplo:

```bash
curl -i -X POST http://127.0.0.1:8000/api/contacts \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt \
  -d '{"dni":"12345678","first_name":"Ana","last_name":"Perez","phones":[{"phone":"999111222","label":"Movil","is_primary":true}],"emails":[{"email":"ana@example.com","label":"Personal","is_primary":true}],"types":[1]}'
```

Respuesta `201`: el contacto creado con sus relaciones.

Restricciones:

- `dni`: obligatorio, exactamente 8 digitos y unico.
- `first_name`: obligatorio, texto, maximo 100 caracteres.
- `last_name`: obligatorio, texto, maximo 150 caracteres.
- `is_active`: opcional, booleano.
- `phones` y `emails`: debe enviarse al menos un telefono o un correo; cada telefono requiere `phone` y cada correo debe ser valido.
- `types`: obligatorio, arreglo con al menos un ID existente en `contact_types`.

La foto se carga por separado mediante `POST /api/contacts/{id}/photo`, usando `multipart/form-data` y el campo `photo`. Esto crea o reemplaza la foto actual; `photo_path` no se puede asignar desde las operaciones de crear o actualizar contacto.

Restricciones de la foto:

- Formatos: JPG/JPEG, PNG o WebP.
- Tamano: entre 1 KB y 5 MB.
- Dimensiones: entre 100×100 y 4096×4096 pixeles.
- La imagen se guarda en `storage/app/public/contacts`; la respuesta incluye la ruta `photo_path` y la URL publica `photo_url`.

Ejemplo:

```bash
curl -i -X POST http://127.0.0.1:8000/api/contacts/1/photo \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt \
  -F "photo=@C:/imagenes/contacto.jpg"
```

La respuesta `200` devuelve el contacto actualizado. Para que la URL publica funcione, crea el enlace de almacenamiento una vez desde `backend/`:

```bash
php artisan storage:link
```

### PATCH /api/contacts/{id}

Actualiza solo los campos enviados.

```json
{
    "first_name": "Ana Maria",
    "phones": [
        {
            "phone": "988222111",
            "label": "Trabajo",
            "is_primary": true
        }
    ],
    "emails": [],
    "types": [2]
}
```

Ejemplo:

```bash
curl -i -X PATCH http://127.0.0.1:8000/api/contacts/1 \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt \
  -d '{"first_name":"Ana Maria","phones":[],"types":[2]}'
```

Respuesta `200`: el contacto actualizado con sus relaciones.

Enviar `phones`, `emails` o `types` reemplaza por completo la relacion correspondiente. Un arreglo vacio elimina todas sus asignaciones, pero el contacto debe conservar al menos un telefono o correo y un tipo. Enviar `types` como arreglo vacio no es valido.

Las reglas son iguales a las de creacion para los campos enviados. Los campos marcados como `sometimes` pueden omitirse.

### PATCH /api/contacts/{id}/activate

Reactiva un contacto estableciendo `is_active=true`.

```bash
curl -i -X PATCH http://127.0.0.1:8000/api/contacts/1/activate \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt
```

Respuesta `200`: el contacto actualizado con sus relaciones.

### DELETE /api/contacts/{id}

Desactiva un contacto estableciendo `is_active=false`; no lo elimina fisicamente.

```bash
curl -i -X DELETE http://127.0.0.1:8000/api/contacts/1 \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt
```

Respuesta `200`: el contacto actualizado con `is_active=false`.

### DELETE /api/contacts/{id}/permanent

Elimina definitivamente el contacto, sus telefonos, correos y asignaciones de tipos.

```bash
curl -i -X DELETE http://127.0.0.1:8000/api/contacts/1/permanent \
  -H "Origin: http://localhost:3000" \
  -b cookies.txt
```

Respuesta `204`, sin cuerpo.

## Respuestas de error comunes

| Estado | Situacion                                                    |
| ------ | ------------------------------------------------------------ |
| `401`  | Falta autenticacion, cookie invalida o token bearer invalido |
| `403`  | El origen mutable no esta permitido                          |
| `422`  | Validacion fallida; Laravel devuelve `message` y `errors`    |
| `404`  | Contacto no encontrado                                       |
| `429`  | Limite de intentos excedido en login                         |

Ejemplo de error de validacion:

```json
{
    "message": "El DNI es obligatorio.",
    "errors": {
        "dni": ["El DNI es obligatorio."]
    }
}
```

Las excepciones inesperadas durante una operación de base de datos se responden con el error JSON estándar de Laravel; las transacciones revierten automáticamente los cambios cuando ocurre una excepción.
