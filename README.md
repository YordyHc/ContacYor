# ContacYor

![alt text](image.png)

Aplicacion web de la prueba tecnica sobre gestor de contactos. El repositorio contiene dos aplicaciones independientes: una API Laravel y una interfaz Next.js; cada una tiene sus dependencias y comandos propios.

## Requisitos generales

- PHP 8.3 o superior y Composer.
- PostgreSQL.
- Node.js 20.9 o superior y npm para Next.js 16.
- Git para obtener el repositorio.

La instalacion, configuracion y comandos detallados estan en [backend/README.md](backend/README.md) y [frontend/README.md](frontend/README.md). Para desarrollo local, el backend se sirve normalmente en `http://localhost:8000` y el frontend en `http://localhost:3000`.

## Tecnologias y responsabilidades

| Aplicacion | Tecnologias                                                                                                     | Responsabilidad                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Backend    | PHP, Laravel 13, Laravel Sanctum y PostgreSQL                                                                   | API, autenticacion, validacion, reglas de negocio y persistencia |
| Frontend   | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, TanStack Query, Axios, Framer Motion y React Icons | Interfaz, navegacion, formularios y consumo de la API            |

No hay un workspace, paquete compartido ni compilacion unica en la raiz. Laravel concentra la API y el acceso a datos; Next.js presenta la interfaz y consume esa API mediante `NEXT_PUBLIC_API_URL`.

## Funcionalidad y reglas de negocio

- Los contactos se identifican con un DNI unico de exactamente 8 digitos y tienen nombre y apellidos obligatorios.
- Cada contacto debe tener al menos un telefono o un correo, y al menos un tipo de contacto. Puede tener varios telefonos y correos, con etiquetas e indicador de principal.
- Un contacto puede desactivarse y reactivarse sin borrarlo. La eliminacion permanente es una accion separada que elimina tambien sus telefonos, correos y asignaciones de tipos. Asi se distingue la retirada temporal de la destruccion de datos.
- La lista muestra contactos activos por defecto y permite filtrar/buscar y paginar. El creador se obtiene del usuario autenticado, no de un valor enviado por el cliente.
- Solo administradores pueden listar y crear usuarios. Las rutas de contactos requieren autenticacion.

Estas reglas mantienen la informacion minima util para contactar a una persona, evitan duplicados de identidad y permiten recuperar contactos desactivados sin impedir una eliminacion definitiva cuando sea necesaria.

## Decisiones principales

- **Stack separado por responsabilidad:** Laravel proporciona rutas API, validacion y persistencia; Next.js y React implementan la experiencia web. Esta separacion permite evolucionar la interfaz y la API por separado.
- **Modelo de datos relacional:** PostgreSQL guarda usuarios, roles, contactos, telefonos, correos y tipos. Telefonos y correos son relaciones uno-a-muchos; los tipos se relacionan muchos-a-muchos. Las migraciones Laravel son la fuente del esquema.
- **Consultas escalables:** los listados de contactos y usuarios son paginados en la API; el frontend consulta esos resultados mediante TanStack Query.
- **Framework o agente:** los frameworks del producto son Laravel y Next.js/React, usados para backend/API y frontend, respectivamente. No hay un agente de IA incorporado en la aplicacion.

## Sesion y seguridad actuales

Laravel Sanctum emite un token de acceso al iniciar sesion. El frontend no lo recibe en el cuerpo de la respuesta: el backend lo cifra con la clave de la aplicacion y lo entrega en una cookie `HttpOnly`, que Axios envia en las solicitudes. Al recargar, el frontend consulta `GET /api/user`; al cerrar sesion, el backend revoca el token y borra la cookie.

La cookie dura cinco anos y el token del servidor no tiene expiracion temporal configurada. La cookie usa `SameSite=Lax` por defecto y `Secure` en produccion; por su larga duracion, reducir y configurar la expiracion es una mejora de seguridad prioritaria.

Medidas implementadas: contrasenas con hash de Laravel; contrasena y `remember_token` ocultos en el modelo; limite de seis intentos de login por minuto; validacion de entradas; comprobacion de origen para solicitudes mutables desde navegador; y autorizacion por rol para operaciones de usuarios. CORS y `SANCTUM_STATEFUL_DOMAINS` deben configurarse para los dominios reales. Los secretos y credenciales deben permanecer en archivos `.env` no versionados.

## Mejoras propuestas, por prioridad

1. **P0 - Recuperacion segura de cuenta y sesion:** incorporar restablecimiento mediante enlace de un solo uso y caducidad; configurar Gmail SMTP para el primer despliegue si se desea. No enviar contrasenas en texto claro por correo: el usuario debe establecer una nueva. Reducir tambien la duracion del token/cookie y permitir revocacion por expiracion.
2. **P1 - Respaldo y auditoria (recomendacion):** establecer copias de seguridad de PostgreSQL y un procedimiento de restauracion verificado; registrar cambios relevantes de contactos y usuarios para poder rastrear acciones.
3. **P1 - Dockerizar:** preparar Docker Compose para frontend, backend y PostgreSQL, con configuracion de desarrollo documentada y secretos fuera de las imagenes.
4. **P2 - Cloudinary para imagenes:** reemplazar el almacenamiento local actual por almacenamiento de medios persistente; guardar referencias seguras a las imagenes y conservar validaciones de tipo y tamano.
5. **P2 - Mejorar estilo y experiencia visual:** pulir consistencia de componentes, estados de carga/error, accesibilidad y comportamiento en pantallas pequenas.

Los puntos de esta lista son propuestas; Gmail, Cloudinary y Docker aun no forman parte de la implementacion actual. Hoy las fotos se guardan en el disco publico local del backend.

## Documentacion por aplicacion

- [Backend: instalacion, configuracion y API](backend/README.md)
- [Frontend: instalacion y desarrollo](frontend/README.md)
- [Detalle de endpoints](backend/docs/endpoints.md)
