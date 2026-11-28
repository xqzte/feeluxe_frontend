import { api } from './client';

export const listPublishedProducts = (page = 0, size = 20) =>
  api.get(`/api/catalog/products?page=${page}&size=${size}`);

export const listProductsByCategory = (categoryId, page = 0, size = 20) =>
  api.get(`/api/catalog/products/category/${categoryId}?page=${page}&size=${size}`);

export const searchProducts = (query, page = 0, size = 20) =>
  api.get(`/api/catalog/products/search?q=${encodeURIComponent(query)}&page=${page}&size=${size}`);

export const getProductBySlug = (slug) => api.get(`/api/catalog/products/${slug}`);

export const listAllProductsAdmin = (page = 0, size = 50) =>
  api.get(`/api/catalog/products/admin/all?page=${page}&size=${size}`);

export const createProduct = (payload) => api.post('/api/catalog/products', payload);
export const updateProduct = (id, payload) => api.put(`/api/catalog/products/${id}`, payload);
export const addVariant = (id, payload) => api.post(`/api/catalog/products/${id}/variants`, payload);
export const publishProduct = (id) => api.post(`/api/catalog/products/${id}/publish`);
export const unpublishProduct = (id) => api.post(`/api/catalog/products/${id}/unpublish`);
export const setFeatured = (id, value) => api.post(`/api/catalog/products/${id}/featured?value=${value}`);
export const deleteProduct = (id) => api.del(`/api/catalog/products/${id}`);
