import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  timeout: 15000,
});

// Request interceptor — attach JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle auth errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth ──────────────────────────────────────────────
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  logout: () => API.get('/auth/logout'),
  getMe: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/updateprofile', data),
  updatePassword: (data) => API.put('/auth/updatepassword', data),
  forgotPassword: (data) => API.post('/auth/forgotpassword', data),
  resetPassword: (token, data) => API.put(`/auth/resetpassword/${token}`, data),
};

// ── Heritage ─────────────────────────────────────────
export const heritageAPI = {
  getAll: (params) => API.get('/heritage', { params }),
  getFeatured: () => API.get('/heritage/featured'),
  getAdminAll: (params) => API.get('/heritage/admin/all', { params }),
  getMySubmissions: () => API.get('/heritage/my-submissions'),
  getById: (id) => API.get(`/heritage/${id}`),
  create: (data) => API.post('/heritage', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => API.put(`/heritage/${id}`, data),
  delete: (id) => API.delete(`/heritage/${id}`),
  approve: (id, data) => API.put(`/heritage/${id}/approve`, data),
  toggleBookmark: (id) => API.put(`/heritage/${id}/bookmark`),
  toggleLike: (id) => API.put(`/heritage/${id}/like`),
};

// ── Museums ──────────────────────────────────────────
export const museumAPI = {
  getAll: (params) => API.get('/museums', { params }),
  getFeatured: () => API.get('/museums/featured'),
  getAdminAll: (params) => API.get('/museums/admin/all', { params }),
  getById: (id) => API.get(`/museums/${id}`),
  create: (data) => API.post('/museums', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => API.put(`/museums/${id}`, data),
  delete: (id) => API.delete(`/museums/${id}`),
  approve: (id, data) => API.put(`/museums/${id}/approve`, data),
};

// ── Festivals ────────────────────────────────────────
export const festivalAPI = {
  getAll: (params) => API.get('/festivals', { params }),
  getFeatured: () => API.get('/festivals/featured'),
  getAdminAll: (params) => API.get('/festivals/admin/all', { params }),
  getById: (id) => API.get(`/festivals/${id}`),
  create: (data) => API.post('/festivals', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => API.put(`/festivals/${id}`, data),
  delete: (id) => API.delete(`/festivals/${id}`),
  approve: (id, data) => API.put(`/festivals/${id}/approve`, data),
};

// ── Categories ───────────────────────────────────────
export const categoryAPI = {
  getAll: (params) => API.get('/categories', { params }),
  getById: (id) => API.get(`/categories/${id}`),
  create: (data) => API.post('/categories', data),
  update: (id, data) => API.put(`/categories/${id}`, data),
  delete: (id) => API.delete(`/categories/${id}`),
};

// ── Users ────────────────────────────────────────────
export const userAPI = {
  getAll: (params) => API.get('/users', { params }),
  getById: (id) => API.get(`/users/${id}`),
  updateRole: (id, role) => API.put(`/users/${id}/role`, { role }),
  toggleStatus: (id) => API.put(`/users/${id}/toggle-status`),
  delete: (id) => API.delete(`/users/${id}`),
  uploadAvatar: (data) => API.put('/users/avatar/upload', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getStats: () => API.get('/users/stats'),
};

// ── Comments ─────────────────────────────────────────
export const commentAPI = {
  getAll: (params) => API.get('/comments', { params }),
  create: (data) => API.post('/comments', data),
  update: (id, data) => API.put(`/comments/${id}`, data),
  delete: (id) => API.delete(`/comments/${id}`),
};

// ── Archives ─────────────────────────────────────────
export const archiveAPI = {
  getAll: (params) => API.get('/archives', { params }),
  getById: (id) => API.get(`/archives/${id}`),
  create: (data) => API.post('/archives', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => API.put(`/archives/${id}`, data),
  delete: (id) => API.delete(`/archives/${id}`),
  download: (id) => API.get(`/archives/${id}/download`),
};

// ── Notifications ────────────────────────────────────
export const notificationAPI = {
  getAll: () => API.get('/notifications'),
  markRead: (id) => API.put(`/notifications/${id}/read`),
  markAllRead: () => API.put('/notifications/mark-all-read'),
  delete: (id) => API.delete(`/notifications/${id}`),
};

// ── Analytics ────────────────────────────────────────
export const analyticsAPI = {
  getStats: () => API.get('/analytics/stats'),
  getDashboard: () => API.get('/analytics/dashboard'),
  getResearcher: () => API.get('/analytics/researcher'),
  getRecommendations: () => API.get('/analytics/recommendations'),
};

export default API;
