//importeert de algemene api-functie
import { apiRequest } from './client.js';

//registreert een nieuwe gebruiker
export function register(email, password) {
    return apiRequest('/auth/register', {
        method: 'POST',
        body: { email, password }
    });
}

//laat een gebruiker inloggen
export function login(email, password) {
    return apiRequest('/auth/login', {
        method: 'POST',
        body: { email, password }
    });
}

//haalt de huidige gebruiker en rollen op
export function getMe() {
    return apiRequest('/auth/me', {
        method: 'GET'
    });
}

//laat de gebruiker uitloggen
export function logout() {
    return apiRequest('/auth/logout', {
        method: 'POST'
    });
}