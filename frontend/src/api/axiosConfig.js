import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

let notifyCallback = null;
let logoutCallback = null;

export const setupInterceptors = (showNotification, logout) => {
  notifyCallback = showNotification;
  logoutCallback = logout;
};

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('logimind_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error.response ? error.response.status : null;
    const responseData = error.response ? error.response.data : null;

    let errorMessage = 'An unexpected error occurred';

    if (responseData) {
      if (typeof responseData === 'string') {
        errorMessage = responseData;
      } else if (responseData.message) {
        errorMessage = responseData.message;
      } else if (responseData.errors) {
        // Validation errors map or array
        if (Array.isArray(responseData.errors)) {
          errorMessage = responseData.errors.join(', ');
        } else if (typeof responseData.errors === 'object') {
          errorMessage = Object.values(responseData.errors).join(', ');
        }
      }
    }

    if (status === 401) {
      errorMessage = errorMessage || 'Session expired or unauthorized. Please login again.';
      if (logoutCallback) {
        logoutCallback();
      }
    } else if (status === 403) {
      errorMessage = 'Access Denied: You do not have permission to perform this action.';
    } else if (status === 404) {
      errorMessage = errorMessage || 'The requested resource was not found.';
    } else if (status === 500) {
      errorMessage = errorMessage || 'Internal Server Error. Please contact system administrator.';
    }

    if (notifyCallback && status !== 401) {
      notifyCallback(errorMessage, 'error');
    }

    return Promise.reject(error);
  }
);

export default api;
