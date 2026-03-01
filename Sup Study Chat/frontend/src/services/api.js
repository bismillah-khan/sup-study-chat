import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api/chat`,
  timeout: 30000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
    }
    if (error.code === 'ECONNABORTED' && error.message.includes('timeout')) {
      error.message = `Request timed out. The server may need more time to process this request.`;
      error.isTimeout = true;
    }
    return Promise.reject(error);
  }
);

export default api;

