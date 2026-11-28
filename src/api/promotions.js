import { api } from './client';

export const listPromotions = () => api.get('/api/promotions');
export const createPromotion = (payload) => api.post('/api/promotions', payload);
export const deactivatePromotion = (id) => api.del(`/api/promotions/${id}`);
