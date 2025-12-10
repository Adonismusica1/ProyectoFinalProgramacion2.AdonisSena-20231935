using VehicleRentalSystem.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace VehicleRentalSystem.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Vehiculo> Vehiculos { get; set; }
        public DbSet<Cliente> Clientes { get; set; }
        public DbSet<Contrato> Contratos { get; set; }
        public DbSet<Mantenimiento> Mantenimientos { get; set; }
        public DbSet<Pago> Pagos { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configuración de Vehiculo
            modelBuilder.Entity<Vehiculo>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Placa).IsRequired().HasMaxLength(20);
                entity.Property(e => e.Marca).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Modelo).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Anio).IsRequired();
                entity.HasIndex(e => e.Placa).IsUnique();
            });

            // Configuración de Cliente
            modelBuilder.Entity<Cliente>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.NombreCompleto).IsRequired().HasMaxLength(100);
                entity.Property(e => e.DocumentoIdentidad).IsRequired().HasMaxLength(20);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Telefono).IsRequired().HasMaxLength(20);
                entity.HasIndex(e => e.DocumentoIdentidad).IsUnique();
                entity.HasIndex(e => e.Email).IsUnique();
            });

            // Configuración de Contrato
            modelBuilder.Entity<Contrato>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.FechaInicio).IsRequired();
                entity.Property(e => e.FechaFin).IsRequired();
                entity.Property(e => e.PrecioPorDia).IsRequired().HasPrecision(10, 2);
                entity.Property(e => e.Observaciones).HasMaxLength(500);

                // Relaciones
                entity.HasOne(e => e.Vehiculo)
                    .WithMany(v => v.Contratos)
                    .HasForeignKey(e => e.VehiculoId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Cliente)
                    .WithMany(c => c.Contratos)
                    .HasForeignKey(e => e.ClienteId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuración de Mantenimiento
            modelBuilder.Entity<Mantenimiento>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.FechaProgramada).IsRequired();
                entity.Property(e => e.Taller).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Notas).HasMaxLength(500);
                entity.Property(e => e.FechaRealizado);

                // Relación
                entity.HasOne(e => e.Vehiculo)
                    .WithMany(v => v.Mantenimientos)
                    .HasForeignKey(e => e.VehiculoId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuración de Pago
            modelBuilder.Entity<Pago>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Monto).IsRequired().HasPrecision(10, 2);
                entity.Property(e => e.FechaPago).IsRequired();
                entity.Property(e => e.MetodoPago).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Referencia).HasMaxLength(100);
                entity.Property(e => e.Notas).HasMaxLength(500);

                // Relación
                entity.HasOne(e => e.Contrato)
                    .WithMany(c => c.Pagos)
                    .HasForeignKey(e => e.ContratoId)
                    .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}
