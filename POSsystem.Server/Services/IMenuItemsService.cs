using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public interface IMenuItemsService
{
    Task<IReadOnlyList<MenuItem>> GetMenuItemsAsync(int accountId, CancellationToken cancellationToken);
}
