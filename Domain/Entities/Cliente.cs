namespace VehicleRentalSystem.Domain.Entities
{
    public class Cliente
    {
        public Guid Id { get; set; }
        public string NombreCompleto { get; set; } = default!;
        public string DocumentoIdentidad { get; set; } = default!;
        public string Email { get; set; } = default!;
        public string Telefono { get; set; } = default!;
        public bool Activo { get; set; } = true;
        public ICollection<Contrato> Contratos { get; set; } = new List<Contrato>();
    }
}
