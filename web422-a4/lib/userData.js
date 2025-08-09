import { getToken, removeToken } from './authenticate';

async function makeRequest(method, url, body){
  const token = getToken();
  const headers = { 'Content-Type':'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${url}`, {
    method, headers, body: body ? JSON.stringify(body) : undefined
  });

  if (res.status === 401 || res.status === 403) {
    removeToken();
    if (typeof window !== 'undefined') window.location.href = '/login';
    return [];
  }
  if (!res.ok) return [];
  try { return await res.json(); } catch { return []; }
}

export const addToFavourites      = (id)=>makeRequest('PUT',   `favourites/${encodeURIComponent(id)}`);
export const removeFromFavourites = (id)=>makeRequest('DELETE',`favourites/${encodeURIComponent(id)}`);
export const getFavourites        = ()=>makeRequest('GET',     'favourites');

export const addToHistory         = (qs)=>makeRequest('PUT',   `history/${encodeURIComponent(qs)}`);
export const removeFromHistory    = (qs)=>makeRequest('DELETE',`history/${encodeURIComponent(qs)}`);
export const getHistory           = ()=>makeRequest('GET',     'history');
