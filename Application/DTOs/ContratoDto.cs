using VehicleRentalSystem.Domain.Enums;

namespace VehicleRentalSystem.Application.DTOs
{
    public record ContratoDto(
        Guid Id, 
        Guid VehiculoId, 
        Guid ClienteId,
        DateTime FechaInicio, 
        DateTime FechaFin, 
        decimal PrecioPorDia, 
        EstadoContrato Estado,
        string? VehiculoPlaca,
        string? ClienteNombre);

    public record CreateContratoDto(
        Guid VehiculoId, 
        Guid ClienteId,
        DateTime FechaInicio, 
        DateTime FechaFin, 
        decimal PrecioPorDia, 
        string? Observaciones);
}
