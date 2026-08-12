import React, { createContext, useContext, useState, useEffect } from 'react';
import api, { setupInterceptors } from '../api/axiosConfig';
import { useNotification } from './NotificationContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('logimind_token') || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('logimind_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);
  const { showNotification } = useNotification();

  const logout = () => {
    localStorage.removeItem('logimind_token');
    localStorage.removeItem('logimind_user');
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    setupInterceptors(showNotification, logout);
  }, [showNotification]);

  const login = async (usernameOrEmail, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { usernameOrEmail, password });
      const apiResp = response.data; // ApiResponse<AuthResponse>
      
      if (apiResp.success && apiResp.data) {
        const authData = apiResp.data;
        const authToken = authData.token;
        const rawRole = authData.role ? String(authData.role).replace('ROLE_', '').toUpperCase() : 'ADMIN';
        const userInfo = {
          id: authData.id,
          username: authData.username,
          email: authData.email,
          role: rawRole,
        };

        localStorage.setItem('logimind_token', authToken);
        localStorage.setItem('logimind_user', JSON.stringify(userInfo));

        setToken(authToken);
        setUser(userInfo);
        showNotification(`Welcome back, ${userInfo.username}!`, 'success');
        return { success: true };
      } else {
        const errorMsg = apiResp.message || 'Login failed';
        showNotification(errorMsg, 'error');
        return { success: false, message: errorMsg };
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Invalid username or password';
      showNotification(message, 'error');
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (registerData) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', registerData);
      const apiResp = response.data;
      if (apiResp.success) {
        showNotification('Registration successful! Please login with your credentials.', 'success');
        return { success: true };
      } else {
        showNotification(apiResp.message || 'Registration failed', 'error');
        return { success: false, message: apiResp.message };
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      showNotification(message, 'error');
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
