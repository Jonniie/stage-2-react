import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { createError, ERROR_TYPES, ERROR_MESSAGES } from '../utils/errorHandler';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const session = localStorage.getItem('ticketapp_session');
    if (session) {
      try {
        const userData = JSON.parse(session);
        setUser(userData);
      } catch (error) {
        console.error('Invalid session data:', error);
        localStorage.removeItem('ticketapp_session');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validate email format
      if (!email || !email.includes('@')) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.INVALID_EMAIL);
      }
      
      // Check against stored users (from signup)
      const storedUsers = localStorage.getItem('ticketapp_users');
      if (storedUsers) {
        try {
          const users = JSON.parse(storedUsers);
          const user = users.find(u => u.email === email);
          
          if (user) {
            const sessionData = {
              user: user,
              token: 'mock-jwt-token-' + Date.now(),
              expires: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
            };
            
            localStorage.setItem('ticketapp_session', JSON.stringify(sessionData));
            setUser(user);
            return { success: true };
          }
        } catch (error) {
          console.error('Error parsing stored users:', error);
          throw createError(ERROR_TYPES.SERVER, ERROR_MESSAGES.UNEXPECTED_ERROR);
        }
      }
      
      throw createError(ERROR_TYPES.AUTHENTICATION, ERROR_MESSAGES.INVALID_CREDENTIALS);
    } catch (error) {
      return { success: false, error: error.message || ERROR_MESSAGES.UNEXPECTED_ERROR };
    }
  };

  const signup = async (name, email) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Validate inputs
      if (!name || !name.trim()) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.REQUIRED_FIELD);
      }
      
      if (!email || !email.includes('@')) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.INVALID_EMAIL);
      }
      
      const userData = {
        id: Date.now(),
        email: email.trim(),
        name: name.trim(),
        role: 'user'
      };
      
      // Store user data for future logins
      const storedUsers = localStorage.getItem('ticketapp_users');
      let users = storedUsers ? JSON.parse(storedUsers) : [];
      
      // Check if user already exists
      if (users.find(u => u.email === email)) {
        throw createError(ERROR_TYPES.VALIDATION, 'User with this email already exists');
      }
      
      users.push(userData);
      localStorage.setItem('ticketapp_users', JSON.stringify(users));
      
      const sessionData = {
        user: userData,
        token: 'mock-jwt-token-' + Date.now(),
        expires: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      };
      
      localStorage.setItem('ticketapp_session', JSON.stringify(sessionData));
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || ERROR_MESSAGES.UNEXPECTED_ERROR };
    }
  };

  const logout = () => {
    localStorage.removeItem('ticketapp_session');
    setUser(null);
  };

  const isAuthenticated = () => {
    const session = localStorage.getItem('ticketapp_session');
    if (!session) return false;
    
    try {
      const sessionData = JSON.parse(session);
      return sessionData.expires > Date.now();
    } catch {
      return false;
    }
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthenticated,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
