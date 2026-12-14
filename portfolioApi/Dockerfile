# Bouwt en publiceert de backend
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish portfolioApi/portfolioApi.csproj -c Release -o /out /p:UseAppHost=false

# Draait de gepubliceerde backend
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /out .
ENTRYPOINT ["dotnet", "portfolioApi.dll"]