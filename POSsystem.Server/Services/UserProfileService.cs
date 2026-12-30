using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public sealed class DuplicateUserException(string message) : Exception(message);

// TEMPORARY: in-memory.
public sealed class UserProfileService : IUserProfileService
{
    private readonly List<CreatedUser> users = new();
    private readonly object gate = new();
    private int nextId = 1;

    public Task<CreatedUser> CreateAsync(CreateUserRequest request, CancellationToken cancellationToken)
    {
        var username = request.Username.Trim();
        var email = request.Email.Trim();

        lock (gate)
        {
            if (users.Any(u => string.Equals(u.Username, username, StringComparison.OrdinalIgnoreCase)))
            {
                throw new DuplicateUserException("This username is already taken");
            }

            if (users.Any(u => string.Equals(u.Email, email, StringComparison.OrdinalIgnoreCase)))
            {
                throw new DuplicateUserException("A user with this email already exists");
            }

            var user = new CreatedUser
            {
                Id = nextId++,
                FirstName = request.FirstName.Trim(),
                LastName = request.LastName.Trim(),
                Email = email,
                Username = username,
                RoleId = request.RoleId,
                LocationIds = request.LocationIds,
                IsActive = request.IsActive
            };

            users.Add(user);
            return Task.FromResult(user);
        }
    }
}