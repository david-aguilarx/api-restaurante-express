-- schema.sql
-- Base de datos: restaurante_db
-- Versión limpia, compatible con pgAdmin, DBeaver o psql

DROP TABLE IF EXISTS reservaciones CASCADE;
DROP TABLE IF EXISTS mesas CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;
DROP TYPE IF EXISTS "Estado";
DROP TYPE IF EXISTS "Rol";

CREATE TYPE "Rol" AS ENUM ('cliente', 'admin');
CREATE TYPE "Estado" AS ENUM ('pendiente', 'confirmada', 'cancelada');

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol "Rol" NOT NULL DEFAULT 'cliente',
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE mesas (
    id SERIAL PRIMARY KEY,
    numero INTEGER NOT NULL UNIQUE,
    capacidad INTEGER NOT NULL,
    disponible BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE reservaciones (
    id SERIAL PRIMARY KEY,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    personas INTEGER NOT NULL,
    estado "Estado" NOT NULL DEFAULT 'pendiente',
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    mesa_id INTEGER NOT NULL REFERENCES mesas(id),
    created_at TIMESTAMP DEFAULT now()
);

-- Seed: datos de prueba
-- Nota: en producción, las contraseñas se encriptan con bcrypt al registrarse.
-- Este hash corresponde a la contraseña "123456" (para pruebas del usuario admin).
INSERT INTO usuarios (nombre, correo, password, rol) VALUES
('Carlos Mendoza', 'carlos@email.com', '$2b$10$4oF.uTDzb.uHD3Zy0V27O.f8WfqdutNJTtUPXiC0vsqlw3wdiIlxW', 'admin'),
('Ana García', 'ana@email.com', '$2b$10$4oF.uTDzb.uHD3Zy0V27O.f8WfqdutNJTtUPXiC0vsqlw3wdiIlxW', 'cliente'),
('Luis Pérez', 'luis@email.com', '$2b$10$4oF.uTDzb.uHD3Zy0V27O.f8WfqdutNJTtUPXiC0vsqlw3wdiIlxW', 'cliente');

INSERT INTO mesas (numero, capacidad, disponible) VALUES
(1, 2, true),
(2, 10, true),
(3, 6, true),
(18, 6, true);

INSERT INTO reservaciones (fecha, hora, personas, estado, usuario_id, mesa_id) VALUES
('2026-06-25', '12:00:00', 2, 'confirmada', 2, 1),
('2026-06-25', '14:00:00', 4, 'pendiente', 3, 2),
('2026-06-26', '19:00:00', 5, 'pendiente', 2, 3);