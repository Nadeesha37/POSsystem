using System.Data;
using Microsoft.Data.SqlClient;
using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public sealed class SqlMenuItemsRepository(
    IConfiguration configuration,
    ILogger<SqlMenuItemsRepository> logger) : IMenuItemsRepository
{
    private const string DefaultConnectionStringName = "DefaultConnection";
    private const string DefaultStoredProcedure = "dbo.GetMenuItems";

    public readonly List<MenuItem> items = new()
                    {
                       new MenuItem
                       {
                           MenuId = 1,
                           ParentMenuId = null,
                           Label = "Dashboard",
                           Icon = "dashboard",
                           Route = "/dashboard"
                       },
                       new MenuItem
                       {
                           MenuId = 2,
                           ParentMenuId = null,
                           Label = "Users",
                           Icon = "groups",
                           Collapsible = true,
                           Children =
                           {                               
                               new MenuItem
                               {
                                   MenuId = 4,
                                   ParentMenuId = 2,
                                   Label = "Add User",
                                   Icon = "contact_page",
                                   Route = "/users/create"
                               }
                           }
                       },
                       new MenuItem
                       {
                           MenuId = 6,
                           ParentMenuId = null,
                           Label = "Locations",
                           Icon = "location_on",
                           Collapsible = true,
                           Children =
                           {
                               new MenuItem
                               {
                                   MenuId = 7,
                                   ParentMenuId = 6,
                                   Label = "Branch Settings",
                                   Icon = "store",
                                   Route = "/locations/branch-settings"
                               }
                               // new MenuItem { MenuId = 8, ParentMenuId = 6, Label = "Add Branch", Icon = "add_business", Route = "/locations/add-branch" },
                               // new MenuItem { MenuId = 9, ParentMenuId = 6, Label = "Add Department", Icon = "account_tree", Route = "/locations/add-department" }
                           }
                       },
                       new MenuItem
                       {
                           MenuId = 10,
                           ParentMenuId = null,
                           Label = "Roles & Permissions",
                           Icon = "admin_panel_settings",
                           Route = "/roles-permissions"
                       },
                       new MenuItem
                       {
                           MenuId = 5,
                           ParentMenuId = null,
                           Label = "Reports",
                           Icon = "assessment",
                           Route = "/reports"
                       }
        };

    public async Task<IReadOnlyList<MenuItem>> GetMenuItemsAsync(
        int accountId,
        CancellationToken cancellationToken)
    {
        try
        {
            /*var connectionString = configuration.GetConnectionString(DefaultConnectionStringName);
            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException(
                    $"Connection string '{DefaultConnectionStringName}' is not configured.");
            }

            var storedProcedure = configuration["Authorization:MenuItemsStoredProcedure"];
            if (string.IsNullOrWhiteSpace(storedProcedure))
            {
                storedProcedure = DefaultStoredProcedure;
            }

            await using var connection = new SqlConnection(connectionString);
            await using var command = new SqlCommand(storedProcedure, connection)
            {
                CommandType = CommandType.StoredProcedure
            };
            command.Parameters.Add("@AccountId", SqlDbType.Int).Value = accountId;

            await connection.OpenAsync(cancellationToken);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);

            var menuIdOrdinal = GetRequiredOrdinal(reader, "MenuId");
            var parentMenuIdOrdinal = GetRequiredOrdinal(reader, "ParentMenuId");
            var labelOrdinal = GetRequiredOrdinal(reader, "Label");
            var iconOrdinal = GetRequiredOrdinal(reader, "Icon");
            var routeOrdinal = GetRequiredOrdinal(reader, "Route");
            var collapsibleOrdinal = GetRequiredOrdinal(reader, "Collapsible");
            var items = new List<MenuItem>();

            while (await reader.ReadAsync(cancellationToken))
            {
                items.Add(new MenuItem
                {
                    MenuId = reader.GetInt32(menuIdOrdinal),
                    ParentMenuId = reader.IsDBNull(parentMenuIdOrdinal)
                        ? null
                        : reader.GetInt32(parentMenuIdOrdinal),
                    Label = reader.GetString(labelOrdinal),
                    Icon = reader.GetString(iconOrdinal),
                    Route = reader.IsDBNull(routeOrdinal) ? null : reader.GetString(routeOrdinal),
                    Collapsible = reader.GetBoolean(collapsibleOrdinal)
                });
            }*/

            return items;
        }
        catch (OperationCanceledException)
        {
            throw;
        }
        catch (Exception exception) when (exception is SqlException or InvalidOperationException)
        {
            logger.LogError(exception, "Menu items stored procedure execution failed.");
            throw new MenuItemsDataAccessException(exception);
        }
    }

    private static int GetRequiredOrdinal(SqlDataReader reader, string columnName)
    {
        for (var index = 0; index < reader.FieldCount; index++)
        {
            if (string.Equals(reader.GetName(index), columnName, StringComparison.OrdinalIgnoreCase))
            {
                return index;
            }
        }

        throw new InvalidOperationException(
            $"Menu items stored procedure result is missing '{columnName}'.");
    }
}
