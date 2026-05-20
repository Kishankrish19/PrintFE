import { useEffect, useMemo, useState } from 'react';
import { getStoredToken, clearStoredToken } from '../api/client';

export function useAuth() {
  const [token, setToken] = useState<string | null>(getStoredToken());

  useEffect(() => {
    const stored = getStoredToken();
    if (stored !== token) {
      setToken(stored);
    }
  }, [token]);

  const isAuthenticated = useMemo(() => !!token, [token]);

  return {
    token,
    isAuthenticated,
    logout: () => {
      clearStoredToken();
      setToken(null);
      window.location.href = '/auth';
    },
  };
}
