const ACCESS_TOKEN_KEY = 'feeluxe_access_token';
const REFRESH_TOKEN_KEY = 'feeluxe_refresh_token';

// Access token is kept in memory + sessionStorage rather than a persistent
// store, and refresh token in localStorage so a returning visitor doesn't
// have to log in every time. This is the standard SPA tradeoff without a
// backend-for-frontend/httpOnly-cookie layer; if FeeLuxe ever needs to harden
// further against XSS, moving refresh tokens to an httpOnly cookie set by
// the backend is the next step - nothing else in this file would need to change.
let accessToken = sessionStorage.getItem(ACCESS_TOKEN_KEY) || null;

export function getAccessToken() {
  return accessToken;
}

export function setTokens({ accessToken: at, refreshToken: rt }) {
  accessToken = at;
  sessionStorage.setItem(ACCESS_TOKEN_KEY, at);
  localStorage.setItem(REFRESH_TOKEN_KEY, rt);
}

export function clearTokens() {
  accessToken = null;
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || 'Something went wrong');
    this.status = status;
    this.violations = body?.violations || null;
  }
}

let refreshPromise = null;

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new ApiError(401, { message: 'Not logged in' });

  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    clearTokens();
    throw new ApiError(401, { message: 'Session expired, please log in again' });
  }

  const data = await response.json();
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data.accessToken;
}

/**
 * Core request helper. On a 401 (expired access token), transparently
 * refreshes once and retries - callers never have to think about token
 * lifecycle. Concurrent 401s share a single in-flight refresh call so a
 * page that fires five requests at once doesn't trigger five refreshes.
 */
async function request(path, options = {}) {
  const { skipAuth, ...fetchOptions } = options;
  const headers = { ...(fetchOptions.headers || {}) };

  if (!skipAuth && accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  if (fetchOptions.body && !(fetchOptions.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  let response = await fetch(path, { ...fetchOptions, headers });

  if (response.status === 401 && !skipAuth && getRefreshToken()) {
    if (!refreshPromise) {
      refreshPromise = refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
    }
    try {
      const newToken = await refreshPromise;
      response = await fetch(path, {
        ...fetchOptions,
        headers: { ...headers, Authorization: `Bearer ${newToken}` },
      });
    } catch {
      window.location.href = '/login';
      throw new ApiError(401, { message: 'Session expired' });
    }
  }

  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new ApiError(response.status, body);
  }
  return body;
}

export const api = {
  get: (path) => request(path),
  post: (path, body, options) => request(path, { method: 'POST', body: body != null ? JSON.stringify(body) : undefined, ...options }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  del: (path) => request(path, { method: 'n' }),
  postForm: (path, formData) => request(path, { method: 'POST', body: formData }),
};

export { ApiError };
