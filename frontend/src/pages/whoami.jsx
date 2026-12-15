//importeert react hooks
import { useState, useEffect } from 'react';

//importeert die weer api
import { getWeather } from '../api/weather.js';

//page met info over mij
export default function WhoAmI() {

    //bewaart weergegevens
    const [weather, setWeather] = useState(null);

    //houdt bij of gegevens worden geladen
    const [loading, setLoading] = useState(true);

    //bewaart foutmelding
    const [error, setError] = useState('');

    //haalt weergegevens op wnnr de page wordt geopend
    useEffect(() => {

        //maakt mogelijk om het api verzoek te annuleren
        const controller = new AbortController();

        //asynchrone functie om weergegevens op te halen
        async function loadWeather() {
            try {
                //haalt de weergegevens op via api
                const data = await getWeather(controller.signal);

                //controleert of het verzoek niet is geannuleerd
                if (!controller.signal.aborted) {
                    //slaat de weergegevens op in de state
                    setWeather(data);
                }

            } catch {
                //toont een foutmelding als het ophalen mislukt
                if (!controller.signal.aborted) {
                    setError('De gegevens konden niet worden geladen.');
                }

            } finally {
                //stopt de laadstatus wanneer het verzoek klaar is
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadWeather();

        //annuleert het verzoek wanneer de page wordt verlaten
        return () => controller.abort();
    //zorgt ervoor dat het effect bij het openen van de component wordt uitgevoerd
    }, []);

    //toont de inhoud van de page
    return (
        <main className="whoami-main">

            {/*introductie*/}
            <header className="whoami-header">

                <div className="whoami-header-text">

                    <p className="whoami-label">
                        STUDENT • DEVELOPER • LEARNER
                    </p>

                    <h1>Hiii, ik ben Lola</h1>

                    <p className="whoami-intro">
                        Ik ben een tweedejaars HBO-ICT student aan De Haagse Hogeschool.
                        Ik vind softwareontwikkeling en data interessant.
                        Ik vind het leuk om nieuwe dingen te leren en steeds meer kennis op te doen.
                    </p>

                </div>

                {/*fototje*/}
                <div className="whoami-image">
                    <img
                        src="/imgs/mijnfoto.jpeg"
                        alt="Foto van Lola tijdens haar reis in Shanghai, met de Shanghai Tower op de achtergrond"
                    />
                </div>

            </header>

            {/*over mij*/}
            <section className="about-section">

                <div className="about-text">

                    <h2>Over mij</h2>

                    <p>
                        Mijn naam is Lola Lin, ik ben 21 jaar oud en kom uit Rotterdam.
                        In mijn vrije tijd vind ik het leuk om te gamen, bakken en reizen.
                        Ik vind het vooral leuk om nieuwe plekken te ontdekken en tijd door
                        te brengen met vrienden en familie.
                    </p>

                    <p>
                        Ik ben een rustig en introvert persoon en vind het belangrijk om goed
                        met anderen om te gaan. Ik werk graag samen met anderen, maar vind
                        het ook fijn om zelfstandig bezig te zijn. Als iets mij interesseert,
                        vind ik het leuk om er meer over te leren en nieuwe dingen uit te proberen.
                    </p>

                </div>

                {/*persoonlijke informatie*/}
                <aside className="about-card">

                    <dl>
                        <dt>Locatie</dt>
                        <dd>Rotterdam</dd>

                        <dt>Opleiding</dt>
                        <dd>HBO-ICT</dd>

                        <dt>Richting</dt>
                        <dd>Software Engineering</dd>

                        <dt>Interesses</dt>
                        <dd>Gamen • Bakken • Reizen</dd>

                        {/*weer-api*/}
                        <div className="weather-info">

                            <dt>Rotterdam vandaag</dt>

                            <dd aria-live="polite">

                                {loading && 'Gegevens laden...'}

                                {error && error}

                                {!loading && !error && weather && (
                                    <>
                                        {weather.temperatuur} {weather.eenheid}
                                    </>
                                )}

                            </dd>

                        </div>

                    </dl>

                </aside>

            </section>

            {/*scheidingslijn*/}
            <hr />

            {/*studie en vaardigheden*/}
            <section className="study-skills">

                <div className="study">

                    <h2>Studie</h2>

                    <p>
                        Ik studeer HBO-ICT aan De Haagse Hogeschool en volg de
                        richting Software Engineering. Ik heb voor deze studie
                        gekozen omdat ik graag creatief bezig ben en het leuk vind
                        om zelf websites en applicaties te ontwikkelen.
                    </p>

                    <p>
                        Tijdens mijn opleiding heb ik ervaring opgedaan met
                        programmeren, webontwikkeling, softwareontwikkeling,
                        data en Artificial Intelligence.
                    </p>

                </div>

                <div className="skills">

                    <h2>Vaardigheden</h2>

                    <ul>
                        <li>Java, Python en C#</li>
                        <li>HTML, CSS en JavaScript</li>
                        <li>Softwareontwikkeling</li>
                        <li>Data en Machine Learning</li>
                        <li>Artificial Intelligence</li>
                        <li>Scrum</li>
                    </ul>

                </div>

            </section>

        </main>
    );
}