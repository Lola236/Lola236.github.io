//importeert de algemene api-functie
import { apiRequest } from './client.js';

//haalt alle projecten op
export function getProjects(signal) {
    return apiRequest('/projects', { signal });
}

//haalt een specifiek project op
export function getProject(id, signal) {
    return apiRequest(`/projects/${id}`, { signal });
}

//voegt een nieuw project toe
export function createProject(project) {
    return apiRequest('/projects', {
        method: 'POST',
        body: project
    });
}

//wijzigt een bestaand project
export function updateProject(id, project) {
    return apiRequest(`/projects/${id}`, {
        method: 'PUT',
        body: project
    });
}

//verwijdert een bestaand project
export function deleteProject(id) {
    return apiRequest(`/projects/${id}`, {
        method: 'DELETE'
    });
}