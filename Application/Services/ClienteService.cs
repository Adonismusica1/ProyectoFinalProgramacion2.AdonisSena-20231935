using VehicleRentalSystem.Application.DTOs;
using VehicleRentalSystem.Domain.Entities;
using VehicleRentalSystem.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace VehicleRentalSystem.Application.Services
{
    public class ClienteService
    {
        private readonly AppDbContext _db;

        public ClienteService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<List<ClienteDto>> ListarAsync(string? query = null)
        {
            var clientes = _db.Clientes.Where(c => c.Activo);

            if (!string.IsNullOrEmpty(query))
            {
                clientes = clientes.Where(c =>
                    c.NombreCompleto.Contains(query) ||
                    c.DocumentoIdentidad.Contains(query) ||
                    c.Email.Contains(query));
            }

            return await clientes
                .Select(c => new ClienteDto(c.Id, c.NombreCompleto, c.DocumentoIdentidad, c.Email, c.Telefono))
                .ToListAsync();
        }

        public async Task<ClienteDto?> ObtenerAsync(Guid id)
        {
            var cliente = await _db.Clientes.FindAsync(id);
            if (cliente is null || !cliente.Activo)
                return null;

            return new ClienteDto(cliente.Id, cliente.NombreCompleto, cliente.DocumentoIdentidad, cliente.Email, cliente.Telefono);
        }

        public async Task<Guid> CrearAsync(CreateClienteDto dto)
        {
            var cliente = new Cliente
            {
                Id = Guid.NewGuid(),
                NombreCompleto = dto.NombreCompleto,
                DocumentoIdentidad = dto.DocumentoIdentidad,
                Email = dto.Email,
                Telefono = dto.Telefono,
                Activo = true
            };

            _db.Clientes.Add(cliente);
            await _db.SaveChangesAsync();

            return cliente.Id;
        }

        public async Task<bool> ActualizarAsync(Guid id, ClienteDto dto)
        {
            var cliente = await _db.Clientes.FindAsync(id);
            if (cliente is null)
                return false;

            cliente.NombreCompleto = dto.NombreCompleto;
            cliente.DocumentoIdentidad = dto.DocumentoIdentidad;
            cliente.Email = dto.Email;
            cliente.Telefono = dto.Telefono;

            await _db.SaveChangesAsync();

            return true;
        }

        public async Task<bool> ActualizarAsync(Guid id, CreateClienteDto dto)
        {
            var cliente = await _db.Clientes.FindAsync(id);
            if (cliente is null || !cliente.Activo)
                return false;

            cliente.NombreCompleto = dto.NombreCompleto;
            cliente.DocumentoIdentidad = dto.DocumentoIdentidad;
            cliente.Email = dto.Email;
            cliente.Telefono = dto.Telefono;

            await _db.SaveChangesAsync();

            return true;
        }

        public async Task<bool> EliminarAsync(Guid id)
        {
            var cliente = await _db.Clientes.FindAsync(id);
            if (cliente is null)
                return false;

            cliente.Activo = false;
            await _db.SaveChangesAsync();

            return true;
        }
    }
}
