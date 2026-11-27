import api from './client';

export const authApi = {
  register: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/signin', data),
  forgotPassword: (data) => api.post('/auth/forgotPasswords', data),
  verifyResetCode: (data) => api.post('/auth/verifyResetCode', data),
  resetPassword: (data) => api.put('/auth/resetPassword', data),
  changePassword: (data) => api.put('/users/changeMyPassword', data),
};

export const productsApi = {
  list: (params) => api.get('/products', { params }),
  details: (id) => api.get(`/products/${id}`),
};

export const categoriesApi = {
  list: () => api.get('/categories'),
  details: (id) => api.get(`/categories/${id}`),
  subcategories: (id) => api.get(`/categories/${id}/subcategories`),
};

export const brandsApi = {
  list: () => api.get('/brands'),
  details: (id) => api.get(`/brands/${id}`),
};

export const cartApi = {
  get: () => api.get('/cart'),
  add: (productId) => api.post('/cart', { productId }),
  updateCount: (id, count) => api.put(`/cart/${id}`, { count }),
  remove: (id) => api.delete(`/cart/${id}`),
  clear: () => api.delete('/cart'),
};

export const wishlistApi = {
  get: () => api.get('/wishlist'),
  add: (productId) => api.post('/wishlist', { productId }),
  remove: (productId) => api.delete(`/wishlist/${productId}`),
};

export const ordersApi = {
  createCash: (cartId, data) => api.post(`/orders/${cartId}`, data),
  createOnline: (cartId, data, url) =>
    api.post(`/orders/checkout-session/${cartId}`, { shippingAddress: data }, { params: { url } }),
  userOrders: (userId) => api.get(`/orders/user/${userId}`),
};