// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { UserData } from '../firebase/utils';

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserData | null;
  signin: (userData: UserData) => void;
  signout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  signin: () => { },
  signout: () => { },
  user: null,
});

export const useAuth = () => useContext(AuthContext);

interface Props {
  children: ReactNode;
}

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('userData') !== null;
  });
  const [user, setUser] = useState<UserData | null>(() => {
    const stored = localStorage.getItem('userData');
    return stored ? JSON.parse(stored) : null;
  });

  const signin = (userData: UserData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('userData', JSON.stringify(userData));
  };

  const signout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('userData');
  };

  useEffect(() => {
    const auth = localStorage.getItem('userData') !== null;
    setIsAuthenticated(auth);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
};
