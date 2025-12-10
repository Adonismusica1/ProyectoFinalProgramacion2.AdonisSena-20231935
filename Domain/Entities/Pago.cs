namespace VehicleRentalSystem.Domain.Entities
{
    public class Pago
    {
        public Guid Id { get; set; }
        public Guid ContratoId { get; set; }
        public Contrato? Contrato { get; set; }
        public decimal Monto { get; set; }
        public DateTime FechaPago { get; set; }
        public string MetodoPago { get; set; } = string.Empty; // Tarjeta, Efectivo, Transferencia, etc.
        public string? Referencia { get; set; } // Referencia de transacción
        public string? Notas { get; set; }
        public bool Activo { get; set; } = true;
    }
}
