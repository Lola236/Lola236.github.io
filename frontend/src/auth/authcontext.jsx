//importeert react hooks en context
import { createContext, useContext, useState, useEffect } from 'react';

//importeert de authenticatie api-functies
import { login, logout, getMe } from '../api/auth.js';

//maakt een context voor authenticatie
const AuthContext = createContext(null);

//houdt de aanmeldstatus centraal bij
export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    //controleert bij het starten of de gebruiker ingelogd is
    useEffect(() => {
        let active = true;

        async function loadUser() {
            try {
                const data = await getMe();

                if (active) {
                    setUser(data);
                }
            } catch (error) {
                if (active) {
                    setUser(null);

                    if (error.status !== 401) {
                        setError('Aanmeldstatus ophalen is mislukt.');
                    }
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadUser();

        return () => {
            active = false;
        };
    }, []);

    //logt de gebruiker in en haalt de gebruikersgegevens op
    async function signIn(email, password) {
        await login(email, password);

        const data = await getMe();
        setUser(data);
        setError('');
    }

    //logt de gebruiker uit
    async function signOut() {
        await logout();
        setUser(null);
        setError('');
    }

    //controleert of de gebruiker editor of admin is
    const canEdit =
        user?.roles.includes('Editor') ||
        user?.roles.includes('Admin') ||
        false;

    //maakt de authenticatiegegevens beschikbaar voor componenten
    return (
        <AuthContext.Provider value={{
            user,
            loading,
            error,
            canEdit,
            signIn,
            signOut
        }}>
            {children}
        </AuthContext.Provider>
    );
}

//maakt het mogelijk om de context te gebruiken
export function useAuth() {
    return useContext(AuthContext);
}