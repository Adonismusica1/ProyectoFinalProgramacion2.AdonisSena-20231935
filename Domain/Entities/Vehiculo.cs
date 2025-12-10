using VehicleRentalSystem.Domain.Enums;

namespace VehicleRentalSystem.Domain.Entities
{
    public class Vehiculo
    {
        public Guid Id { get; set; }
        public string Placa { get; set; } = default!;
        public string Marca { get; set; } = default!;
        public string Modelo { get; set; } = default!;
        public int Anio { get; set; }
        public decimal PrecioBase { get; set; }
        public EstadoVehiculo Estado { get; set; } = EstadoVehiculo.Disponible;
        public bool Activo { get; set; } = true;
        public ICollection<Contrato> Contratos { get; set; } = new List<Contrato>();
        public ICollection<Mantenimiento> Mantenimientos { get; set; } = new List<Mantenimiento>();
    }
}
