namespace VehicleRentalSystem.Application.DTOs
{
    public record ClienteDto(Guid Id, string NombreCompleto, string DocumentoIdentidad, string Email, string Telefono);

    public record CreateClienteDto(string NombreCompleto, string DocumentoIdentidad, string Email, string Telefono);
}
