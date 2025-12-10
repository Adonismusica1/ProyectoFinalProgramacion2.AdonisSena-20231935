-- Migration: Initial Create
-- Created: 2025-12-09

CREATE TABLE IF NOT EXISTS Vehiculos (
    Id TEXT NOT NULL PRIMARY KEY,
    Placa TEXT NOT NULL UNIQUE,
    Marca TEXT NOT NULL,
    Modelo TEXT NOT NULL,
    Anio INTEGER NOT NULL,
    Estado INTEGER NOT NULL DEFAULT 0,
    Activo INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT CK_Vehiculo_Anio CHECK (Anio > 1900 AND Anio <= 2100)
);

CREATE TABLE IF NOT EXISTS Clientes (
    Id TEXT NOT NULL PRIMARY KEY,
    NombreCompleto TEXT NOT NULL,
    DocumentoIdentidad TEXT NOT NULL UNIQUE,
    Email TEXT NOT NULL UNIQUE,
    Telefono TEXT NOT NULL,
    Activo INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS Contratos (
    Id TEXT NOT NULL PRIMARY KEY,
    VehiculoId TEXT NOT NULL,
    ClienteId TEXT NOT NULL,
    FechaInicio TEXT NOT NULL,
    FechaFin TEXT NOT NULL,
    PrecioPorDia DECIMAL(10, 2) NOT NULL,
    Estado INTEGER NOT NULL DEFAULT 0,
    Observaciones TEXT,
    FOREIGN KEY (VehiculoId) REFERENCES Vehiculos(Id) ON DELETE CASCADE,
    FOREIGN KEY (ClienteId) REFERENCES Clientes(Id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Mantenimientos (
    Id TEXT NOT NULL PRIMARY KEY,
    VehiculoId TEXT NOT NULL,
    FechaProgramada TEXT NOT NULL,
    Tipo INTEGER NOT NULL,
    Estado INTEGER NOT NULL DEFAULT 0,
    Taller TEXT NOT NULL,
    Notas TEXT,
    FechaRealizado TEXT,
    FOREIGN KEY (VehiculoId) REFERENCES Vehiculos(Id) ON DELETE CASCADE
);

-- Índices
CREATE INDEX IF NOT EXISTS IX_Contratos_VehiculoId ON Contratos(VehiculoId);
CREATE INDEX IF NOT EXISTS IX_Contratos_ClienteId ON Contratos(ClienteId);
CREATE INDEX IF NOT EXISTS IX_Contratos_Estado ON Contratos(Estado);
CREATE INDEX IF NOT EXISTS IX_Mantenimientos_VehiculoId ON Mantenimientos(VehiculoId);
CREATE INDEX IF NOT EXISTS IX_Mantenimientos_Estado ON Mantenimientos(Estado);
CREATE INDEX IF NOT EXISTS IX_Mantenimientos_FechaProgramada ON Mantenimientos(FechaProgramada);
CREATE INDEX IF NOT EXISTS IX_Vehiculos_Estado ON Vehiculos(Estado);
CREATE INDEX IF NOT EXISTS IX_Clientes_Activo ON Clientes(Activo);
