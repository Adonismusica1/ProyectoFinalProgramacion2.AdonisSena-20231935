using System.Text.Json.Serialization;

namespace VehicleRentalSystem.Application.DTOs
{
    public class PagoDto
    {
        public Guid Id { get; set; }
        public Guid ContratoId { get; set; }
        public decimal Monto { get; set; }
        public DateTime FechaPago { get; set; }
        public string MetodoPago { get; set; } = string.Empty;
        public string? Referencia { get; set; }
        public string? Notas { get; set; }
    }

    public class CreatePagoDto
    {
        [JsonPropertyName("contratoId")]
        public Guid ContratoId { get; set; }

        [JsonPropertyName("monto")]
        public decimal Monto { get; set; }

        [JsonPropertyName("metodoPago")]
        public string MetodoPago { get; set; } = string.Empty;

        [JsonPropertyName("referencia")]
        public string? Referencia { get; set; }

        [JsonPropertyName("notas")]
        public string? Notas { get; set; }
    }
}
