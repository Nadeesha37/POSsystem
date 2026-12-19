using System.Text.Json.Serialization;

namespace POSsystem.Server.Models;

public sealed class MenuItem
{
    [JsonIgnore]
    public int MenuId { get; init; }

    [JsonIgnore]
    public int? ParentMenuId { get; init; }

    public string Label { get; init; } = string.Empty;

    public string Icon { get; init; } = string.Empty;

    public string? Route { get; init; }

    public bool Collapsible { get; init; }

    public List<MenuItem> Children { get; } = new();
}
