import { API_KEY, BASE_URL } from '../constants/config';

// Fonction commune : construit l'URL, appelle l'API, gère les erreurs
async function request(path, params = {}) {
  const query = Object.entries({ api_key: API_KEY, language: 'fr-FR', ...params })
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}?${query}`);
  } catch {
    throw new Error('Pas de connexion internet.');
  }
  if (response.status === 401) throw new Error('Clé API TMDB invalide.');
  if (!response.ok) throw new Error(`Erreur TMDB (${response.status}).`);
  return response.json();
}

export const getPopularMovies = (page = 1) => request('/movie/popular', { page });
export const searchMovies = (text, page = 1) => request('/search/movie', { query: text, page });
export const getMovieDetails = (id) => request(`/movie/${id}`);
export const getGenres = () => request('/genre/movie/list');
