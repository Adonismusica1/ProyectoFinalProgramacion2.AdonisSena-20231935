-- Insertar vehículos
INSERT INTO Vehiculos (Placa, Marca, Modelo, Anio, Estado, PrecioBase, Activo) VALUES
('ABC-123', 'Toyota', 'Corolla', 2022, 0, 50.00, 1),
('XYZ-789', 'Honda', 'Civic', 2023, 0, 55.00, 1),
('DEF-456', 'Ford', 'Focus', 2021, 0, 45.00, 1),
('GHI-012', 'Chevrolet', 'Spark', 2022, 0, 40.00, 1),
('JKL-345', 'Nissan', 'Sentra', 2023, 0, 48.00, 1);

-- Insertar clientes
INSERT INTO Clientes (NombreCompleto, DocumentoIdentidad, Email, Telefono, Activo) VALUES
('Juan García López', '12345678', 'juan@email.com', '555-1234', 1),
('María Rodríguez Pérez', '87654321', 'maria@email.com', '555-5678', 1),
('Carlos Hernández Silva', '11223344', 'carlos@email.com', '555-9012', 1),
('Ana Martínez López', '55667788', 'ana@email.com', '555-3456', 1),
('Pedro Sánchez García', '99887766', 'pedro@email.com', '555-7890', 1);

-- Insertar contratos
INSERT INTO Contratos (VehiculoId, ClienteId, FechaInicio, FechaFin, PrecioPorDia, Estado, Activo) VALUES
(1, 1, '2025-12-10', '2025-12-15', 50.00, 0, 1),
(2, 2, '2025-12-12', '2025-12-17', 55.00, 0, 1),
(3, 3, '2025-12-09', '2025-12-20', 45.00, 0, 1),
(4, 4, '2025-12-11', '2025-12-18', 40.00, 0, 1);

-- Insertar mantenimientos
INSERT INTO Mantenimientos (VehiculoId, FechaProgramada, Tipo, Taller, Estado, Activo) VALUES
(1, '2025-12-22', 0, 'Taller Central', 0, 1),
(2, '2025-12-23', 1, 'Taller Norte', 0, 1),
(3, '2025-12-24', 2, 'Taller Central', 0, 1),
(5, '2025-12-25', 0, 'Taller Sur', 0, 1);
