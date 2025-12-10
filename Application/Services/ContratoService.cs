using VehicleRentalSystem.Application.DTOs;
using VehicleRentalSystem.Domain.Entities;
using VehicleRentalSystem.Domain.Enums;
using VehicleRentalSystem.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace VehicleRentalSystem.Application.Services
{
    public class ContratoService
    {
        private readonly AppDbContext _db;

        public ContratoService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<Guid?> CrearContratoAsync(CreateContratoDto dto)
        {
            // Verificar si hay contratos que se solapan
            var overlaps = await _db.Contratos
                .Where(c => c.VehiculoId == dto.VehiculoId && c.Estado == EstadoContrato.Activo
                    && c.FechaInicio <= dto.FechaFin && dto.FechaInicio <= c.FechaFin)
                .AnyAsync();

            // Verificar si hay mantenimientos que se solapan
            var mantenimientoSolapa = await _db.Mantenimientos
                .Where(m => m.VehiculoId == dto.VehiculoId && m.Estado != EstadoCita.Completada
                    && m.FechaProgramada <= dto.FechaFin && dto.FechaInicio <= m.FechaProgramada)
                .AnyAsync();

            if (overlaps || mantenimientoSolapa)
                return null;

            var contrato = new Contrato
            {
                Id = Guid.NewGuid(),
                VehiculoId = dto.VehiculoId,
                ClienteId = dto.ClienteId,
                FechaInicio = dto.FechaInicio,
                FechaFin = dto.FechaFin,
                PrecioPorDia = dto.PrecioPorDia,
                Observaciones = dto.Observaciones
            };

            _db.Contratos.Add(contrato);
            await _db.SaveChangesAsync();

            // Marcar vehículo como reservado
            var vehiculo = await _db.Vehiculos.FindAsync(dto.VehiculoId);
            if (vehiculo is not null)
            {
                vehiculo.Estado = EstadoVehiculo.Reservado;
                await _db.SaveChangesAsync();
            }

            return contrato.Id;
        }

        public async Task<List<ContratoDto>> ListarAsync()
        {
            return await _db.Contratos
                .Include(c => c.Vehiculo)
                .Include(c => c.Cliente)
                .Select(c => new ContratoDto(
                    c.Id, 
                    c.VehiculoId, 
                    c.ClienteId, 
                    c.FechaInicio, 
                    c.FechaFin, 
                    c.PrecioPorDia, 
                    c.Estado,
                    c.Vehiculo.Placa,
                    c.Cliente.NombreCompleto))
                .ToListAsync();
        }

        public async Task<ContratoDto?> ObtenerAsync(Guid id)
        {
            var contrato = await _db.Contratos
                .Include(c => c.Vehiculo)
                .Include(c => c.Cliente)
                .FirstOrDefaultAsync(x => x.Id == id);
            if (contrato is null)
                return null;

            return new ContratoDto(
                contrato.Id, 
                contrato.VehiculoId, 
                contrato.ClienteId, 
                contrato.FechaInicio, 
                contrato.FechaFin, 
                contrato.PrecioPorDia, 
                contrato.Estado,
                contrato.Vehiculo.Placa,
                contrato.Cliente.NombreCompleto);
        }

        public async Task<bool> ActualizarAsync(Guid id, CreateContratoDto dto)
        {
            var contrato = await _db.Contratos.FirstOrDefaultAsync(x => x.Id == id);
            if (contrato == null) return false;

            contrato.FechaInicio = dto.FechaInicio;
            contrato.FechaFin = dto.FechaFin;
            contrato.PrecioPorDia = dto.PrecioPorDia;
            contrato.Observaciones = dto.Observaciones;
            contrato.ClienteId = dto.ClienteId;

            _db.Contratos.Update(contrato);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<bool> CambiarEstadoAsync(Guid id, EstadoContrato nuevoEstado)
        {
            var contrato = await _db.Contratos
                .Include(c => c.Vehiculo)
                .FirstOrDefaultAsync(x => x.Id == id);
            if (contrato == null) return false;

            contrato.Estado = nuevoEstado;
            
            // Si se devuelve el vehículo, marca como disponible
            if (nuevoEstado == EstadoContrato.Finalizado && contrato.Vehiculo != null)
            {
                contrato.Vehiculo.Estado = EstadoVehiculo.Disponible;
                _db.Vehiculos.Update(contrato.Vehiculo);
            }

            _db.Contratos.Update(contrato);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
