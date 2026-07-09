import api from './axios';

export const registerUser = (data) => api.post('/auth/register', data);

export const loginUser = (data) => api.post('/auth/login', data);

export const logoutUser = () => api.post('/auth/logout');

export const getCurrentUser = () => api.get('/auth/me');

export const updateProfile = (data) => api.put('/users/profile', data);

export const changePassword = (data) => api.put('/users/change-password', data);
