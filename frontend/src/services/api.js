
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  console.log("STORED USER:", user);
  console.log("TOKEN:", user.token);

  if (user.token) {
    config.headers.Authorization = `Token ${user.token}`;
  }

  return config;
});

export default api;
