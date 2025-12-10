using VehicleRentalSystem.Domain.Enums;

namespace VehicleRentalSystem.Domain.Entities
{
    public class Mantenimiento
    {
        public Guid Id { get; set; }
        public Guid VehiculoId { get; set; }
        public Vehiculo Vehiculo { get; set; } = default!;
        public DateTime FechaProgramada { get; set; }
        public TipoMantenimiento Tipo { get; set; }
        public EstadoCita Estado { get; set; } = EstadoCita.Programada;
        public string Taller { get; set; } = default!;
        public string? Notas { get; set; }
        public DateTime? FechaRealizado { get; set; }
    }
}
