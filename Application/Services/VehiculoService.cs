using VehicleRentalSystem.Application.DTOs;
using VehicleRentalSystem.Domain.Entities;
using VehicleRentalSystem.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace VehicleRentalSystem.Application.Services
{
    public class VehiculoService
    {
        private readonly AppDbContext _db;

        public VehiculoService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<List<VehiculoDto>> ListarAsync(string? query = null)
        {
            var vehiculos = _db.Vehiculos.Where(v => v.Activo);

            if (!string.IsNullOrEmpty(query))
            {
                vehiculos = vehiculos.Where(v =>
                    v.Placa.Contains(query) ||
                    v.Marca.Contains(query) ||
                    v.Modelo.Contains(query));
            }

            return await vehiculos
                .Select(v => new VehiculoDto(v.Id, v.Placa, v.Marca, v.Modelo, v.Anio, v.Estado, v.PrecioBase))
                .ToListAsync();
        }

        public async Task<VehiculoDto?> ObtenerAsync(Guid id)
        {
            var vehiculo = await _db.Vehiculos.FindAsync(id);
            if (vehiculo is null || !vehiculo.Activo)
                return null;

            return new VehiculoDto(vehiculo.Id, vehiculo.Placa, vehiculo.Marca, vehiculo.Modelo, vehiculo.Anio, vehiculo.Estado, vehiculo.PrecioBase);
        }

        public async Task<Guid> CrearAsync(CreateVehiculoDto dto)
        {
            var vehiculo = new Vehiculo
            {
                Id = Guid.NewGuid(),
                Placa = dto.Placa,
                Marca = dto.Marca,
                Modelo = dto.Modelo,
                Anio = dto.Anio,
                PrecioBase = dto.PrecioBase,
                Activo = true
            };

            _db.Vehiculos.Add(vehiculo);
            await _db.SaveChangesAsync();

            return vehiculo.Id;
        }

        public async Task<bool> ActualizarAsync(Guid id, CreateVehiculoDto dto)
        {
            var vehiculo = await _db.Vehiculos.FindAsync(id);
            if (vehiculo is null || !vehiculo.Activo)
                return false;

            vehiculo.Placa = dto.Placa;
            vehiculo.Marca = dto.Marca;
            vehiculo.Modelo = dto.Modelo;
            vehiculo.Anio = dto.Anio;
            vehiculo.PrecioBase = dto.PrecioBase;

            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<bool> CambiarEstadoAsync(Guid id, Domain.Enums.EstadoVehiculo estado)
        {
            var vehiculo = await _db.Vehiculos.FindAsync(id);
            if (vehiculo is null)
                return false;

            vehiculo.Estado = estado;
            await _db.SaveChangesAsync();

            return true;
        }

        public async Task<bool> EliminarAsync(Guid id)
        {
            var vehiculo = await _db.Vehiculos.FindAsync(id);
            if (vehiculo is null)
                return false;

            vehiculo.Activo = false;
            await _db.SaveChangesAsync();

            return true;
        }
    }
}
