import React, { createContext, useContext, useState } from 'react';
import { CURRENT_USER, MOCK_ROLES } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(CURRENT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [currentRole, setCurrentRole] = useState(CURRENT_USER.role); // Default 'HR'

  const changeRole = (newRole) => {
    setCurrentRole(newRole);
    setCurrentUser(prev => ({ ...prev, role: newRole }));
  };

  const login = (email, password) => {
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      currentRole,
      roles: MOCK_ROLES,
      changeRole,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
