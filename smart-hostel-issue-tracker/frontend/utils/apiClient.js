import api from './api';

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

export const issueAPI = {
  createIssue: (data) => api.post('/issues', data),
  getIssues: (params) => api.get('/issues', { params }),
  getIssueById: (id) => api.get(`/issues/${id}`),
  updateStatus: (id, status) => api.patch(`/issues/${id}/status`, { status }),
  assignIssue: (id, userId) => api.post(`/issues/${id}/assign`, { userId }),
  addRemark: (id, text) => api.post(`/issues/${id}/remarks`, { text }),
  addComment: (id, text) => api.post(`/issues/${id}/comments`, { text }),
  addReaction: (id, emoji) => api.post(`/issues/${id}/reactions`, { emoji }),
};

export const announcementAPI = {
  createAnnouncement: (data) => api.post('/announcements', data),
  getAnnouncements: (params) => api.get('/announcements', { params }),
  updateAnnouncement: (id, data) => api.patch(`/announcements/${id}`, data),
  deleteAnnouncement: (id) => api.delete(`/announcements/${id}`),
};

export const lostFoundAPI = {
  createItem: (data) => api.post('/lostfound', data),
  getItems: (params) => api.get('/lostfound', { params }),
  claimItem: (id, reason) => api.post(`/lostfound/${id}/claim`, { reason }),
  approveClaim: (id, claimId) => api.post(`/lostfound/${id}/approve-claim`, { claimId }),
  deleteItem: (id) => api.delete(`/lostfound/${id}`),
};

export const analyticsAPI = {
  getAnalytics: () => api.get('/analytics'),
  getDashboard: () => api.get('/dashboard'),
};
