/* eslint-disable react-refresh/only-export-components */
import { useState, createContext } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const login = (receivedToken) => {
    if (!receivedToken) return;
    localStorage.setItem('token', receivedToken);
    setToken(receivedToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    setToken(null);
  };

  const isLoggedIn = !!token && token !== 'undefined' && token !== 'null';

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, token }}>
      {children}
    </AuthContext.Provider>
  );
}
