import api from './api';

const courseService = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/courses', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/courses/${id}`);
    return data;
  },

  getMyCourses: async () => {
    const { data } = await api.get('/courses/enrolled');
    return data;
  },

  getVideos: async (courseId) => {
    const { data } = await api.get(`/courses/${courseId}/videos`);
    return data;
  },

  // Admin
  create: async (formData) => {
    const { data } = await api.post('/courses', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  update: async (id, courseData) => {
    const { data } = await api.put(`/courses/${id}`, courseData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/courses/${id}`);
    return data;
  },

  addVideo: async (courseId, videoData) => {
    const { data } = await api.post(`/courses/${courseId}/videos`, videoData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};

export default courseService;
