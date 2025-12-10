using VehicleRentalSystem.Domain.Entities;
using VehicleRentalSystem.Infrastructure.Data;
using VehicleRentalSystem.Application.DTOs;
using Microsoft.EntityFrameworkCore;

namespace VehicleRentalSystem.Application.Services
{
    public class PagoService
    {
        private readonly AppDbContext _db;

        public PagoService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<Guid> CrearAsync(CreatePagoDto dto)
        {
            var pago = new Pago
            {
                Id = Guid.NewGuid(),
                ContratoId = dto.ContratoId,
                Monto = dto.Monto,
                FechaPago = DateTime.Now,
                MetodoPago = dto.MetodoPago,
                Referencia = dto.Referencia,
                Notas = dto.Notas,
                Activo = true
            };

            _db.Pagos.Add(pago);
            await _db.SaveChangesAsync();
            return pago.Id;
        }

        public async Task<List<PagoDto>> ListarPorContratoAsync(Guid contratoId)
        {
            return await _db.Pagos
                .Where(p => p.ContratoId == contratoId && p.Activo)
                .OrderByDescending(p => p.FechaPago)
                .Select(p => new PagoDto
                {
                    Id = p.Id,
                    ContratoId = p.ContratoId,
                    Monto = p.Monto,
                    FechaPago = p.FechaPago,
                    MetodoPago = p.MetodoPago,
                    Referencia = p.Referencia,
                    Notas = p.Notas
                })
                .ToListAsync();
        }

        public async Task<List<PagoDto>> ListarPorClienteAsync(Guid clienteId)
        {
            return await _db.Pagos
                .Where(p => p.Contrato!.ClienteId == clienteId && p.Activo)
                .OrderByDescending(p => p.FechaPago)
                .Select(p => new PagoDto
                {
                    Id = p.Id,
                    ContratoId = p.ContratoId,
                    Monto = p.Monto,
                    FechaPago = p.FechaPago,
                    MetodoPago = p.MetodoPago,
                    Referencia = p.Referencia,
                    Notas = p.Notas
                })
                .ToListAsync();
        }

        public async Task<PagoDto?> ObtenerAsync(Guid id)
        {
            var pago = await _db.Pagos.FindAsync(id);
            if (pago == null) return null;

            return new PagoDto
            {
                Id = pago.Id,
                ContratoId = pago.ContratoId,
                Monto = pago.Monto,
                FechaPago = pago.FechaPago,
                MetodoPago = pago.MetodoPago,
                Referencia = pago.Referencia,
                Notas = pago.Notas
            };
        }

        public async Task<decimal> ObtenerTotalPagadoAsync(Guid contratoId)
        {
            return await _db.Pagos
                .Where(p => p.ContratoId == contratoId && p.Activo)
                .SumAsync(p => p.Monto);
        }

        public async Task<bool> EliminarAsync(Guid id)
        {
            var pago = await _db.Pagos.FindAsync(id);
            if (pago == null) return false;

            pago.Activo = false;
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
