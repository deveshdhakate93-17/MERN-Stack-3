import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true, // Send cookies on every request (required for httpOnly JWT)
});

// Request interceptor
API.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject({ message, status: error.response?.status });
  }
);

// ── Auth API ──
export const signupUser = (data) => {
  return API.post('/auth/signup', data);
};

export const loginUser = (data) => {
  return API.post('/auth/login', data);
};

export const getMe = () => {
  return API.get('/auth/me');
};

export const logoutUser = () => {
  return API.post('/auth/logout');
};

// ── Product API ──
export const getProducts = (params = {}) => {
  return API.get('/products', { params });
};

export const getProductStats = () => {
  return API.get('/products/stats');
};

export const getProductById = (id) => {
  return API.get(`/products/${id}`);
};

export const createProduct = (data) => {
  return API.post('/products', data);
};

export const updateProduct = (id, data) => {
  return API.put(`/products/${id}`, data);
};

export const deleteProduct = (id) => {
  return API.delete(`/products/${id}`);
};

// ── Person API ──
export const getAllPersons = () => {
  return API.get('/persons');
};

export const createOrGetPerson = (data) => {
  return API.post('/persons', data);
};

export const getPersonProfile = (id) => {
  return API.get(`/persons/${id}`);
};

export const addPayment = (id, data) => {
  return API.post(`/persons/${id}/payments`, data);
};

export const deletePerson = (id) => {
  return API.delete(`/persons/${id}`);
};

export default API;
