using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TodoApi.Model;
namespace TodoApi.Data
{
    public class TodoContext : DbContext
    {
        // Constructor to pass options to the DbContext
        public TodoContext(DbContextOptions<TodoContext> options)
            : base(options)
        {
        }

        public DbSet<TodoItem> Todos { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<TodoItem>().Property(t => t.Title).IsRequired();
            modelBuilder.Entity<TodoItem>().Property(t => t.CreatedAt).HasDefaultValueSql("getutcdate()");
        }
    }
}