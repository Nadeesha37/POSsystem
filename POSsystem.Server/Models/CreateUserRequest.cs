using System.ComponentModel.DataAnnotations;

namespace POSsystem.Server.Models;

public sealed class CreateUserRequest
{
    [Required, MaxLength(40)]
    public string FirstName { get; init; } = string.Empty;

    [Required, MaxLength(40)]
    public string LastName { get; init; } = string.Empty;

    [Required, MaxLength(60)]
    public string Address1 { get; init; } = string.Empty;

    [MaxLength(60)]
    public string? Address2 { get; init; }

    [MaxLength(60)]
    public string? Address3 { get; init; }

    [Required, MaxLength(40)]
    public string Address4 { get; init; } = string.Empty;

    [Required, RegularExpression(@"^\+?[0-9 ]{9,15}$")]
    public string Phone1 { get; init; } = string.Empty;

    [RegularExpression(@"^\+?[0-9 ]{9,15}$")]
    public string? Phone2 { get; init; }

    [Required, EmailAddress]
    public string Email { get; init; } = string.Empty;

    [Required, RegularExpression(@"^[0-9A-Za-z -]{3,10}$")]
    public string PostalCode { get; init; } = string.Empty;

    [MaxLength(40)]
    public string? Designation { get; init; }

    [MaxLength(20)]
    public string? EmployeeId { get; init; }

    [Range(1, int.MaxValue)]
    public int RoleId { get; init; }

    [Required, MinLength(1)]
    public List<int> LocationIds { get; init; } = new();

    [Required, RegularExpression(@"^[a-zA-Z0-9._-]{4,30}$")]
    public string Username { get; init; } = string.Empty;

    [Required, MinLength(8)]
    public string Password { get; init; } = string.Empty;

    public bool RequireNewPassword { get; init; }

    public bool EmailDetails { get; init; }

    public bool IsActive { get; init; } = true;

    [MaxLength(3_000_000)]
    public string? PhotoUrl { get; init; }
}