using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public interface IUserProfileService
{
    Task<CreatedUser> CreateAsync(CreateUserRequest request, CancellationToken cancellationToken);
}