//url van de weer-api
const url = "https://api.open-meteo.com/v1/forecast?latitude=51.924&longitude=4.478&hourly=temperature_2m&models=knmi_seamless&timezone=auto&forecast_days=1";

//haalt de temperatuur op uit de api
export async function getWeather(signal) {

    //gegevens ophalen met fetch
    const response = await fetch(url, { signal });

    //controleren of ophalen goed is gegaan
    if (!response.ok) {
        throw new Error("De gegevens konden niet worden geladen.");
    }

    //opgehaalde gegevens omzetten naar javascript
    const data = await response.json();

    //huidige uur in Rotterdam ophalen
    const huidigUur = Number(new Date().toLocaleString('nl-NL', {
        timeZone: 'Europe/Amsterdam',
        hour: 'numeric',
        hourCycle: 'h23'
    }));

    //temperatuur van het huidige uur ophalen
    const temperatuur = data.hourly.temperature_2m[huidigUur];

    //eenheid van temperatuur ophalen
    const eenheid = data.hourly_units.temperature_2m;

    //temperatuur en eenheid teruggeven
    return { temperatuur, eenheid };
}