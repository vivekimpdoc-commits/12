using System;
using System.Threading.Tasks;

namespace AICommandCenter.Application.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        Task<int> CompleteAsync();
    }
}
