//basisadres van de api
const API_URL = '/api';

//haalt een csrf-token op bij de backend
async function getCsrfToken() {
    const data = await apiRequest('/auth/csrf', {
        method: 'GET',
        cache: 'no-store'
    });

    return data.token;
}

//algemene functie voor api-verzoeken
export async function apiRequest(path, options = {}) {

    //bepaalt de http-methode van het verzoek
    const method = (options.method || 'GET').toUpperCase();

    //stelt de headers van het verzoek in
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    //voegt een csrf-token toe bij schrijfverzoeken
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
        headers['X-CSRF-TOKEN'] = await getCsrfToken();
    }

    //stuurt een verzoek naar de api
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        credentials: 'include',
        headers: headers,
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