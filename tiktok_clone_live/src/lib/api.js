/**
 * Tiny fetch wrapper for the backend API.
 *
 * - Attaches the signed-in Firebase user's ID token as `Authorization: Bearer <token>`
 * - Unwraps the server's `{ success, data, error }` shape and returns `data`
 * - Throws an `ApiError` with a readable message (and `status`, `code`, `details`) on failure
 *
 * Firebase is initialised in ./firebase.js (config comes from .env).
 */
import { auth as firebaseAuth } from './firebase.js';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'UNKNOWN_ERROR', details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/** Returns the current user's ID token, or null when signed out. */
async function getIdToken(forceRefresh = false) {
  // On page load Firebase restores the session asynchronously, so wait for it once.
  await firebaseAuth.authStateReady();
  return firebaseAuth.currentUser ? firebaseAuth.currentUser.getIdToken(forceRefresh) : null;
}

function buildUrl(path, query) {
  const url = new URL(`${API_URL}${path.startsWith('/') ? path : `/${path}`}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

/** Turns zod field errors from the server into one readable sentence. */
function describeDetails(details) {
  if (!details || typeof details !== 'object') return '';
  const messages = [];
  for (const part of Object.values(details)) {
    if (part && typeof part === 'object') {
      for (const msgs of Object.values(part)) if (Array.isArray(msgs)) messages.push(...msgs);
    }
  }
  return messages.join('. ');
}

/**
 * @param {string} path e.g. '/users/me'
 * @param {{ method?: string, body?: unknown, query?: Record<string, unknown>, headers?: Record<string,string>, auth?: boolean, signal?: AbortSignal }} [options]
 *   `auth` (default true) attaches the token when a user is signed in. Pass false to skip it.
 */
export async function api(path, { method = 'GET', body, query, headers = {}, auth = true, signal } = {}) {
  const send = async (forceRefresh) => {
    const token = auth ? await getIdToken(forceRefresh) : null;
    return fetch(buildUrl(path, query), {
      method,
      signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  };

  let res;
  try {
    res = await send(false);
    // The token may have just expired. Refresh it once and retry.
    if (res.status === 401 && auth && firebaseAuth.currentUser) {
      res = await send(true);
    }
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    throw new ApiError(`Cannot reach the server at ${API_URL}. Is the backend running?`, { code: 'NETWORK_ERROR' });
  }

  let json = null;
  if (res.status !== 204) {
    try {
      json = await res.json();
    } catch {
      /* non-JSON response */
    }
  }

  if (!res.ok || json?.success === false) {
    const error = json?.error ?? {};
    const detail = describeDetails(error.details);
    const message =
      (error.code === 'BAD_REQUEST' && detail) || error.message || `Request failed with status ${res.status}`;
    throw new ApiError(message, { status: res.status, code: error.code, details: error.details });
  }

  return json?.data ?? null;
}

api.get = (path, options) => api(path, { ...options, method: 'GET' });
api.post = (path, body, options) => api(path, { ...options, method: 'POST', body });
api.patch = (path, body, options) => api(path, { ...options, method: 'PATCH', body });
api.delete = (path, options) => api(path, { ...options, method: 'DELETE' });

/**
 * Creates/links the backend user for the signed-in Firebase user.
 * Call it right after a successful sign-in (and on app load when a user is already signed in).
 * @returns {Promise<{ user: object, needsOnboarding: boolean }>}
 */
export function syncUser() {
  return api.post('/auth/sync');
}

/* Convenience helpers for the endpoints that exist today */
export const getMe = () => api.get('/users/me');
export const updateMe = (fields) => api.patch('/users/me', fields);
export const checkUsername = (username) => api.get('/users/check-username', { query: { username } });
export const getProfile = (username) => api.get(`/users/${encodeURIComponent(username)}`);
