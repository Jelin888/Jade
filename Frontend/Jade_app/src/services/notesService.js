import api from './api';

const notesService = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/notes', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/notes/${id}`);
    return data;
  },

  getPurchased: async () => {
    const { data } = await api.get('/notes/purchased');
    return data;
  },

  download: async (id) => {
    const response = await api.get(`/notes/${id}/download`, { responseType: 'blob' });
    return response;
  },

  // Admin
  create: async (formData) => {
    const { data } = await api.post('/notes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  update: async (id, formData) => {
    const { data } = await api.put(`/notes/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/notes/${id}`);
    return data;
  },
};

export default notesService;
