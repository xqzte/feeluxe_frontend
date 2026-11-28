import { api } from './client';

export const listCategories = () => api.get('/api/catalog/categories');
export const createCategory = (name) => api.post('/api/catalog/categories', { name });
export const deleteCategory = (id) => api.del(`/api/catalog/categories/${id}`);
