using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public interface IMenuItemsRepository
{
    Task<IReadOnlyList<MenuItem>> GetMenuItemsAsync(int accountId, CancellationToken cancellationToken);
}
