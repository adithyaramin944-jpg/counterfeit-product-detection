import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [manufacturer, setManufacturer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedManufacturer = localStorage.getItem('manufacturer');
      
      if (storedToken && storedManufacturer) {
        try {
          setToken(storedToken);
          setManufacturer(JSON.parse(storedManufacturer));
        } catch (error) {
          console.error('Error parsing stored manufacturer:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('manufacturer');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { token: newToken, manufacturer: manufacturerData } = response.data;
      
      localStorage.setItem('token', newToken);
      localStorage.setItem('manufacturer', JSON.stringify(manufacturerData));
      
      setToken(newToken);
      setManufacturer(manufacturerData);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (companyName, email, password, contactInfo) => {
    try {
      const response = await authAPI.register({ 
        companyName, 
        email, 
        password, 
        contactInfo 
      });
      const { token: newToken, manufacturer: manufacturerData } = response.data;
      
      localStorage.setItem('token', newToken);
      localStorage.setItem('manufacturer', JSON.stringify(manufacturerData));
      
      setToken(newToken);
      setManufacturer(manufacturerData);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('manufacturer');
    setToken(null);
    setManufacturer(null);
  };

  const value = {
    manufacturer,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!manufacturer,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
