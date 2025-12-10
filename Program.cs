using VehicleRentalSystem.Application.Services;
using VehicleRentalSystem.Application.DTOs;
using VehicleRentalSystem.Domain.Enums;
using VehicleRentalSystem.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Configurar DbContext
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite(builder.Configuration.GetConnectionString("Default")));

// Registrar servicios
builder.Services.AddScoped<VehiculoService>();
builder.Services.AddScoped<ClienteService>();
builder.Services.AddScoped<ContratoService>();
builder.Services.AddScoped<MantenimientoService>();
builder.Services.AddScoped<PagoService>();

// Configurar autenticación JWT
var jwtKey = builder.Configuration["Jwt:Key"] ?? "your-secret-key-change-in-production";
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "VehicleRentalSystem";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "VehicleRentalSystem";

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,
            ValidateAudience = true,
            ValidAudience = jwtAudience,
            ValidateLifetime = true
        };
    });

// Configurar autorización
builder.Services.AddAuthorization(opt =>
{
    opt.AddPolicy("AdminOnly", p => p.RequireRole("Admin"));
});

// Swagger/OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS (opcional, para desarrollo)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", builder =>
    {
        builder.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

// Configurar archivos estáticos
app.UseDefaultFiles();
app.UseStaticFiles();

// Seed datos
try
{
    using (var scope = app.Services.CreateScope())
    {
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        db.Database.EnsureCreated();

        // Agregar/Actualizar vehículos
        // Limpiar vehículos existentes para asegurar datos frescos
        db.Vehiculos.RemoveRange(db.Vehiculos);
        db.SaveChanges();
        
        // Agregar nuevos vehículos
        if (true) // Siempre ejecutar
        {
            var vehiculos = new[]
            {
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-001",
                    Marca = "Toyota",
                    Modelo = "Corolla",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 50m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-002",
                    Marca = "Honda",
                    Modelo = "Civic",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 45m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-003",
                    Marca = "Ford",
                    Modelo = "Focus",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 40m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-004",
                    Marca = "Chevrolet",
                    Modelo = "Malibu",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 55m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-005",
                    Marca = "BMW",
                    Modelo = "3 Series",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 80m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-006",
                    Marca = "Mercedes-Benz",
                    Modelo = "C-Class",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 90m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-007",
                    Marca = "Nissan",
                    Modelo = "Altima",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 48m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-008",
                    Marca = "Mazda",
                    Modelo = "CX-5",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 60m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-009",
                    Marca = "Hyundai",
                    Modelo = "Elantra",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 38m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-010",
                    Marca = "Kia",
                    Modelo = "Optima",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 42m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-011",
                    Marca = "Volkswagen",
                    Modelo = "Passat",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 52m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-012",
                    Marca = "Audi",
                    Modelo = "A4",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 85m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-013",
                    Marca = "Lexus",
                    Modelo = "RX 350",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 95m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-014",
                    Marca = "Subaru",
                    Modelo = "Outback",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 58m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-015",
                    Marca = "Jeep",
                    Modelo = "Wrangler",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 70m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-016",
                    Marca = "Ram",
                    Modelo = "1500",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 75m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-017",
                    Marca = "Acura",
                    Modelo = "TLX",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 65m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-018",
                    Marca = "Infiniti",
                    Modelo = "Q50",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 72m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-019",
                    Marca = "Buick",
                    Modelo = "Regal",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 46m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-020",
                    Marca = "GMC",
                    Modelo = "Sierra 1500",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 76m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-021",
                    Marca = "Tesla",
                    Modelo = "Model 3",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 88m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-022",
                    Marca = "Porsche",
                    Modelo = "911",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 150m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-023",
                    Marca = "Jaguar",
                    Modelo = "XE",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 92m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-024",
                    Marca = "Volvo",
                    Modelo = "XC90",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 87m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-025",
                    Marca = "Peugeot",
                    Modelo = "3008",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 54m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-026",
                    Marca = "Renault",
                    Modelo = "Clio",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 39m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-027",
                    Marca = "Fiat",
                    Modelo = "500",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 35m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-028",
                    Marca = "Alfa Romeo",
                    Modelo = "Giulia",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 98m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-029",
                    Marca = "Land Rover",
                    Modelo = "Discovery",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 105m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-030",
                    Marca = "Mini",
                    Modelo = "Cooper",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 44m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-031",
                    Marca = "Skoda",
                    Modelo = "Octavia",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 41m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-032",
                    Marca = "Suzuki",
                    Modelo = "Swift",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 33m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-033",
                    Marca = "Dacia",
                    Modelo = "Sandero",
                    Anio = 2022,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 32m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-034",
                    Marca = "Seat",
                    Modelo = "Leon",
                    Anio = 2021,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 43m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-035",
                    Marca = "Bentley",
                    Modelo = "Continental",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 200m,
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Vehiculo
                {
                    Id = Guid.NewGuid(),
                    Placa = "VEH-036",
                    Marca = "Rolls Royce",
                    Modelo = "Ghost",
                    Anio = 2023,
                    Estado = EstadoVehiculo.Disponible,
                    PrecioBase = 250m,
                    Activo = true
                }
            };
            db.Vehiculos.AddRange(vehiculos);
            db.SaveChanges();
        }

        // Agregar clientes si la tabla está vacía
        if (!db.Clientes.Any())
        {
            var clientes = new[]
            {
                new VehicleRentalSystem.Domain.Entities.Cliente
                {
                    Id = Guid.NewGuid(),
                    NombreCompleto = "John Doe",
                    DocumentoIdentidad = "12345678",
                    Email = "john@email.com",
                    Telefono = "555-1234",
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Cliente
                {
                    Id = Guid.NewGuid(),
                    NombreCompleto = "Jane Smith",
                    DocumentoIdentidad = "87654321",
                    Email = "jane@email.com",
                    Telefono = "555-5678",
                    Activo = true
                },
                new VehicleRentalSystem.Domain.Entities.Cliente
                {
                    Id = Guid.NewGuid(),
                    NombreCompleto = "Bob Wilson",
                    DocumentoIdentidad = "11223344",
                    Email = "bob@email.com",
                    Telefono = "555-9012",
                    Activo = true
                }
            };
            db.Clientes.AddRange(clientes);
            db.SaveChanges();
        }
    }
}
catch (Exception ex)
{
    Console.WriteLine($"Seeding error: {ex.Message}\n{ex.StackTrace}");
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAll");
app.UseAuthentication();
app.UseAuthorization();

// ==================== RUTAS: VEHÍCULOS ====================
app.MapGet("/api/vehiculos", async (VehiculoService s, string? q) => await s.ListarAsync(q))
    .WithName("ListarVehiculos")
    .AllowAnonymous();

app.MapGet("/api/vehiculos/{id}", async (VehiculoService s, Guid id) =>
    await s.ObtenerAsync(id) is { } v ? Results.Ok(v) : Results.NotFound())
    .WithName("ObtenerVehiculo")
    .AllowAnonymous();

app.MapPost("/api/vehiculos", async (VehiculoService s, CreateVehiculoDto dto) =>
{
    var id = await s.CrearAsync(dto);
    return Results.Created($"/api/vehiculos/{id}", new { id });
})
    .WithName("CrearVehiculo")
    .AllowAnonymous();

app.MapPut("/api/vehiculos/{id}", async (VehiculoService s, Guid id, CreateVehiculoDto dto) =>
    await s.ActualizarAsync(id, dto) ? Results.NoContent() : Results.NotFound())
    .WithName("ActualizarVehiculo")
    .AllowAnonymous();

app.MapPatch("/api/vehiculos/{id}/estado", async (VehiculoService s, Guid id, EstadoVehiculo estado) =>
    await s.CambiarEstadoAsync(id, estado) ? Results.NoContent() : Results.NotFound())
    .WithName("CambiarEstadoVehiculo")
    .AllowAnonymous();

app.MapDelete("/api/vehiculos/{id}", async (VehiculoService s, Guid id) =>
    await s.EliminarAsync(id) ? Results.NoContent() : Results.NotFound())
    .WithName("EliminarVehiculo")
    .AllowAnonymous();
// ==================== RUTAS: CLIENTES ====================
app.MapGet("/api/clientes", async (ClienteService s, string? q) => await s.ListarAsync(q))
    .WithName("ListarClientes")
    .AllowAnonymous();

app.MapGet("/api/clientes/{id}", async (ClienteService s, Guid id) =>
    await s.ObtenerAsync(id) is { } c ? Results.Ok(c) : Results.NotFound())
    .WithName("ObtenerCliente")
    .AllowAnonymous();

app.MapPost("/api/clientes", async (ClienteService s, CreateClienteDto dto) =>
{
    var id = await s.CrearAsync(dto);
    return Results.Created($"/api/clientes/{id}", new { id });
})
    .WithName("CrearCliente")
    .AllowAnonymous();

app.MapPut("/api/clientes/{id}", async (ClienteService s, Guid id, CreateClienteDto dto) =>
    await s.ActualizarAsync(id, dto) ? Results.NoContent() : Results.NotFound())
    .WithName("ActualizarCliente")
    .AllowAnonymous();

app.MapPatch("/api/clientes/{id}", async (ClienteService s, Guid id, ClienteDto dto) =>
    await s.ActualizarAsync(id, dto) ? Results.NoContent() : Results.NotFound())
    .WithName("ActualizarClientePatch")
    .AllowAnonymous();

app.MapDelete("/api/clientes/{id}", async (ClienteService s, Guid id) =>
    await s.EliminarAsync(id) ? Results.NoContent() : Results.NotFound())
    .WithName("EliminarCliente")
    .AllowAnonymous();

// ==================== RUTAS: CONTRATOS ====================
app.MapGet("/api/contratos", async (ContratoService s) => await s.ListarAsync())
    .WithName("ListarContratos")
    .AllowAnonymous();

app.MapGet("/api/contratos/{id}", async (ContratoService s, Guid id) =>
    await s.ObtenerAsync(id) is { } c ? Results.Ok(c) : Results.NotFound())
    .WithName("ObtenerContrato")
    .AllowAnonymous();

app.MapPost("/api/contratos", async (ContratoService s, CreateContratoDto dto) =>
{
    var id = await s.CrearContratoAsync(dto);
    return id is null 
        ? Results.BadRequest(new { error = "Vehículo no disponible o hay conflicto de fechas" })
        : Results.Created($"/api/contratos/{id}", new { id });
})
    .WithName("CrearContrato")
    .AllowAnonymous();

app.MapPut("/api/contratos/{id}", async (ContratoService s, Guid id, CreateContratoDto dto) =>
    await s.ActualizarAsync(id, dto) ? Results.NoContent() : Results.NotFound())
    .WithName("ActualizarContrato")
    .AllowAnonymous();

app.MapPatch("/api/contratos/{id}/estado", async (ContratoService s, Guid id, [FromBody] int estado) =>
    await s.CambiarEstadoAsync(id, (EstadoContrato)estado) ? Results.NoContent() : Results.NotFound())
    .WithName("CambiarEstadoContrato")
    .AllowAnonymous();

// ==================== RUTAS: MANTENIMIENTOS ====================
app.MapGet("/api/mantenimientos", async (MantenimientoService s, Guid? vehiculoId, EstadoCita? estado) =>
    await s.ListarAsync(vehiculoId, estado))
    .WithName("ListarMantenimientos")
    .AllowAnonymous();

app.MapGet("/api/mantenimientos/{id}", async (MantenimientoService s, Guid id) =>
    await s.ObtenerAsync(id) is { } m ? Results.Ok(m) : Results.NotFound())
    .WithName("ObtenerMantenimiento")
    .AllowAnonymous();

app.MapPost("/api/mantenimientos", async (MantenimientoService s, CreateMantenimientoDto dto) =>
{
    var id = await s.ProgramarAsync(dto);
    return Results.Created($"/api/mantenimientos/{id}", new { id });
})
    .WithName("ProgramarMantenimiento")
    .AllowAnonymous();

app.MapPatch("/api/mantenimientos/{id}/estado", async (MantenimientoService s, Guid id, UpdateCitaEstadoDto dto) =>
    await s.ActualizarEstadoAsync(id, dto) ? Results.NoContent() : Results.NotFound())
    .WithName("ActualizarEstadoMantenimiento")
    .AllowAnonymous();

// ==================== RUTAS: PAGOS ====================
app.MapGet("/api/pagos/contrato/{contratoId}", async (PagoService s, Guid contratoId) =>
    await s.ListarPorContratoAsync(contratoId))
    .WithName("ListarPagosPorContrato")
    .AllowAnonymous();

app.MapGet("/api/pagos/cliente/{clienteId}", async (PagoService s, Guid clienteId) =>
    await s.ListarPorClienteAsync(clienteId))
    .WithName("ListarPagosPorCliente")
    .AllowAnonymous();

app.MapGet("/api/pagos/{id}", async (PagoService s, Guid id) =>
    await s.ObtenerAsync(id) is { } p ? Results.Ok(p) : Results.NotFound())
    .WithName("ObtenerPago")
    .AllowAnonymous();

app.MapGet("/api/pagos/contrato/{contratoId}/total", async (PagoService s, Guid contratoId) =>
{
    var total = await s.ObtenerTotalPagadoAsync(contratoId);
    return Results.Ok(new { total });
})
    .WithName("ObtenerTotalPagadoContrato")
    .AllowAnonymous();

app.MapPost("/api/pagos", async (PagoService s, CreatePagoDto dto) =>
{
    var id = await s.CrearAsync(dto);
    return Results.Created($"/api/pagos/{id}", new { id });
})
    .WithName("CrearPago")
    .AllowAnonymous();

app.MapDelete("/api/pagos/{id}", async (PagoService s, Guid id) =>
    await s.EliminarAsync(id) ? Results.NoContent() : Results.NotFound())
    .WithName("EliminarPago")
    .AllowAnonymous();

app.Run();
