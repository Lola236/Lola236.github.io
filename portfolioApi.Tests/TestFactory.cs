using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;

namespace portfolioApi.Tests;

//configureert de API voor automatische testen
public class TestFactory : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(
        IWebHostBuilder builder)
    {
        //stelt de testomgeving in
        builder.UseEnvironment("Testing");

        //haalt de connectionstring op uit de omgevingsvariabele
        var connectionString =
            Environment.GetEnvironmentVariable("TEST_CONNECTION_STRING")
            ?? @"Server=LENOOVOO\SQLEXPRESS;Database=PortfolioTestDb;Trusted_Connection=True;TrustServerCertificate=True;";

        //controleert of de aparte testdatabase wordt gebruikt
        var connectionBuilder =
            new Microsoft.Data.SqlClient.SqlConnectionStringBuilder(connectionString);

        if (connectionBuilder.InitialCatalog != "PortfolioTestDb")
        {
            throw new InvalidOperationException(
                "De testen mogen alleen PortfolioTestDb gebruiken.");
        }

        //gebruikt de aparte testdatabase
        builder.ConfigureAppConfiguration((context, config) =>
        {
            config.AddInMemoryCollection(
                new Dictionary<string, string?>
                {
                    ["ConnectionStrings:DefaultConnection"] = connectionString
                });
        });
    }
}