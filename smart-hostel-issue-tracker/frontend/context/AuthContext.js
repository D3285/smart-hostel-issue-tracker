import React, { createContext, useContext, useEffect, useState } from 'react';
import { authAPI } from '../utils/apiClient';
import { useAuthStore } from '../utils/store';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const { user, setUser, clearAuth } = useAuthStore();

  useEffect(() => {
    const initializeAuth = async () => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token) {
        try {
          const response = await authAPI.getCurrentUser();
          setUser(response.data, token);
        } catch (error) {
          clearAuth();
          localStorage.removeItem('token');
        }
      }
      setIsInitialized(true);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password });
    localStorage.setItem('token', response.data.token);
    setUser(response.data.user, response.data.token);
    return response.data;
  };

  const register = async (data) => {
    const response = await authAPI.register(data);
    localStorage.setItem('token', response.data.token);
    setUser(response.data.user, response.data.token);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    clearAuth();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isInitialized,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
