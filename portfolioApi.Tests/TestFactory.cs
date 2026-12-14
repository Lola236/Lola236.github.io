using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;
using System.Net.Http.Json;
using System.Text.Json;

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

    //stuurt schrijvende verzoeken met een csrf-token
    public static async Task<HttpResponseMessage> Write(
        HttpClient client, HttpMethod method, string url,
        object? body = null)
    {
        //haalt het csrf-token op
        var csrf = await client.GetFromJsonAsync<JsonElement>(
            "/api/auth/csrf");

        //maakt het http-verzoek aan
        using var request = new HttpRequestMessage(method, url);

        //voegt het csrf-token toe aan de header
        request.Headers.Add("X-CSRF-TOKEN",
            csrf.GetProperty("token").GetString());

        //voegt de gegevens toe als er een body aanwezig is
        if (body is not null)
            request.Content = JsonContent.Create(body);

        //stuurt het verzoek naar de API
        return await client.SendAsync(request);
    }
}