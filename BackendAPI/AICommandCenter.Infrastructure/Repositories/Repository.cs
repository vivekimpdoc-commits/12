using System.Collections.Generic;
using System.Threading.Tasks;
using AICommandCenter.Application.Interfaces;

namespace AICommandCenter.Infrastructure.Repositories
{
    // A mock implementation since we don't have EF Core successfully installed due to the .NET 5 target mismatch.
    // In a real scenario, this would use a DbContext.
    public class Repository<T> : IRepository<T> where T : class
    {
        public Task<T> AddAsync(T entity)
        {
            return Task.FromResult(entity);
        }

        public Task DeleteAsync(T entity)
        {
            return Task.CompletedTask;
        }

        public Task<IReadOnlyList<T>> GetAllAsync()
        {
            IReadOnlyList<T> list = new List<T>();
            return Task.FromResult(list);
        }

        public Task<T> GetByIdAsync(int id)
        {
            return Task.FromResult<T>(null);
        }

        public Task UpdateAsync(T entity)
        {
            return Task.CompletedTask;
        }
    }
}
