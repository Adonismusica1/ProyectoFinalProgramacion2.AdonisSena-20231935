using VehicleRentalSystem.Domain.Enums;
using System.Text.Json.Serialization;

namespace VehicleRentalSystem.Application.DTOs
{
    public record VehiculoDto(Guid Id, string Placa, string Marca, string Modelo, int Anio, EstadoVehiculo Estado, decimal PrecioBase);

    public class CreateVehiculoDto
    {
        [JsonPropertyName("placa")]
        public string Placa { get; set; } = default!;
        
        [JsonPropertyName("marca")]
        public string Marca { get; set; } = default!;
        
        [JsonPropertyName("modelo")]
        public string Modelo { get; set; } = default!;
        
        [JsonPropertyName("anio")]
        public int Anio { get; set; }
        
        [JsonPropertyName("precioBase")]
        public decimal PrecioBase { get; set; }
    }
}
