import { api } from './client';

export const placeOrder = (payload) => api.post('/api/orders', payload);
export const getOrder = (id) => api.get(`/api/orders/${id}`);
export const myOrders = (page = 0, size = 20) => api.get(`/api/orders/my?page=${page}&size=${size}`);
export const allOrdersAdmin = (page = 0, size = 20) => api.get(`/api/orders/admin/all?page=${page}&size=${size}`);
export const advanceOrderStatus = (id, action) => api.post(`/api/orders/${id}/status/${action}`);
