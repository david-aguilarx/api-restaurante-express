# API de Reservaciones - Restaurante

API REST construida con **Node.js**, **Express** y **PostgreSQL** para gestionar reservaciones de mesas en un restaurante. Incluye autenticación con **JWT**, encriptación de contraseñas con **bcrypt**, y control de acceso por roles (**cliente** / **admin**).

## Tecnologías utilizadas

- Node.js + Express
- PostgreSQL (`pg`)
- JSON Web Tokens (`jsonwebtoken`)
- bcrypt
- dotenv

## Requisitos previos

- Node.js instalado
- PostgreSQL instalado (local o en la nube)

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/TU-USUARIO/restaurante-api.git
   cd restaurante-api
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea la base de datos en PostgreSQL:
   ```sql
   CREATE DATABASE restaurante_db;
   ```

4. Carga el esquema y los datos de prueba:
   ```bash
   psql -U postgres -d restaurante_db -f database/schema.sql
   ```
   (o ejecuta el contenido de `database/schema.sql` desde pgAdmin / Query Tool)

5. Crea tu archivo `.env` en la raíz del proyecto, basado en `.env.example`:
   ```env
   PORT=3000
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=restaurante_db
   DB_PASSWORD=tu_contraseña
   DB_PORT=5432
   JWT_SECRET=una_clave_secreta_larga_y_aleatoria
   ```

6. Inicia el servidor:
   ```bash
   npm run dev
   ```

El servidor corre en `http://localhost:3000`.

## Usuario de prueba (seed)

| Correo | Contraseña | Rol |
|---|---|---|
| carlos@email.com | 123456 | admin |
| ana@email.com | 123456 | cliente |
| luis@email.com | 123456 | cliente |

## Endpoints

### Autenticación — `/api/auth`

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| POST | `/api/auth/register` | Registro de nuevo usuario (cliente) | Público |
| POST | `/api/auth/login` | Login — devuelve JWT firmado | Público |
| GET | `/api/auth/perfil` | Datos del usuario autenticado | Cliente/Admin (requiere token) |

### Mesas — `/api/mesas`

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/mesas` | Listar mesas (filtro `?disponible=true`) | Público |
| GET | `/api/mesas/:id` | Detalle de una mesa | Público |
| POST | `/api/mesas` | Crear nueva mesa | Admin |
| PUT | `/api/mesas/:id` | Actualizar datos de mesa | Admin |
| DELETE | `/api/mesas/:id` | Desactivar mesa (soft delete) | Admin |

### Reservaciones — `/api/reservaciones`

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| POST | `/api/reservaciones` | Crear reservación (valida disponibilidad de mesa) | Cliente |
| GET | `/api/reservaciones/mis` | Mis reservaciones (usuario actual) | Cliente |
| GET | `/api/reservaciones` | Todas las reservaciones (filtros `?estado=` `?fecha=`) | Admin |
| PUT | `/api/reservaciones/:id/estado` | Cambiar estado de una reservación | Admin |
| DELETE | `/api/reservaciones/:id` | Cancelar propia reservación | Cliente |

## Autenticación

Las rutas protegidas requieren un header:

```
Authorization: Bearer <token>
```

El token se obtiene al hacer login en `/api/auth/login`.

## Códigos de estado HTTP utilizados

| Código | Significado |
|---|---|
| 200 | Solicitud exitosa |
| 201 | Recurso creado exitosamente |
| 400 | Datos inválidos o incompletos |
| 401 | No autenticado / token inválido |
| 403 | Sin permisos para esta acción |
| 404 | Recurso no encontrado |
| 409 | Conflicto (ej. mesa ya reservada en ese horario, correo duplicado) |

## Estructura del proyecto

```
restaurante-api/
├── database/
│   └── schema.sql
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── mesas.controller.js
│   │   └── reservaciones.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── roles.middleware.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── mesas.routes.js
│   │   └── reservaciones.routes.js
│   └── app.js
├── .env.example
├── .gitignore
├── index.js
└── package.json
```

## Autor

David Aguilar
