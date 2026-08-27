import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://fakestoreapi.com',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401) console.warn('Global 401 handler triggered');
    if (status === 403) console.warn('Access denied by the API.');
    if (status >= 500) console.warn('The API is temporarily unavailable.');
    return Promise.reject(error);
  },
);

const unwrap = (request) => request.then(({ data }) => data);

export const getProducts = () => unwrap(api.get('/products'));
export const getProduct = (id) => unwrap(api.get(`/products/${id}`));
export const getCart = (userId = 1) => unwrap(api.get(`/carts/user/${userId}`));
export const addToCart = (payload) => unwrap(api.post('/carts', payload));
export const deleteCart = (id) => unwrap(api.delete(`/carts/${id}`));
export const getUser = (id = 1) => unwrap(api.get(`/users/${id}`));
export const updateUser = (id, payload) => unwrap(api.put(`/users/${id}`, payload));

export default api;
