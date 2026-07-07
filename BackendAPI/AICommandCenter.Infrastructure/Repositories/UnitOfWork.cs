using System;
using System.Threading.Tasks;
using AICommandCenter.Application.Interfaces;

namespace AICommandCenter.Infrastructure.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        public Task<int> CompleteAsync()
        {
            return Task.FromResult(1);
        }

        public void Dispose()
        {
            GC.SuppressFinalize(this);
        }
    }
}
