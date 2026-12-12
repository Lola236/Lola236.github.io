//importeert react state
import { useState } from 'react';

//importeert react router
import { Link, useNavigate } from 'react-router-dom';

//importeert de authenticatiecontext
import { useAuth } from '../auth/authcontext.jsx';

//pagina voor inloggen
export default function Login() {

    const { signIn } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    //verwerkt het loginformulier
    async function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            //logt de gebruiker in
            await signIn(email, password);

            //stuurt de gebruiker naar de homepage
            navigate('/');

        } catch (error) {
            //toont een foutmelding
            if (error.status === 401) {
                setError('Ongeldig e-mailadres of wachtwoord.');
            } else {
                setError('Inloggen is mislukt. Probeer het opnieuw.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-main">
            <h1>Inloggen</h1>

            <p>Log in met je account.</p>

            <form onSubmit={handleSubmit}>

                <label htmlFor="email">E-mailadres</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />

                <label htmlFor="password">Wachtwoord</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Inloggen...' : 'Inloggen'}
                </button>

            </form>

            <p>
                Nog geen account? <Link to="/register">Registreren</Link>
            </p>
        </main>
    );
}