using VehicleRentalSystem.Application.DTOs;
using VehicleRentalSystem.Domain.Entities;
using VehicleRentalSystem.Domain.Enums;
using VehicleRentalSystem.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace VehicleRentalSystem.Application.Services
{
    public class MantenimientoService
    {
        private readonly AppDbContext _db;

        public MantenimientoService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<Guid> ProgramarAsync(CreateMantenimientoDto dto)
        {
            var v = await _db.Vehiculos.FindAsync(dto.VehiculoId) 
                ?? throw new InvalidOperationException("Vehículo inexistente");

            var cita = new Mantenimiento
            {
                Id = Guid.NewGuid(),
                VehiculoId = dto.VehiculoId,
                FechaProgramada = dto.FechaProgramada,
                Tipo = dto.Tipo,
                Taller = dto.Taller,
                Notas = dto.Notas,
                Estado = EstadoCita.Programada
            };

            _db.Mantenimientos.Add(cita);
            v.Estado = EstadoVehiculo.EnMantenimiento;
            await _db.SaveChangesAsync();

            return cita.Id;
        }

        public async Task<bool> ActualizarEstadoAsync(Guid id, UpdateCitaEstadoDto dto)
        {
            var m = await _db.Mantenimientos.FindAsync(id);
            if (m is null)
                return false;

            m.Estado = dto.Estado;
            m.FechaRealizado = dto.FechaRealizado ?? m.FechaRealizado;
            m.Notas = dto.Notas ?? m.Notas;

            // Si completada, liberar vehículo si no hay otros bloqueos
            if (dto.Estado == EstadoCita.Completada)
            {
                var v = await _db.Vehiculos.FindAsync(m.VehiculoId);
                if (v is not null)
                {
                    var tieneContratoActivo = await _db.Contratos.AnyAsync(c =>
                        c.VehiculoId == v.Id && c.Estado == EstadoContrato.Activo &&
                        c.FechaInicio <= DateTime.UtcNow && DateTime.UtcNow <= c.FechaFin);

                    v.Estado = tieneContratoActivo ? EstadoVehiculo.Reservado : EstadoVehiculo.Disponible;
                }
            }

            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<List<MantenimientoDto>> ListarAsync(Guid? vehiculoId = null, EstadoCita? estado = null)
        {
            var query = _db.Mantenimientos.Include(m => m.Vehiculo).AsQueryable();

            if (vehiculoId.HasValue)
                query = query.Where(m => m.VehiculoId == vehiculoId);

            if (estado.HasValue)
                query = query.Where(m => m.Estado == estado);

            return await query
                .Select(m => new MantenimientoDto(m.Id, m.VehiculoId, m.FechaProgramada, m.Tipo, m.Estado, m.Taller, m.Notas, m.FechaRealizado, m.Vehiculo.Placa))
                .ToListAsync();
        }

        public async Task<MantenimientoDto?> ObtenerAsync(Guid id)
        {
            var mantenimiento = await _db.Mantenimientos.Include(m => m.Vehiculo).FirstOrDefaultAsync(x => x.Id == id);
            if (mantenimiento is null)
                return null;

            return new MantenimientoDto(mantenimiento.Id, mantenimiento.VehiculoId, mantenimiento.FechaProgramada, 
                mantenimiento.Tipo, mantenimiento.Estado, mantenimiento.Taller, mantenimiento.Notas, mantenimiento.FechaRealizado, mantenimiento.Vehiculo.Placa);
        }
    }
}
