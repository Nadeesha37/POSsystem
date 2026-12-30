namespace POSsystem.Server.Models;

public sealed class CreatedUser
{
    public int Id { get; init; }

    public string FirstName { get; init; } = string.Empty;

    public string LastName { get; init; } = string.Empty;

    public string Email { get; init; } = string.Empty;

    public string Username { get; init; } = string.Empty;

    public int RoleId { get; init; }

    public List<int> LocationIds { get; init; } = new();

    public bool IsActive { get; init; }
}