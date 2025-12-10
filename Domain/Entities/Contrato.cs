using VehicleRentalSystem.Domain.Enums;

namespace VehicleRentalSystem.Domain.Entities
{
    public class Contrato
    {
        public Guid Id { get; set; }
        public Guid VehiculoId { get; set; }
        public Vehiculo Vehiculo { get; set; } = default!;
        public Guid ClienteId { get; set; }
        public Cliente Cliente { get; set; } = default!;
        public DateTime FechaInicio { get; set; }
        public DateTime FechaFin { get; set; }
        public decimal PrecioPorDia { get; set; }
        public EstadoContrato Estado { get; set; } = EstadoContrato.Activo;
        public string? Observaciones { get; set; }
        public ICollection<Pago> Pagos { get; set; } = new List<Pago>();
    }
}
