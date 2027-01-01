import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// Request interceptor: attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject({
        code: 'NETWORK_ERROR',
        message: 'Cannot connect to server. Please check your connection.',
        status: 0,
      });
    }

    const data = error.response.data;
    const code = data?.error?.code || 'UNKNOWN_ERROR';
    const message = data?.error?.message || 'An unexpected error occurred';
    const details = data?.error?.details || null;
    const status = error.response.status;

    // Auto-redirect on 401
    if (status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
    }

    return Promise.reject({ code, message, details, status });
  }
);

export default api;
