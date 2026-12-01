namespace POSsystem.Server.Models;

public sealed class LoginResponse
{
    public string Token { get; init; } = string.Empty;

    public UserAccount UserAccount { get; init; } = new();
}
