using POSsystem.Server.Models;

namespace POSsystem.Server.Services;

public interface IJwtTokenService
{
    string CreateToken(UserAccount account);
}
