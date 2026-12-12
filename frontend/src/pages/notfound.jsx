//importeert link van react router
import { Link } from 'react-router-dom';

//pagina voor onbekende routes
export default function NotFound() {

    //toont de foutmelding
    return (
        <main className="whoami-main">

            <h1>404 - Pagina niet gevonden</h1>

            <p>De pagina die je zoekt bestaat niet.</p>

            <Link to="/">Terug naar de homepage</Link>

        </main>
    );
}