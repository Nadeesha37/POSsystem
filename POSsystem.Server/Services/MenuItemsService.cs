using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public sealed class MenuItemsService(IMenuItemsRepository menuItemsRepository) : IMenuItemsService
{
    public async Task<IReadOnlyList<MenuItem>> GetMenuItemsAsync(
        int accountId,
        CancellationToken cancellationToken)
    {
        if (accountId <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(accountId));
        }

        var items = await menuItemsRepository.GetMenuItemsAsync(accountId, cancellationToken);
        var itemsById = new Dictionary<int, MenuItem>();
        foreach (var item in items)
        {
            if (!itemsById.TryAdd(item.MenuId, item))
            {
                throw new InvalidOperationException($"Duplicate menu ID '{item.MenuId}' was returned.");
            }
        }

        var roots = new List<MenuItem>();
        foreach (var item in items)
        {
            if (item.ParentMenuId is not int parentId)
            {
                roots.Add(item);
                continue;
            }

            if (!itemsById.TryGetValue(parentId, out var parent))
            {
                throw new InvalidOperationException(
                    $"Menu item '{item.MenuId}' references missing parent '{parentId}'.");
            }

            parent.Children.Add(item);
        }

        return roots;
    }
}
