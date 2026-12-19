import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');

  // Restore session when the app loads
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.user);
        setStatus('authenticated');
      } catch {
        setUser(null);
        setStatus('guest');
      }
    };

    restoreSession();
  }, []);

  // Handle expired sessions
  useEffect(() => {
    const handleSessionExpired = () => {
      setUser(null);
      setStatus('guest');
    };

    window.addEventListener('auth:session-expired', handleSessionExpired);

    return () => {
      window.removeEventListener('auth:session-expired', handleSessionExpired);
    };
  }, []);

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    setUser(response.data.user);
    setStatus('authenticated');
    return response.data;
  };

  const register = async (details) => {
    const response = await api.post('/auth/register', details);
    return response.data;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      setUser(null);
      setStatus('guest');
    }
  };

  const value = {
    user,
    status,
    login,
    register,
    logout,
    setUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}