//importeert de algemene api-functie
import { apiRequest } from './client.js';

//haalt alle blogposts op
export function getBlogposts(signal) {
    return apiRequest('/blogposts', { signal });
}

//haalt een specifieke blogpost op
export function getBlogpost(id, signal) {
    return apiRequest(`/blogposts/${id}`, { signal });
}

//voegt een nieuwe blogpost toe
export function createBlogpost(blogpost) {
    return apiRequest('/blogposts', {
        method: 'POST',
        body: blogpost
    });
}

//wijzigt een bestaande blogpost
export function updateBlogpost(id, blogpost) {
    return apiRequest(`/blogposts/${id}`, {
        method: 'PUT',
        body: blogpost
    });
}

//verwijdert een bestaande blogpost
export function deleteBlogpost(id) {
    return apiRequest(`/blogposts/${id}`, {
        method: 'DELETE'
    });
}