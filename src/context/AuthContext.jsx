import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import * as authApi from '../api/auth';
import { getAccessToken, getRefreshToken } from '../api/client';

const AuthContext = createContext(null);

// Decodes the JWT payload client-side purely to read email/role for display -
// this is NOT a security check. The server independently verifies the
// signature on every request; the frontend never trusts its own decode of
// the token to make an authorization decision.
function decodeToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return { email: payload.email, role: payload.role, userId: payload.sub };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = getAccessToken();
    return token ? decodeToken(token) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On reload, an access token may have expired but the refresh token
    // could still be valid - the api client handles that transparently on
    // the first authenticated request, but we don't have a "who am I"
    // endpoint yet, so we just trust the locally decoded token if present.
    const token = getAccessToken();
    if (token) setUser(decodeToken(token));
    else if (!getRefreshToken()) setUser(null);
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await authApi.login(email, password);
    setUser({ email: data.email, role: data.role });
    return data;
  }, []);

  const register = useCallback(async (email, password, fullName) => {
    const data = await authApi.register(email, password, fullName);
    setUser({ email: data.email, role: data.role });
    return data;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
  }, []);

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
