import axios from 'axios';

const API = axios.create({ baseURL: 'https://le-comptoir-moderne-1.onrender.com/api' });
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const getCategories = () => API.get('/categories');
export const getDishes = () => API.get('/dishes');
export const createReservation = (data) => API.post('/reservations', data);
export const login = (data) => API.post('/auth/login', data);
export const getReservations = () => API.get('/reservations');
export const createDish = (data) => API.post('/dishes', data);
export const updateDish = (id, data) => API.put(`/dishes/${id}`, data);
export const deleteDish = (id) => API.delete(`/dishes/${id}`);
export const updateReservation = (id, data) => API.put(`/reservations/${id}`, data);