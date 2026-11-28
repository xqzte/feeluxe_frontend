import { api, setTokens, clearTokens, getRefreshToken } from './client';

export async function login(email, password) {
  const data = await api.post('/api/auth/login', { email, password }, { skipAuth: true });
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data;
}

export async function register(email, password, fullName) {
  const data = await api.post('/api/auth/register', { email, password, fullName }, { skipAuth: true });
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data;
}

export async function logout() {
  const refreshToken = getRefreshToken();
  if (refreshToken) {
    try {
      await api.post('/api/auth/logout', { refreshToken });
    } catch {
      // Best-effort - clear local tokens regardless of whether the server call succeeds.
    }
  }
  clearTokens();
}
