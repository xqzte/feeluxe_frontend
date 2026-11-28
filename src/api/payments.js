import { api } from './client';

export const initiatePayment = (orderId) => api.post('/api/payments/initiate', { orderId });
export const verifyPayment = (reference) => api.get(`/api/payments/verify/${reference}`);
