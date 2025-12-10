using VehicleRentalSystem.Domain.Enums;

namespace VehicleRentalSystem.Application.DTOs
{
    public record MantenimientoDto(
        Guid Id, 
        Guid VehiculoId, 
        DateTime FechaProgramada,
        TipoMantenimiento Tipo, 
        EstadoCita Estado, 
        string Taller, 
        string? Notas, 
        DateTime? FechaRealizado,
        string? VehiculoPlaca);

    public record CreateMantenimientoDto(
        Guid VehiculoId, 
        DateTime FechaProgramada,
        TipoMantenimiento Tipo, 
        string Taller, 
        string? Notas);

    public record UpdateCitaEstadoDto(
        EstadoCita Estado, 
        DateTime? FechaRealizado, 
        string? Notas);
}
