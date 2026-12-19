using System.Globalization;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using POSsystem.Server.Models;
using POSsystem.Server.Services;

namespace POSsystem.Server.Controllers;

[ApiController]
[Route("[controller]")]
[Authorize]
public sealed class AuthorizeController(
    IMenuItemsService menuItemsService,
    ILogger<AuthorizeController> logger) : ControllerBase
{
    [HttpGet("GetMenueItems")]
    [ProducesResponseType(typeof(IReadOnlyList<MenuItem>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<ActionResult<IReadOnlyList<MenuItem>>> GetMenueItems(
        CancellationToken cancellationToken)
    {
        var accountIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!int.TryParse(accountIdClaim, NumberStyles.None, CultureInfo.InvariantCulture, out var accountId)
            || accountId <= 0)
        {
            return Unauthorized();
        }

        try
        {
            var menuItems = await menuItemsService.GetMenuItemsAsync(accountId, cancellationToken);
            return Ok(menuItems);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (MenuItemsDataAccessException exception)
        {
            logger.LogError(exception, "The menu items data store could not be accessed.");
            return Problem(
                title: "Menu service unavailable.",
                statusCode: StatusCodes.Status500InternalServerError);
        }
    }
}
