namespace POSsystem.Server.Services;

public sealed class MenuItemsDataAccessException(Exception innerException)
    : Exception("The menu items data store could not be accessed.", innerException);
