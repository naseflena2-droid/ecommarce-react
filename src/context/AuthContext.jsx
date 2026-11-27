import { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { TOKEN_KEY } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY)
  );

  const [user, setUser] = useState(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);

    if (!savedToken) return null;

    try {
      return jwtDecode(savedToken);
    } catch {
      return null;
    }
  });

  const saveToken = (newToken) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);

    try {
      setUser(jwtDecode(newToken));
    } catch {
      setUser(null);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, user, saveToken, logout, isLoggedIn: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}