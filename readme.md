Voor deze opdracht heb ik een backend gemaakt voor mijn portfoliosite.
Met deze API kan ik projecten en blogposts toevoegen, bekijken, aanpassen en verwijderen(CRUD)

Gebruikte technologieën
- C#
- .NET 10
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- Swagger UI

API-stijl
Ik heb gekozen voor controllers. Controllers ontvangen verzoeken, zoals GET, POST, PUT en DELETE.
Ik vind controllers handig omdat ik mijn code hiermee overzichtelijk kan houden.

Codestructuur
Ik heb mijn code verdeeld over verschillende mappen
- Controllers: ontvange verzoeken + geven antwoorden terug
- Services: zorgen dat gegevens worden opgehaald, toegevoegd,aangepast of verwijderd
- Models: beschrijft hoe een project of blogpost eruitziet
- Dtos: bepaalt welke gegevens worden ontvangen en teruggestuurd
- Data: bevat AppDbContext die met db communiceert
- Migrations: zorgt ervoor dat db wordt aangemaakt of bijgewerkt

Dependency Injection
Ik gebruik Dependency Injection zodat mijn controllers de services kunnen gebruiken.
Ik heb dit gedaan in Program.cs ProjectService en BlogpostService met AddScoped().Hierdoor krijgt de controller automatisch service die hij nodig heeft.


Database
Ik gebruik SQLserver om projecten en blogposts op teslaan.
Met Entity Framework Core kan mijn API gegevens opslaan, ophalen, aanpassen en verwijderen.
Ik gebruik EF Core Migrations om de database aan te maken en bij te werken.
De verbinding met SQLserver staat in appsettings.json.

Database aanmaken
1. SQLserver moet gestart zijn.
2. Controleer de connection string in appsettings.json.
3. Open terminal in portfolioApi.
4. Voer dotnet ef database update uit
Hiermee worden de migrations uitgevoerd en wordt db aangemaakt of bijgewerkt

Applicatie starten
1. Open terminal in portfolioApi.
2. Voer dotnet run uit
3. Open Swagger UI in browser http://localhost:5119/swagger
Via Swagger kunnen alle CRUD-endpoints voor projects en blogposts worden getest

API-endpoints
Projects
- GET /api/projects
- GET /api/projects/{id}
- POST /api/projects
- PUT /api/projects/{id}
- DELETE /api/projects/{id}

Blogposts
- GET /api/blogposts
- GET /api/blogposts/{id}
- POST /api/blogposts
- PUT /api/blogposts/{id}
- DELETE /api/blogposts/{id}


Hoe werkt mijn API?
Als ik via swagger een verzoekstuur, komt het eerst bij de controller.
De controller gebruikt service om gegevens op tehalen, toe tevoegen, aan tepassen of te verwijderen.
De service gebruikt AppDbContext om gegevens uit sqlserver op tehalen of op teslaan.
Daarna stuurt de controller gegevens terug als json.
Ik gebruik dtos om tebepalen welke gegevens worden ontvangen en teruggestuurd

Voor opdracht 4 heb ik mijn bestaande api uitgebreid met authenticatie, autorisatie en automatische testen.

Toegevoegde technologieën
- ASP.NET Core Identity
- xUnit
- WebApplicationFactory
- Coverlet

Authenticatie
Ik gebruik ASP.NET Core Identity voor het registreren en inloggen van gebruikers. Met UserManager worden nieuwe gebruikers aangemaakt en krijgen zij automatisch de rol Gast. Wachtwoorden worden gehasht opgeslagen in de database. Met SignInManager worden de inloggegevens gecontroleerd. Bij een succesvolle login ontvangt de gebruiker een authenticatiecookie.

API-endpoints die ik heb toegevoegd
- POST /api/Auth/register
- POST /api/Auth/login

Autorisatie
Ik heb drie rollen toegevoegd:
- Gast: mag alleen projecten en blogposts bekijken.
- Editor: mag projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.
- Admin: mag projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.

De rollen worden automatisch aangemaakt door DbSeeder wanneer de api wordt gestart. In Program.cs heb ik de policy CanEditPortfolio toegevoegd. Hiermee mogen alleen gebruikers met de rol editor of admin post, put en delete verzoeken uitvoeren. Alle gets routes zijn openbaar.
Bij een schrijfverzoek zonder login geeft de api statuscode 401 terug. Wanneer een gebruiker is ingelogd maar niet de juiste rol heeft, geeft de api statuscode 403 terug.

Identity-migratie uitvoeren
1. Open de terminal.
2. Controleer de connection string in appsettings.json.
3. Voer dotnet ef database update uit.
Hiermee wordt ook de AddIdentity-migratie uitgevoerd en worden de Identity-tabellen toegevoegd aan de database.

Gebruikers aanmaken en rollen toekennen
Gast
1. Start de api en open swagger.
2. Registreer een gebruiker via POST /api/Auth/register.
3. De gebruiker krijgt automatisch de rol gast.

Editor
Registreer een nieuwe gebruiker via swagger. Open sql, selecteer PortfolioDb en voer de query uit.
Vervang het email door dat van de geregistreerde gebruiker.

UPDATE AspNetUserRoles
SET RoleId = (
    SELECT Id FROM AspNetRoles WHERE Name = 'Editor'
)
WHERE UserId = (
    SELECT Id FROM AspNetUsers WHERE Email = 'editor@test.nl'
)
AND RoleId = (
    SELECT Id FROM AspNetRoles WHERE Name = 'Gast'
);

Admin
Registreer een nieuwe gebruiker en voer de query uit met het juiste email.

UPDATE AspNetUserRoles
SET RoleId = (
    SELECT Id FROM AspNetRoles WHERE Name = 'Admin'
)
WHERE UserId = (
    SELECT Id FROM AspNetUsers WHERE Email = 'admin@test.nl'
)
AND RoleId = (
    SELECT Id FROM AspNetRoles WHERE Name = 'Gast'
);

Rollen controleren
SELECT u.Email, r.Name AS Rol
FROM AspNetUsers u
INNER JOIN AspNetUserRoles ur ON u.Id = ur.UserId
INNER JOIN AspNetRoles r ON ur.RoleId = r.Id;

Na het aanpassen van een rol moet de gebruiker opnieuw inloggen via POST /api/Auth/login.

Automatische testen
Ik heb een afzonderlijk xUnit testproject aangemaakt genaamd. Met WebApplicationFactory kan ik mijn api via http testen zonder de api handmatig te starten.
Ik gebruik arrange, act en assert in mijn testen.
- Arrange: voorbereiden van testgegevens.
- Act: uitvoeren van functionaliteit.
- Assert: controleren of resultaat klopt.

Testdatabase
Ik gebruik een aparte testdatabase, zodat mijn gewone database niet wordt aangepast tijdens het testen.

Testdatabase voorbereiden
1. Ik maak in sql een database aan
2. ik controleer de connection string in portfolioApi.Tests/TestFactory.cs en pas als het nodig de servernaam aan.
3. ik open de terminal.
4. ik voer de commando uit.
dotnet ef database update --project portfolioApi --connection "Server=-;Database=PortfolioTestDb;Trusted_Connection=True;TrustServerCertificate=True;"

De tijdelijke testgegevens worden na het testen verwijderd.

Testen uitvoeren
1. Open de terminal
2. dotnet test uitvoeren.

Overzicht van de testen
- ProjectsTests.cs = 5 testen
- BlogpostsTests.cs = 5 testen
- AuthTests.cs = 6 testen
- AuthorizationTests.cs = 40 testen
- ErrorTests.cs = 10 testen
- DatabaseTests.cs = 1 testen
Totaal = 67, alle 67 testen zijn succesvol uitgevoerd.

Code coverage
Ik gebruik Coverlet om te meten hoeveel van mijn applicatiecode wordt uitgevoerd tijdens het testen. Om de code coverage te meten voer ik de commando uit:
dotnet test --collect:"XPlat Code Coverage" --settings portfolioApi/coverage.runsettings
Met coverage.runsettings sluit ik migraties en automatisch gegenereerde bestanden in de obj-map uit van de meting.

Mijn resultaten:
- Line coverage: 95,09%.
- Branch coverage: 80,56%.
- Geslaagde testen: 67 van 67.

Voor opdracht 5 heb ik mijn bestaande site omgezet naar een react app met vite. Ik heb de frontend gekoppeld aan mijn bestaande asp.net core web apo en sql sever db. Met react router kan ik tussen de verschillende pages navigeren zonder de volledige website opnieuw te laden.

Projecten en blogposts worden opgehaald uit de db via de api. Gebruikers kunnen zich registreren, inloggen en uitloggen. Gebruikers met de rol editor of admin kunnen daarnaast projecten en blogposts toevoegen, wijzigen en verwijderen vanuit react frontend.

frontendtechnologieën die ik heb gebruikt
- react
- javaScript
- jsx
- vite
- eact router
- html en css
- node.js en npm
- fetch api

Frontendstructuur
Ik heb mijn frontend verdeeld over verschillende mappen en bestanden:
- components: bevat herbruikbare componenten, zoals de navbar, footer en formulieren.
- pages: bevat de verschillende pagina's van mijn portfoliosite.
- api: bevat de functies waarmee react verzoeken naar de api verstuurt.
- auth: bevat de authenticatiecontext waarmee de aanmeldstatus en gebruikersrechten centraal worden bijgehouden.
- public: bevat statische bestanden, zoals afbeeldingen.
- main.jsx: start de react.
- App.jsx: bepaalt welke componenten en pages worden getoond met react router.
- index.css: bevat de algemene styling van mijn site.
- vite.config.js: bevat de configuratie van vite en de proxy voor de api koppeling.

React router
Ik gebruik react router om tussen verschillende pages te navigeren zonder de volledige website opnieuw te laden. Voor projecten en blogposts heb ik overzichtspagina's en detailpagina's gemaakt. Met useParams haal ik de id uit de url op, zodat de juiste gegevens via de api kunnen worden opgehaald.

React componenten
Ik gebruik herbruikbare componenten, props en state om mijn code overzichtelijk te houden. De formulieren voor het toevoegen en wijzigen van projecten en blogposts worden hergebruikt. Met useState houd ik gegevens, invoervelden en meldingen bij. Met useEffect haal ik gegevens op wanneer een pagina wordt geopend of wanneer de id verandert.

Voor opdracht 6 heb ik mn bestaande portfoliosite uitgebreid met docker, github actions en azure. Mijn frontend en backend draaien in aparte containers. Lokaal draait mijn database ook in een container en online gebruik ik Azure sql database.

Gebruikte technologieën
- Docker
- Docker compose
- Nginx
- Github actions
- Azure container registry
- Azure container apps
- Azure sql database

Applicatie lokaal starten
Om mijn applicatie lokaal te starten zijn de volgende onderdelen nodig:
- Docker desktop
- .NET 10 SDK
- Entity framework core CLI

1. Start docker en open de terminal in de hoofdmap van het project.
2. Maak een `.env`-bestand aan in de hoofdmap en voeg de volgende omgevingsvariabele toe:
```env
MSSQL_SA_PASSWORD=<eigen-sterk-wachtwoord>
```
3. Vervang de placeholder door een eigen sterk wachtwoord dat voldoet aan de wachtwoordvereisten van sql server.
4. het `.env`-bestand wordt uitgesloten van git via `.gitignore`, omdat hierin het databasewachtwoord staat.

Lokale database voorbereiden
1. Bij het voor de eerste keer starten van de applicatie moeten de database migraties worden uitgevoerd.
2. Start eerst de databasecontainer:
powershell: docker compose up -d db
3. Controleer of de databasecontainer de status healthy heeft:
powershell: docker compose ps
4. Controleer of Entity Framework Core CLI is geïnstalleerd:
powershell: dotnet ef --version
5. Wanneer deze nog niet is geïnstalleerd, kan deze worden geïnstalleerd met:
powershell: dotnet tool install --global dotnet-ef --version "10.*"
6. Stel tijdelijk de connectionstring in via PowerShell:
powershell: $env:ConnectionStrings__DefaultConnection = Read-Host "Lokale Docker connection string" -MaskInput
7. Gebruik de volgende connectionstring en vervang de placeholder door hetzelfde wachtwoord als in het `.env`-bestand:Server=localhost,14330;Database=PortfolioDb;User Id=sa;Password=<wachtwoord>;TrustServerCertificate=True;
8. Voer daarna de migraties uit:
powershell: dotnet ef database update --project portfolioApi
Hiermee worden de database en de benodigde tabellen aangemaakt of bijgewerkt.
9. Verwijder daarna de tijdelijke omgevingsvariabele:
powershell: Remove-Item Env:ConnectionStrings__DefaultConnection

Docker compose starten
1. Voer vanuit de hoofdmap van het project het volgende commando uit:
powershell: docker compose up --build -d
Hiermee worden de Docker images gebouwd en de drie containers gestart.
Ik heb drie services in mijn Docker Compose-bestand:
- db: SQL Server-database.
- api: ASP.NET Core Web API.
- web: React-frontend met Nginx.
2. Met het volgende commando kan ik controleren of de containers draaien:
powershell: docker compose ps
3. De applicatie is lokaal bereikbaar via:
http://localhost:8080/

Containers stoppen en opnieuw starten
- Om de containers te stoppen en te verwijderen gebruik ik:
powershell: docker compose down
- Om de containers opnieuw aan te maken gebruik ik:
powershell: docker compose up --build -d
- Ik gebruik het named volume `portfolio-data` om mijn databasegegevens te bewaren. Hierdoor blijven projecten, blogposts en gebruikers behouden wanneer de containers worden verwijderd en opnieuw worden aangemaakt.
- Ik gebruik geen `docker compose down -v`, omdat hiermee ook het databasevolume wordt verwijderd.
- Zolang het volume behouden blijft en er geen nieuwe migraties zijn toegevoegd, hoeven de migraties niet opnieuw uitgevoerd te worden.

#Lokale database openen
De database kan worden geopend via SQL Server Management Studio met de volgende gegevens:
- Servernaam: localhost,14330
- Authenticatie: SQL Server Authentication
- Gebruikersnaam: sa
- Wachtwoord: het wachtwoord uit het `.env`-bestand
- Database: PortfolioDb

Testrollen beschikbaar maken
- Nieuwe gebruikers kunnen zich registreren via de React-frontend. Zij krijgen automatisch de rol Gast.
Ik gebruik drie rollen:
- Gast: mag projecten en blogposts bekijken.
- Editor: mag projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.
- Admin: mag projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.

- Om een gebruiker de rol Editor of Admin te geven, gebruik ik de SQL-query's die bij opdracht 4 zijn beschreven.
- Lokaal voer ik deze query's uit op de database PortfolioDb. Online voer ik deze query's uit op de Azure - SQL Database wpfwp_database.
- Na het aanpassen van een rol moet de gebruiker opnieuw inloggen.

Azure-configuratie
Voor mijn online applicatie gebruik ik de volgende Azure-resources:
- Resource Group: wpfw_portfolio
- Azure Container Registry: lolaportfolio
- Container Apps Environment: portfolio-env 
- Backend Container App: portfolioapi
- Frontend Container App: portfolioweb 
- SQL Server: wpfwopdracht 
- SQL Database: wpfwp_database 

- De connectionstring van mijn Azure SQL Database wordt opgeslagen als secret in mijn backend Container App onder de naam `sql-connection-string`.
- De backend gebruikt de omgevingsvariabele `ConnectionStrings__DefaultConnection` om deze secret op te halen.
- De frontend gebruikt `API_ORIGIN` om API-verzoeken via Nginx door te sturen naar de backend.
- Voor de backend gebruik ik ook `ASPNETCORE_FORWARDEDHEADERS_ENABLED=true`, zodat de backend het oorspronkelijke HTTPS-verzoek kan herkennen.

Azure SQL-migraties uitvoeren
Voor mijn online database heb ik de EF Core-migraties handmatig uitgevoerd.
1. Stel vanuit de hoofdmap van het project tijdelijk de Azure-connectionstring in via PowerShell:
powershell: $env:ConnectionStrings__DefaultConnection = Read-Host "Azure connection string" -MaskInput
2. Voer daarna de migraties uit:
powershell: dotnet ef database update --project portfolioApi
3. Controleer welke migraties zijn uitgevoerd:
powershell: dotnet ef migrations list --project portfolioApi
4. Verwijder daarna de tijdelijke omgevingsvariabele:
powershell: Remove-Item Env:ConnectionStrings__DefaultConnection
5. Om de migraties uit te voeren moet de computer toegang hebben tot de Azure SQL Server via de firewallinstellingen.
6. Wanneer er nieuwe migraties worden toegevoegd, moeten deze ook op de Azure SQL Database worden uitgevoerd.

GitHub Actions-configuratie
Ik gebruik de workflow `.github/workflows/ci-cd.yml` om mijn applicatie automatisch te controleren en te publiceren.

Voor GitHub Actions gebruik ik de repository-secret:
- TEST_DB_PASSWORD
Daarnaast gebruik ik de repository-variabele:

- ENABLE_AZURE_DEPLOYMENT=true

In de GitHub-environment `azure` gebruik ik de volgende variabelen:
- AZURE_CLIENT_ID
- AZURE_TENANT_ID
- AZURE_SUBSCRIPTION_ID
- ACR_NAME
- ACR_LOGIN_SERVER
- RESOURCE_GROUP
- API_APP
- WEB_APP

Ik gebruik een managed identity met federated credentials om GitHub Actions toegang te geven tot Azure. Hierdoor hoeft er geen permanent Azure-wachtwoord of client secret in GitHub te worden opgeslagen.
De Container Apps gebruiken een aparte managed identity om de images uit Azure Container Registry op te halen.

CI/CD-workflow
Mijn workflow bestaat uit drie jobs:
- Verify: voert de 67 bestaande backendtesten uit en bouwt de React-productieversie.
- Publish: bouwt en publiceert de Docker-images naar Azure Container Registry.
- Deploy: werkt de frontend en backend in Azure Container Apps bij.

Wanneer de testen of frontend-build mislukken, wordt de applicatie niet gepubliceerd.
Ik gebruik de commit-hash als tag voor mijn Docker-images, zodat ik kan terugvinden welke versie online draait.

Beveiliging
Mijn online applicatie maakt gebruik van HTTPS. De authenticatiecookie en CSRF-cookie zijn in productie ingesteld met Secure en HttpOnly.
Voor schrijfverzoeken haalt mijn frontend eerst een CSRF-token op via `GET /api/auth/csrf`. Dit token wordt meegestuurd in de header `X-CSRF-TOKEN`.
De backend controleert het token en weigert verzoeken met een ontbrekend of ongeldig token.
Ik heb mijn bestaande automatische testen aangepast zodat deze ook een geldig CSRF-token meesturen. Alle 67 testen zijn succesvol uitgevoerd.
Wachtwoorden, connectionstrings, cookies en tokens worden niet in de repository opgeslagen.

Applicatie opnieuw publiceren
Wanneer ik een nieuwe versie van mijn applicatie wil publiceren, voer ik de volgende stappen uit:
1. Wijzigingen maken op mijn eigen branch.
2. De wijzigingen committen en pushen naar GitHub.
3. Een pull request aanmaken naar de main-branch.
4. De pull request mergen.
5. Controleren of de verify-, publish- en deploy-jobs succesvol zijn uitgevoerd.
6. De online applicatie openen en de wijzigingen controleren.

De workflow wordt automatisch gestart bij wijzigingen op de main-branch en kan ook handmatig worden gestart.
Bij een nieuwe deployment blijft dezelfde Azure SQL Database in gebruik. Hierdoor blijven bestaande projecten, blogposts en gebruikers behouden.

Online applicatie
- Website: https://portfolioweb.kindfield-1635e8d0.swedencentral.azurecontainerapps.io
- GitHub-repository: https://github.com/Lola236/Lola236.github.io
- GitHub Actions: https://github.com/Lola236/Lola236.github.io/actions