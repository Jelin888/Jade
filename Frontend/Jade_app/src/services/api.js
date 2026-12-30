import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// ── Request Interceptor: attach JWT token ──
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('slp_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: global error handling ──
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('slp_user');
      localStorage.removeItem('slp_token');
      window.location.href = '/auth/login';
    }
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
      return Promise.reject({ message: 'Unable to connect to backend server (http://localhost:5000). Please check if backend server is running.' });
    }
    return Promise.reject(error.response?.data || error);
  }
);

export default api;
