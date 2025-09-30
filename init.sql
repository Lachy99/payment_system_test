-- Tabla para almacenar los usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para almacenar las tarjetas de los usuarios
CREATE TABLE tarjetas (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    numero_tarjeta VARCHAR(20) UNIQUE NOT NULL,
    fecha_expiracion VARCHAR(5) NOT NULL,
    cvv VARCHAR(4) NOT NULL,
    fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario
        FOREIGN KEY(usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE
);

-- Tabla para almacenar el historial de pagos
CREATE TABLE pagos (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    tarjeta_id INTEGER NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    fecha_pago TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario
        FOREIGN KEY(usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_tarjeta
        FOREIGN KEY(tarjeta_id)
        REFERENCES tarjetas(id)
        ON DELETE CASCADE
);

-- Índices para mejorar el rendimiento de las búsquedas
CREATE INDEX idx_tarjetas_usuario_id ON tarjetas(usuario_id);
CREATE INDEX idx_pagos_usuario_id ON pagos(usuario_id);