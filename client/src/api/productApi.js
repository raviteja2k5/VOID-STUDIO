import api from './axiosInstance';

export const getProducts = (params) => 
  api.get('/api/products', { params });

export const getFeaturedProducts = () => 
  api.get('/api/products/featured');

export const getProductBySlug = (slug) => 
  api.get(`/api/products/${slug}`);
