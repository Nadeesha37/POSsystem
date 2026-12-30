using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using POSsystem.Server.Models;
using POSsystem.Server.Services;

namespace POSsystem.Server.Controllers;

[ApiController]
[Route("[controller]")]
[Authorize]
public sealed class UserProfileController(
    IUserProfileService userProfileService,
    ILogger<UserProfileController> logger) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType(typeof(CreatedUser), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<CreatedUser>> CreateUser(
        [FromBody] CreateUserRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            var user = await userProfileService.CreateAsync(request, cancellationToken);
            return StatusCode(StatusCodes.Status201Created, user);
        }
        catch (DuplicateUserException exception)
        {
            return Conflict(new ProblemDetails
            {
                Title = "User already exists.",
                Detail = exception.Message,
                Status = StatusCodes.Status409Conflict
            });
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception exception)
        {
            logger.LogError(exception, "Unexpected error while creating a user profile.");
            return Problem(
                title: "An unexpected error occurred.",
                statusCode: StatusCodes.Status500InternalServerError);
        }
    }
}