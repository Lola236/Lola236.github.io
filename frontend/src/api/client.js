//basisadres van de api
const API_URL = '/api';

//algemene functie voor api-verzoeken
export async function apiRequest(path, options = {}) {

    //stuurt een verzoek naar de api
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        body: options.body === undefined
            ? undefined
            : JSON.stringify(options.body)
    });

    //controleert of het verzoek is gelukt
    if (!response.ok) {
        const error = new Error(`HTTP-fout: ${response.status}`);
        error.status = response.status;
        throw error;
    }

    //controleert of het antwoord geen inhoud heeft
    if (response.status === 204) {
        return null;
    }

    //leest het antwoord
    const contentType = response.headers.get('content-type');

    if (contentType?.includes('application/json')) {
        return response.json();
    }

    return response.text();
}