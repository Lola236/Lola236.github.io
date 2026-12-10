//importeert react state
import { useState } from 'react';

//importeert react router
import { NavLink, useNavigate } from 'react-router-dom';

//importeert de authenticatiecontext
import { useAuth } from '../auth/authcontext.jsx';

//component voor de navigatiebalk
export default function Navbar() {

    const { user, loading, error, signOut } = useAuth();
    const navigate = useNavigate();

    const [logoutError, setLogoutError] = useState('');
    const [logoutLoading, setLogoutLoading] = useState(false);

    //logt de gebruiker uit
    async function handleLogout() {
        setLogoutError('');
        setLogoutLoading(true);

        try {
            await signOut();
            navigate('/');
        } catch {
            setLogoutError('Uitloggen is mislukt. Probeer het opnieuw.');
        } finally {
            setLogoutLoading(false);
        }
    }

    //toont de navigatielinks
    return (
        <header>
            <nav>
                <NavLink to="/blog">Blog</NavLink>
                <NavLink to="/" end>Wie ben ik?</NavLink>
                <NavLink to="/projecten">Projecten</NavLink>
                <NavLink to="/contact">Contact</NavLink>

                {!loading && !user && (
                    <>
                        <NavLink to="/register">Registreren</NavLink>
                        <NavLink to="/login">Inloggen</NavLink>
                    </>
                )}

                {!loading && user && (
                    <button
                        className="logout-button"
                        onClick={handleLogout}
                        disabled={logoutLoading}
                    >
                        {logoutLoading ? 'Uitloggen...' : 'Uitloggen'}
                    </button>
                )}
            </nav>

            {loading && (
                <p className="auth-user" role="status">
                    Aanmeldstatus laden...
                </p>
            )}

            {user && (
                <p className="auth-user" role="status">
                    Ingelogd als {user.email} ({user.roles.join(', ')})
                </p>
            )}

            {error && (
                <p className="auth-user" role="alert">{error}</p>
            )}

            {logoutError && (
                <p className="auth-user" role="alert">{logoutError}</p>
            )}
        </header>
    );
}