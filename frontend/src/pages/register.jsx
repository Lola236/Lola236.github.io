//importeert react state
import { useState } from 'react';

//importeert link van react router
import { Link } from 'react-router-dom';

//importeert de registratie api-functie
import { register } from '../api/auth.js';

//pagina voor registratie
export default function Register() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [passwordErrors, setPasswordErrors] = useState([]);

    //controleert de wachtwoordvereisten
    function validatePassword(password) {
        const errors = [];

        if (password.length < 6) {
            errors.push('Het wachtwoord moet minimaal 6 tekens bevatten.');
        }

        if (!/[A-Z]/.test(password)) {
            errors.push('Het wachtwoord moet minimaal één hoofdletter bevatten.');
        }

        if (!/[a-z]/.test(password)) {
            errors.push('Het wachtwoord moet minimaal één kleine letter bevatten.');
        }

        if (!/[0-9]/.test(password)) {
            errors.push('Het wachtwoord moet minimaal één cijfer bevatten.');
        }

        if (!/[^a-zA-Z0-9]/.test(password)) {
            errors.push('Het wachtwoord moet minimaal één speciaal teken bevatten.');
        }

        return errors;
    }

    //verwerkt het registratieformulier
    async function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setSuccess('');

        //controleert het wachtwoord
        const errors = validatePassword(password);
        setPasswordErrors(errors);

        //stopt registratie als het wachtwoord ongeldig is
        if (errors.length > 0) {
            return;
        }

        setLoading(true);

        try {
            //registreert de gebruiker via de api
            await register(email, password);

            setSuccess('Registratie gelukt! Je kunt nu inloggen.');
            setEmail('');
            setPassword('');

        } catch (error) {
            if (error.status === 400) {
                setError('Registratie mislukt. Controleer je gegevens of gebruik een ander e-mailadres.');
            } else {
                setError('Er is iets misgegaan. Probeer het opnieuw.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-main">
            <h1>Registreren</h1>

            <p>Maak een account aan.</p>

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
                    onChange={event => {
                        setPassword(event.target.value);
                        setPasswordErrors([]);
                    }}
                    autoComplete="new-password"
                    aria-invalid={passwordErrors.length > 0}
                    aria-describedby="password-help"
                    required
                />

                <p id="password-help">
                    Gebruik minimaal 6 tekens, een hoofdletter,
                    kleine letter, cijfer en speciaal teken.
                </p>

                {passwordErrors.length > 0 && (
                    <div role="alert">
                        {passwordErrors.map(message => (
                            <p key={message}>{message}</p>
                        ))}
                    </div>
                )}

                {error && <p role="alert">{error}</p>}

                {success && <p role="status">{success}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Registreren...' : 'Registreren'}
                </button>

            </form>

            <p>
                Heb je al een account? <Link to="/login">Inloggen</Link>
            </p>
        </main>
    );
}